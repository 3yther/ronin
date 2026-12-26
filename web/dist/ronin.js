(()=>{var _p=0,Ru=1,Mp=2;var hf=1,wp=2,Mi=3,ji=0,ln=1,ht=2,Zi=0,ir=1,fn=2,Cu=3,Pu=4,tn=5,bi=100,bp=101,Ep=102,Lu=103,$o=104,bs=200,Rt=201,Sp=202,Tp=203,xs=204,Ai=205,Ap=206,Rp=207,Cp=208,Pp=209,Lp=210,Ip=211,Dp=212,Cc=213,Pc=214,Up=0,Fp=1,zp=2,Ko=3,Np=4,Op=5,kp=6,Bp=7,ff=0,Hp=1,Vp=2,si=0,Gp=1,Wp=2,qp=3,Xp=4,Yp=5,Zp=6;var df=300,ar=301,lr=302,Bl=303,Hl=304,Ta=306,Vr=1e3,Wn=1001,Gr=1002,Bt=1003,Iu=1004;var Pr=1005;var At=1006,al=1007;var Si=1008;var $i=1009,$p=1010,Kp=1011,Lc=1012,pf=1013,Yi=1014,Ei=1015,Tn=1016,mf=1017,vf=1018,ms=1020,jp=1021,qn=1023,Jp=1024,Qp=1025,vs=1026,cr=1027,em=1028,gf=1029,tm=1030,xf=1031,yf=1033,ll=33776,cl=33777,ul=33778,hl=33779,Du=35840,Uu=35841,Fu=35842,zu=35843,_f=36196,Nu=37492,Ou=37496,ku=37808,Bu=37809,Hu=37810,Vu=37811,Gu=37812,Wu=37813,qu=37814,Xu=37815,Yu=37816,Zu=37817,$u=37818,Ku=37819,ju=37820,Ju=37821,fl=36492,Qu=36494,eh=36495,nm=36283,th=36284,nh=36285,ih=36286;var jo=2300,Jo=2301,dl=2302,sh=2400,rh=2401,oh=2402;var Mf=3e3,gs=3001,im=3200,sm=3201,rm=0,om=1,Gt="",Ht="srgb",Xn="srgb-linear",Ic="display-p3",Aa="display-p3-linear",Qo="linear",Et="srgb",ea="rec709",ta="p3";var Fs=7680;var ah=519,am=512,lm=513,cm=514,wf=515,um=516,hm=517,fm=518,dm=519,lh=35044,Dc=35048;var ch="300 es",Vl=1035,Ti=2e3,na=2001,Ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uh=1234567,Nr=Math.PI/180,Wr=180/Math.PI;function Es(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function Jt(n,e,t){return Math.max(e,Math.min(t,n))}function Uc(n,e){return(n%e+e)%e}function pm(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function mm(n,e,t){return n!==e?(t-n)/(e-n):0}function Or(n,e,t){return(1-t)*n+t*e}function vm(n,e,t,i){return Or(n,e,1-Math.exp(-t*i))}function gm(n,e=1){return e-Math.abs(Uc(n,e*2)-e)}function xm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function ym(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function _m(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Mm(n,e){return n+Math.random()*(e-n)}function wm(n){return n*(.5-Math.random())}function bm(n){n!==void 0&&(uh=n);let e=uh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Em(n){return n*Nr}function Sm(n){return n*Wr}function Gl(n){return(n&n-1)===0&&n!==0}function Tm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ia(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Am(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),h=r((e-i)/2),d=a((e-i)/2),p=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*h,l*d,o*c);break;case"YZY":n.set(l*d,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*d,o*u,o*c);break;case"XZX":n.set(o*u,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*u,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Js(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function un(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var bf={DEG2RAD:Nr,RAD2DEG:Wr,generateUUID:Es,clamp:Jt,euclideanModulo:Uc,mapLinear:pm,inverseLerp:mm,lerp:Or,damp:vm,pingpong:gm,smoothstep:xm,smootherstep:ym,randInt:_m,randFloat:Mm,randFloatSpread:wm,seededRandom:bm,degToRad:Em,radToDeg:Sm,isPowerOfTwo:Gl,ceilPowerOfTwo:Tm,floorPowerOfTwo:ia,setQuaternionFromProperEuler:Am,normalize:un,denormalize:Js},ye=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Jt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ut=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],p=i[5],g=i[8],_=s[0],m=s[3],f=s[6],x=s[1],v=s[4],y=s[7],S=s[2],E=s[5],T=s[8];return r[0]=a*_+o*x+l*S,r[3]=a*m+o*v+l*E,r[6]=a*f+o*y+l*T,r[1]=c*_+u*x+h*S,r[4]=c*m+u*v+h*E,r[7]=c*f+u*y+h*T,r[2]=d*_+p*x+g*S,r[5]=d*m+p*v+g*E,r[8]=d*f+p*y+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,p=c*r-a*l,g=t*h+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=h*_,e[1]=(s*c-u*i)*_,e[2]=(o*i-s*a)*_,e[3]=d*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(pl.makeScale(e,t)),this}rotate(e){return this.premultiply(pl.makeRotation(-e)),this}translate(e,t){return this.premultiply(pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pl=new ut;function Ef(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function sa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Rm(){let n=sa("canvas");return n.style.display="block",n}var hh={};function sr(n){n in hh||(hh[n]=!0,console.warn(n))}var fh=new ut().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),dh=new ut().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),_o={[Xn]:{transfer:Qo,primaries:ea,toReference:n=>n,fromReference:n=>n},[Ht]:{transfer:Et,primaries:ea,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Aa]:{transfer:Qo,primaries:ta,toReference:n=>n.applyMatrix3(dh),fromReference:n=>n.applyMatrix3(fh)},[Ic]:{transfer:Et,primaries:ta,toReference:n=>n.convertSRGBToLinear().applyMatrix3(dh),fromReference:n=>n.applyMatrix3(fh).convertLinearToSRGB()}},Cm=new Set([Xn,Aa]),Mt={enabled:!0,_workingColorSpace:Xn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Cm.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=_o[e].toReference,s=_o[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return _o[n].primaries},getTransfer:function(n){return n===Gt?Qo:_o[n].transfer}};function rr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ml(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var zs,ra=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{zs===void 0&&(zs=sa("canvas")),zs.width=e.width,zs.height=e.height;let i=zs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=zs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=rr(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(rr(t[i]/255)*255):t[i]=rr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pm=0,oa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Es(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(vl(s[a].image)):r.push(vl(s[a]))}else r=vl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function vl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ra.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Lm=0,zt=class n extends Ji{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Wn,s=Wn,r=At,a=Si,o=qn,l=$i,c=n.DEFAULT_ANISOTROPY,u=Gt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=Es(),this.name="",this.source=new oa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===gs?Ht:Gt),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==df)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vr:e.x=e.x-Math.floor(e.x);break;case Wn:e.x=e.x<0?0:1;break;case Gr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vr:e.y=e.y-Math.floor(e.y);break;case Wn:e.y=e.y<0?0:1;break;case Gr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ht?gs:Mf}set encoding(e){sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===gs?Ht:Gt}};zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=df;zt.DEFAULT_ANISOTROPY=1;var Qe=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,y=(p+1)/2,S=(f+1)/2,E=(u+d)/4,T=(h+_)/4,L=(g+m)/4;return v>y&&v>S?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=E/i,r=T/i):y>S?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=E/s,r=L/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=T/r,s=L/r),this.set(i,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(h-_)/x,this.z=(d-u)/x,this.w=Math.acos((c+p+f-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wl=class extends Ji{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Qe(0,0,e,t),this.scissorTest=!1,this.viewport=new Qe(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(sr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===gs?Ht:Gt),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:At,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new zt(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new oa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nt=class extends Wl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},aa=class extends zt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ql=class extends zt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(h!==_||l!==d||c!==p||u!==g){let m=1-o,f=l*d+c*p+u*g+h*_,x=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let S=Math.sqrt(v),E=Math.atan2(S,f*x);m=Math.sin(m*E)/S,o=Math.sin(o*E)/S}let y=o*x;if(l=l*m+d*y,c=c*m+p*y,u=u*m+g*y,h=h*m+_*y,m===1-o){let S=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=S,c*=S,u*=S,h*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*p-c*d,e[t+1]=l*g+u*d+c*h-o*p,e[t+2]=c*g+u*p+o*d-l*h,e[t+3]=u*g-o*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),d=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"YZX":this._x=d*u*h+c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h-d*p*g;break;case"XZY":this._x=d*u*h-c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>h){let p=2*Math.sqrt(1+i-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-i-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Jt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=a*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ph.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ph.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return gl.copy(this).projectOnVector(e),this.sub(gl)}reflect(e){return this.sub(gl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Jt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gl=new I,ph=new pt,An=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Hn):Hn.fromBufferAttribute(r,a),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Mo.copy(i.boundingBox)),Mo.applyMatrix4(e.matrixWorld),this.union(Mo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lr),wo.subVectors(this.max,Lr),Ns.subVectors(e.a,Lr),Os.subVectors(e.b,Lr),ks.subVectors(e.c,Lr),Hi.subVectors(Os,Ns),Vi.subVectors(ks,Os),cs.subVectors(Ns,ks);let t=[0,-Hi.z,Hi.y,0,-Vi.z,Vi.y,0,-cs.z,cs.y,Hi.z,0,-Hi.x,Vi.z,0,-Vi.x,cs.z,0,-cs.x,-Hi.y,Hi.x,0,-Vi.y,Vi.x,0,-cs.y,cs.x,0];return!xl(t,Ns,Os,ks,wo)||(t=[1,0,0,0,1,0,0,0,1],!xl(t,Ns,Os,ks,wo))?!1:(bo.crossVectors(Hi,Vi),t=[bo.x,bo.y,bo.z],xl(t,Ns,Os,ks,wo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},vi=[new I,new I,new I,new I,new I,new I,new I,new I],Hn=new I,Mo=new An,Ns=new I,Os=new I,ks=new I,Hi=new I,Vi=new I,cs=new I,Lr=new I,wo=new I,bo=new I,us=new I;function xl(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){us.fromArray(n,r);let o=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=e.dot(us),c=t.dot(us),u=i.dot(us);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Im=new An,Ir=new I,yl=new I,Ri=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Im.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ir.subVectors(e,this.center);let t=Ir.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ir,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ir.copy(e.center).add(yl)),this.expandByPoint(Ir.copy(e.center).sub(yl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},gi=new I,_l=new I,Eo=new I,Gi=new I,Ml=new I,So=new I,wl=new I,ur=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gi.copy(this.origin).addScaledVector(this.direction,t),gi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){_l.copy(e).add(t).multiplyScalar(.5),Eo.copy(t).sub(e).normalize(),Gi.copy(this.origin).sub(_l);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Eo),o=Gi.dot(this.direction),l=-Gi.dot(Eo),c=Gi.lengthSq(),u=Math.abs(1-a*a),h,d,p,g;if(u>0)if(h=a*l-o,d=a*o-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let _=1/u;h*=_,d*=_,p=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(_l).addScaledVector(Eo,d),p}intersectSphere(e,t){gi.subVectors(e.center,this.origin);let i=gi.dot(this.direction),s=gi.dot(gi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,gi)!==null}intersectTriangle(e,t,i,s,r){Ml.subVectors(t,e),So.subVectors(i,e),wl.crossVectors(Ml,So);let a=this.direction.dot(wl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Gi.subVectors(this.origin,e);let l=o*this.direction.dot(So.crossVectors(Gi,So));if(l<0)return null;let c=o*this.direction.dot(Ml.cross(Gi));if(c<0||l+c>a)return null;let u=-o*Gi.dot(wl);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class n{constructor(e,t,i,s,r,a,o,l,c,u,h,d,p,g,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,h,d,p,g,_,m)}set(e,t,i,s,r,a,o,l,c,u,h,d,p,g,_,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Bs.setFromMatrixColumn(e,0).length(),r=1/Bs.setFromMatrixColumn(e,1).length(),a=1/Bs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,p=a*h,g=o*u,_=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,p=l*h,g=c*u,_=c*h;t[0]=d+_*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,p=l*h,g=c*u,_=c*h;t[0]=d-_*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,p=a*h,g=o*u,_=o*h;t[0]=l*u,t[4]=g*c-p,t[8]=d*c+_,t[1]=l*h,t[5]=_*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=_-d*h,t[8]=g*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*h+g,t[10]=d-_*h}else if(e.order==="XZY"){let d=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+_,t[5]=a*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dm,e,Um)}lookAt(e,t,i){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Wi.crossVectors(i,En),Wi.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Wi.crossVectors(i,En)),Wi.normalize(),To.crossVectors(En,Wi),s[0]=Wi.x,s[4]=To.x,s[8]=En.x,s[1]=Wi.y,s[5]=To.y,s[9]=En.y,s[2]=Wi.z,s[6]=To.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],p=i[13],g=i[2],_=i[6],m=i[10],f=i[14],x=i[3],v=i[7],y=i[11],S=i[15],E=s[0],T=s[4],L=s[8],Z=s[12],M=s[1],R=s[5],k=s[9],X=s[13],F=s[2],O=s[6],V=s[10],K=s[14],J=s[3],se=s[7],he=s[11],Y=s[15];return r[0]=a*E+o*M+l*F+c*J,r[4]=a*T+o*R+l*O+c*se,r[8]=a*L+o*k+l*V+c*he,r[12]=a*Z+o*X+l*K+c*Y,r[1]=u*E+h*M+d*F+p*J,r[5]=u*T+h*R+d*O+p*se,r[9]=u*L+h*k+d*V+p*he,r[13]=u*Z+h*X+d*K+p*Y,r[2]=g*E+_*M+m*F+f*J,r[6]=g*T+_*R+m*O+f*se,r[10]=g*L+_*k+m*V+f*he,r[14]=g*Z+_*X+m*K+f*Y,r[3]=x*E+v*M+y*F+S*J,r[7]=x*T+v*R+y*O+S*se,r[11]=x*L+v*k+y*V+S*he,r[15]=x*Z+v*X+y*K+S*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14],g=e[3],_=e[7],m=e[11],f=e[15];return g*(+r*l*h-s*c*h-r*o*d+i*c*d+s*o*p-i*l*p)+_*(+t*l*p-t*c*d+r*a*d-s*a*p+s*c*u-r*l*u)+m*(+t*c*h-t*o*p-r*a*h+i*a*p+r*o*u-i*c*u)+f*(-s*o*u-t*l*h+t*o*d+s*a*h-i*a*d+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],g=e[12],_=e[13],m=e[14],f=e[15],x=h*m*c-_*d*c+_*l*p-o*m*p-h*l*f+o*d*f,v=g*d*c-u*m*c-g*l*p+a*m*p+u*l*f-a*d*f,y=u*_*c-g*h*c+g*o*p-a*_*p-u*o*f+a*h*f,S=g*h*l-u*_*l-g*o*d+a*_*d+u*o*m-a*h*m,E=t*x+i*v+s*y+r*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return e[0]=x*T,e[1]=(_*d*r-h*m*r-_*s*p+i*m*p+h*s*f-i*d*f)*T,e[2]=(o*m*r-_*l*r+_*s*c-i*m*c-o*s*f+i*l*f)*T,e[3]=(h*l*r-o*d*r-h*s*c+i*d*c+o*s*p-i*l*p)*T,e[4]=v*T,e[5]=(u*m*r-g*d*r+g*s*p-t*m*p-u*s*f+t*d*f)*T,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*f-t*l*f)*T,e[7]=(a*d*r-u*l*r+u*s*c-t*d*c-a*s*p+t*l*p)*T,e[8]=y*T,e[9]=(g*h*r-u*_*r-g*i*p+t*_*p+u*i*f-t*h*f)*T,e[10]=(a*_*r-g*o*r+g*i*c-t*_*c-a*i*f+t*o*f)*T,e[11]=(u*o*r-a*h*r-u*i*c+t*h*c+a*i*p-t*o*p)*T,e[12]=S*T,e[13]=(u*_*s-g*h*s+g*i*d-t*_*d-u*i*m+t*h*m)*T,e[14]=(g*o*s-a*_*s-g*i*l+t*_*l+a*i*m-t*o*m)*T,e[15]=(a*h*s-u*o*s+u*i*l-t*h*l-a*i*d+t*o*d)*T,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,p=r*u,g=r*h,_=a*u,m=a*h,f=o*h,x=l*c,v=l*u,y=l*h,S=i.x,E=i.y,T=i.z;return s[0]=(1-(_+f))*S,s[1]=(p+y)*S,s[2]=(g-v)*S,s[3]=0,s[4]=(p-y)*E,s[5]=(1-(d+f))*E,s[6]=(m+x)*E,s[7]=0,s[8]=(g+v)*T,s[9]=(m-x)*T,s[10]=(1-(d+_))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Bs.set(s[0],s[1],s[2]).length(),a=Bs.set(s[4],s[5],s[6]).length(),o=Bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Vn.copy(this);let c=1/r,u=1/a,h=1/o;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=u,Vn.elements[5]*=u,Vn.elements[6]*=u,Vn.elements[8]*=h,Vn.elements[9]*=h,Vn.elements[10]*=h,t.setFromRotationMatrix(Vn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Ti){let l=this.elements,c=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),d=(i+s)/(i-s),p,g;if(o===Ti)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===na)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Ti){let l=this.elements,c=1/(t-e),u=1/(i-s),h=1/(a-r),d=(t+e)*c,p=(i+s)*u,g,_;if(o===Ti)g=(a+r)*h,_=-2*h;else if(o===na)g=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Bs=new I,Vn=new ft,Dm=new I(0,0,0),Um=new I(1,1,1),Wi=new I,To=new I,En=new I,mh=new ft,vh=new pt,ri=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return mh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vh.setFromEuler(this),this.setFromQuaternion(vh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fm=0,gh=new I,Hs=new pt,xi=new ft,Ao=new I,Dr=new I,zm=new I,Nm=new pt,xh=new I(1,0,0),yh=new I(0,1,0),_h=new I(0,0,1),Om={type:"added"},km={type:"removed"},Rn=class n extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new ri,i=new pt,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new ut}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.premultiply(Hs),this}rotateX(e){return this.rotateOnAxis(xh,e)}rotateY(e){return this.rotateOnAxis(yh,e)}rotateZ(e){return this.rotateOnAxis(_h,e)}translateOnAxis(e,t){return gh.copy(e).applyQuaternion(this.quaternion),this.position.add(gh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xh,e)}translateY(e){return this.translateOnAxis(yh,e)}translateZ(e){return this.translateOnAxis(_h,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ao.copy(e):Ao.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Dr,Ao,this.up):xi.lookAt(Ao,Dr,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(xi),this.quaternion.premultiply(Hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Om)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(km)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,e,zm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,Nm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Rn.DEFAULT_UP=new I(0,1,0);Rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=new I,yi=new I,bl=new I,_i=new I,Vs=new I,Gs=new I,Mh=new I,El=new I,Sl=new I,Tl=new I,Qs=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Gn.subVectors(e,t),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Gn.subVectors(s,t),yi.subVectors(i,t),bl.subVectors(e,t);let a=Gn.dot(Gn),o=Gn.dot(yi),l=Gn.dot(bl),c=yi.dot(yi),u=yi.dot(bl),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,_i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_i.x),l.addScaledVector(a,_i.y),l.addScaledVector(o,_i.z),l)}static isFrontFacing(e,t,i,s){return Gn.subVectors(i,t),yi.subVectors(e,t),Gn.cross(yi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Gn.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Vs.subVectors(s,i),Gs.subVectors(r,i),El.subVectors(e,i);let l=Vs.dot(El),c=Gs.dot(El);if(l<=0&&c<=0)return t.copy(i);Sl.subVectors(e,s);let u=Vs.dot(Sl),h=Gs.dot(Sl);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(Vs,a);Tl.subVectors(e,r);let p=Vs.dot(Tl),g=Gs.dot(Tl);if(g>=0&&p<=g)return t.copy(r);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Gs,o);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return Mh.subVectors(r,s),o=(h-u)/(h-u+(p-g)),t.copy(s).addScaledVector(Mh,o);let f=1/(m+_+d);return a=_*f,o=d*f,t.copy(i).addScaledVector(Vs,a).addScaledVector(Gs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},Ro={h:0,s:0,l:0};function Al(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var He=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Mt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Mt.workingColorSpace){if(e=Uc(e,1),t=Jt(t,0,1),i=Jt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Al(a,r,e+1/3),this.g=Al(a,r,e),this.b=Al(a,r,e-1/3)}return Mt.toWorkingColorSpace(this,s),this}setStyle(e,t=Ht){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let i=Sf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}copyLinearToSRGB(e){return this.r=ml(e.r),this.g=ml(e.g),this.b=ml(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return Mt.fromWorkingColorSpace(an.copy(this),e),Math.round(Jt(an.r*255,0,255))*65536+Math.round(Jt(an.g*255,0,255))*256+Math.round(Jt(an.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.fromWorkingColorSpace(an.copy(this),t);let i=an.r,s=an.g,r=an.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Mt.workingColorSpace){return Mt.fromWorkingColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=Ht){Mt.fromWorkingColorSpace(an.copy(this),e);let t=an.r,i=an.g,s=an.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(Ro);let i=Or(qi.h,Ro.h,t),s=Or(qi.s,Ro.s,t),r=Or(qi.l,Ro.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new He;He.NAMES=Sf;var Bm=0,Qi=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=ir,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xs,this.blendDst=Ai,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Ko,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ir&&(i.blending=this.blending),this.side!==ji&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==xs&&(i.blendSrc=this.blendSrc),this.blendDst!==Ai&&(i.blendDst=this.blendDst),this.blendEquation!==bi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ko&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ah&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Fs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Fs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},hr=class extends Qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ff,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ft=new I,Co=new ye,en=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=lh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return sr("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Co.fromBufferAttribute(this,t),Co.applyMatrix3(e),this.setXY(t,Co.x,Co.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Js(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=un(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Js(t,this.array)),t}setX(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Js(t,this.array)),t}setY(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Js(t,this.array)),t}setZ(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Js(t,this.array)),t}setW(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),i=un(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),i=un(i,this.array),s=un(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),i=un(i,this.array),s=un(s,this.array),r=un(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==lh&&(e.usage=this.usage),e}};var la=class extends en{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ca=class extends en{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ee=class extends en{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Hm=0,Un=new ft,Rl=new Rn,Ws=new I,Sn=new An,Ur=new An,jt=new I,tt=class n extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ef(e)?ca:la)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ut().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,i){return Un.makeTranslation(e,t,i),this.applyMatrix4(Un),this}scale(e,t,i){return Un.makeScale(e,t,i),this.applyMatrix4(Un),this}lookAt(e){return Rl.lookAt(e),Rl.updateMatrix(),this.applyMatrix4(Rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ee(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ur.setFromBufferAttribute(o),this.morphTargetsRelative?(jt.addVectors(Sn.min,Ur.min),Sn.expandByPoint(jt),jt.addVectors(Sn.max,Ur.max),Sn.expandByPoint(jt)):(Sn.expandByPoint(Ur.min),Sn.expandByPoint(Ur.max))}Sn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)jt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(jt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)jt.fromBufferAttribute(o,c),l&&(Ws.fromBufferAttribute(e,c),jt.add(Ws)),s=Math.max(s,i.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],u=[];for(let M=0;M<o;M++)c[M]=new I,u[M]=new I;let h=new I,d=new I,p=new I,g=new ye,_=new ye,m=new ye,f=new I,x=new I;function v(M,R,k){h.fromArray(s,M*3),d.fromArray(s,R*3),p.fromArray(s,k*3),g.fromArray(a,M*2),_.fromArray(a,R*2),m.fromArray(a,k*2),d.sub(h),p.sub(h),_.sub(g),m.sub(g);let X=1/(_.x*m.y-m.x*_.y);isFinite(X)&&(f.copy(d).multiplyScalar(m.y).addScaledVector(p,-_.y).multiplyScalar(X),x.copy(p).multiplyScalar(_.x).addScaledVector(d,-m.x).multiplyScalar(X),c[M].add(f),c[R].add(f),c[k].add(f),u[M].add(x),u[R].add(x),u[k].add(x))}let y=this.groups;y.length===0&&(y=[{start:0,count:i.length}]);for(let M=0,R=y.length;M<R;++M){let k=y[M],X=k.start,F=k.count;for(let O=X,V=X+F;O<V;O+=3)v(i[O+0],i[O+1],i[O+2])}let S=new I,E=new I,T=new I,L=new I;function Z(M){T.fromArray(r,M*3),L.copy(T);let R=c[M];S.copy(R),S.sub(T.multiplyScalar(T.dot(R))).normalize(),E.crossVectors(L,R);let X=E.dot(u[M])<0?-1:1;l[M*4]=S.x,l[M*4+1]=S.y,l[M*4+2]=S.z,l[M*4+3]=X}for(let M=0,R=y.length;M<R;++M){let k=y[M],X=k.start,F=k.count;for(let O=X,V=X+F;O<V;O+=3)Z(i[O+0]),Z(i[O+1]),Z(i[O+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new en(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,u=new I,h=new I;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*u;for(let f=0;f<u;f++)d[g++]=c[p++]}return new en(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],p=e(d,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wh=new ft,hs=new ur,Po=new Ri,bh=new I,qs=new I,Xs=new I,Ys=new I,Cl=new I,Lo=new I,Io=new ye,Do=new ye,Uo=new ye,Eh=new I,Sh=new I,Th=new I,Fo=new I,zo=new I,Ge=class extends Rn{constructor(e=new tt,t=new hr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Lo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(Cl.fromBufferAttribute(h,e),a?Lo.addScaledVector(Cl,u):Lo.addScaledVector(Cl.sub(t),u))}t.add(Lo)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Po.copy(i.boundingSphere),Po.applyMatrix4(r),hs.copy(e.ray).recast(e.near),!(Po.containsPoint(hs.origin)===!1&&(hs.intersectSphere(Po,bh)===null||hs.origin.distanceToSquared(bh)>(e.far-e.near)**2))&&(wh.copy(r).invert(),hs.copy(e.ray).applyMatrix4(wh),!(i.boundingBox!==null&&hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,hs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],f=a[m.materialIndex],x=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=x,S=v;y<S;y+=3){let E=o.getX(y),T=o.getX(y+1),L=o.getX(y+2);s=No(this,f,e,i,c,u,h,E,T,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let x=o.getX(m),v=o.getX(m+1),y=o.getX(m+2);s=No(this,a,e,i,c,u,h,x,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],f=a[m.materialIndex],x=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=x,S=v;y<S;y+=3){let E=y,T=y+1,L=y+2;s=No(this,f,e,i,c,u,h,E,T,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let x=m,v=m+1,y=m+2;s=No(this,a,e,i,c,u,h,x,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Vm(n,e,t,i,s,r,a,o){let l;if(e.side===ln?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===ji,o),l===null)return null;zo.copy(o),zo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(zo);return c<t.near||c>t.far?null:{distance:c,point:zo.clone(),object:n}}function No(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,qs),n.getVertexPosition(l,Xs),n.getVertexPosition(c,Ys);let u=Vm(n,e,t,i,qs,Xs,Ys,Fo);if(u){s&&(Io.fromBufferAttribute(s,o),Do.fromBufferAttribute(s,l),Uo.fromBufferAttribute(s,c),u.uv=Qs.getInterpolation(Fo,qs,Xs,Ys,Io,Do,Uo,new ye)),r&&(Io.fromBufferAttribute(r,o),Do.fromBufferAttribute(r,l),Uo.fromBufferAttribute(r,c),u.uv1=Qs.getInterpolation(Fo,qs,Xs,Ys,Io,Do,Uo,new ye),u.uv2=u.uv1),a&&(Eh.fromBufferAttribute(a,o),Sh.fromBufferAttribute(a,l),Th.fromBufferAttribute(a,c),u.normal=Qs.getInterpolation(Fo,qs,Xs,Ys,Eh,Sh,Th,new I),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new I,materialIndex:0};Qs.getNormal(qs,Xs,Ys,h.normal),u.face=h}return u}var Xr=class n extends tt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(h,2));function g(_,m,f,x,v,y,S,E,T,L,Z){let M=y/T,R=S/L,k=y/2,X=S/2,F=E/2,O=T+1,V=L+1,K=0,J=0,se=new I;for(let he=0;he<V;he++){let Y=he*R-X;for(let te=0;te<O;te++){let ie=te*M-k;se[_]=ie*x,se[m]=Y*v,se[f]=F,c.push(se.x,se.y,se.z),se[_]=0,se[m]=0,se[f]=E>0?1:-1,u.push(se.x,se.y,se.z),h.push(te/T),h.push(1-he/L),K+=1}}for(let he=0;he<L;he++)for(let Y=0;Y<T;Y++){let te=d+Y+O*he,ie=d+Y+O*(he+1),D=d+(Y+1)+O*(he+1),C=d+(Y+1)+O*he;l.push(te,ie,C),l.push(ie,D,C),J+=6}o.addGroup(p,J,Z),p+=J,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function fr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function hn(n){let e={};for(let t=0;t<n.length;t++){let i=fr(n[t]);for(let s in i)e[s]=i[s]}return e}function Gm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Tf(n){return n.getRenderTarget()===null?n.outputColorSpace:Mt.workingColorSpace}var Wm={clone:fr,merge:hn},qm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nt=class extends Qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qm,this.fragmentShader=Xm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fr(e.uniforms),this.uniformsGroups=Gm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Fn=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Ti}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xi=new I,Ah=new ye,Rh=new ye,Vt=class extends Fn{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Wr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Nr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wr*2*Math.atan(Math.tan(Nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z)}getViewSize(e,t){return this.getViewBounds(e,Ah,Rh),t.subVectors(Rh,Ah)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Nr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zs=-90,$s=1,Xl=class extends Rn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vt(Zs,$s,e,t);s.layers=this.layers,this.add(s);let r=new Vt(Zs,$s,e,t);r.layers=this.layers,this.add(r);let a=new Vt(Zs,$s,e,t);a.layers=this.layers,this.add(a);let o=new Vt(Zs,$s,e,t);o.layers=this.layers,this.add(o);let l=new Vt(Zs,$s,e,t);l.layers=this.layers,this.add(l);let c=new Vt(Zs,$s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===na)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ua=class extends zt{constructor(e,t,i,s,r,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:ar,super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yl=class extends Nt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(sr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===gs?Ht:Gt),this.texture=new ua(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:At}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xr(5,5,5),r=new nt({name:"CubemapFromEquirect",uniforms:fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:Zi});r.uniforms.tEquirect.value=t;let a=new Ge(s,r),o=t.minFilter;return t.minFilter===Si&&(t.minFilter=At),new Xl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Pl=new I,Ym=new I,Zm=new ut,wi=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Pl.subVectors(i,t).cross(Ym.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Pl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Zm.getNormalMatrix(e),s=this.coplanarPoint(Pl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},fs=new Ri,Oo=new I,ha=class{constructor(e=new wi,t=new wi,i=new wi,s=new wi,r=new wi,a=new wi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ti){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],p=s[8],g=s[9],_=s[10],m=s[11],f=s[12],x=s[13],v=s[14],y=s[15];if(i[0].setComponents(l-r,d-c,m-p,y-f).normalize(),i[1].setComponents(l+r,d+c,m+p,y+f).normalize(),i[2].setComponents(l+a,d+u,m+g,y+x).normalize(),i[3].setComponents(l-a,d-u,m-g,y-x).normalize(),i[4].setComponents(l-o,d-h,m-_,y-v).normalize(),t===Ti)i[5].setComponents(l+o,d+h,m+_,y+v).normalize();else if(t===na)i[5].setComponents(o,h,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(e){return fs.center.set(0,0,0),fs.radius=.7071067811865476,fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Oo.x=s.normal.x>0?e.max.x:e.min.x,Oo.y=s.normal.y>0?e.max.y:e.min.y,Oo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Oo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Af(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function $m(n,e){let t=e.isWebGL2,i=new WeakMap;function s(c,u){let h=c.array,d=c.usage,p=h.byteLength,g=n.createBuffer();n.bindBuffer(u,g),n.bufferData(u,h,d),c.onUploadCallback();let _;if(h instanceof Float32Array)_=n.FLOAT;else if(h instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)_=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=n.SHORT;else if(h instanceof Uint32Array)_=n.UNSIGNED_INT;else if(h instanceof Int32Array)_=n.INT;else if(h instanceof Int8Array)_=n.BYTE;else if(h instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:p}}function r(c,u,h){let d=u.array,p=u._updateRange,g=u.updateRanges;if(n.bindBuffer(h,c),p.count===-1&&g.length===0&&n.bufferSubData(h,0,d),g.length!==0){for(let _=0,m=g.length;_<m;_++){let f=g[_];t?n.bufferSubData(h,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count):n.bufferSubData(h,f.start*d.BYTES_PER_ELEMENT,d.subarray(f.start,f.start+f.count))}u.clearUpdateRanges()}p.count!==-1&&(t?n.bufferSubData(h,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):n.bufferSubData(h,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),u.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);u&&(n.deleteBuffer(u.buffer),i.delete(c))}function l(c,u){if(c.isGLBufferAttribute){let d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);if(h===void 0)i.set(c,s(c,u));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,c,u),h.version=c.version}}return{get:a,remove:o,update:l}}var Wt=class n extends tt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,p=[],g=[],_=[],m=[];for(let f=0;f<u;f++){let x=f*d-a;for(let v=0;v<c;v++){let y=v*h-r;g.push(y,-x,0),_.push(0,0,1),m.push(v/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<o;x++){let v=x+c*f,y=x+c*(f+1),S=x+1+c*(f+1),E=x+1+c*f;p.push(v,y,E),p.push(y,S,E)}this.setIndex(p),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(_,3)),this.setAttribute("uv",new Ee(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jm=`#ifdef USE_ALPHAHASH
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
#endif`,Jm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n0=`#ifdef USE_AOMAP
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
#endif`,i0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s0=`#ifdef USE_BATCHING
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
#endif`,r0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,o0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,c0=`#ifdef USE_IRIDESCENCE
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
#endif`,u0=`#ifdef USE_BUMPMAP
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
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,v0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,g0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,x0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,y0=`#define PI 3.141592653589793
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
} // validated`,_0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,M0=`vec3 transformedNormal = objectNormal;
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
#endif`,w0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,b0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,E0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T0="gl_FragColor = linearToOutputTexel( gl_FragColor );",A0=`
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
}`,R0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,P0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,I0=`#ifdef USE_ENVMAP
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
#endif`,D0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N0=`#ifdef USE_GRADIENTMAP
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
}`,O0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,k0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,B0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V0=`uniform bool receiveShadow;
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
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,W0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Z0=`PhysicalMaterial material;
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
#endif`,$0=`struct PhysicalMaterial {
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
}`,K0=`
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
#endif`,j0=`#if defined( RE_IndirectDiffuse )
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
#endif`,J0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Q0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ev=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,nv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,iv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ov=`#if defined( USE_POINTS_UV )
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
#endif`,av=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cv=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,uv=`#ifdef USE_MORPHNORMALS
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
#endif`,hv=`#ifdef USE_MORPHTARGETS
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
#endif`,fv=`#ifdef USE_MORPHTARGETS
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
#endif`,dv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xv=`#ifdef USE_NORMALMAP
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
#endif`,yv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_v=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ev=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Av=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Iv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Uv=`float getShadowMask() {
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
}`,Fv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zv=`#ifdef USE_SKINNING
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
#endif`,Nv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ov=`#ifdef USE_SKINNING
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
#endif`,kv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gv=`#ifdef USE_TRANSMISSION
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
#endif`,Wv=`#ifdef USE_TRANSMISSION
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
#endif`,qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$v=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kv=`uniform sampler2D t2D;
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
}`,jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`#include <common>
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
}`,ng=`#if DEPTH_PACKING == 3200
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
}`,ig=`#define DISTANCE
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
}`,sg=`#define DISTANCE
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`uniform float scale;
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
}`,lg=`uniform vec3 diffuse;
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
}`,cg=`#include <common>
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
}`,ug=`uniform vec3 diffuse;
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
}`,hg=`#define LAMBERT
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
}`,fg=`#define LAMBERT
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
}`,dg=`#define MATCAP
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
}`,pg=`#define MATCAP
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
}`,mg=`#define NORMAL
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
}`,vg=`#define NORMAL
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
}`,gg=`#define PHONG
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
}`,xg=`#define PHONG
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
}`,yg=`#define STANDARD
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
}`,_g=`#define STANDARD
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
}`,Mg=`#define TOON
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
}`,wg=`#define TOON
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
}`,bg=`uniform float size;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Sg=`#include <common>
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
}`,Tg=`uniform vec3 color;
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
}`,Ag=`uniform float rotation;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:Km,alphahash_pars_fragment:jm,alphamap_fragment:Jm,alphamap_pars_fragment:Qm,alphatest_fragment:e0,alphatest_pars_fragment:t0,aomap_fragment:n0,aomap_pars_fragment:i0,batching_pars_vertex:s0,batching_vertex:r0,begin_vertex:o0,beginnormal_vertex:a0,bsdfs:l0,iridescence_fragment:c0,bumpmap_pars_fragment:u0,clipping_planes_fragment:h0,clipping_planes_pars_fragment:f0,clipping_planes_pars_vertex:d0,clipping_planes_vertex:p0,color_fragment:m0,color_pars_fragment:v0,color_pars_vertex:g0,color_vertex:x0,common:y0,cube_uv_reflection_fragment:_0,defaultnormal_vertex:M0,displacementmap_pars_vertex:w0,displacementmap_vertex:b0,emissivemap_fragment:E0,emissivemap_pars_fragment:S0,colorspace_fragment:T0,colorspace_pars_fragment:A0,envmap_fragment:R0,envmap_common_pars_fragment:C0,envmap_pars_fragment:P0,envmap_pars_vertex:L0,envmap_physical_pars_fragment:G0,envmap_vertex:I0,fog_vertex:D0,fog_pars_vertex:U0,fog_fragment:F0,fog_pars_fragment:z0,gradientmap_pars_fragment:N0,lightmap_fragment:O0,lightmap_pars_fragment:k0,lights_lambert_fragment:B0,lights_lambert_pars_fragment:H0,lights_pars_begin:V0,lights_toon_fragment:W0,lights_toon_pars_fragment:q0,lights_phong_fragment:X0,lights_phong_pars_fragment:Y0,lights_physical_fragment:Z0,lights_physical_pars_fragment:$0,lights_fragment_begin:K0,lights_fragment_maps:j0,lights_fragment_end:J0,logdepthbuf_fragment:Q0,logdepthbuf_pars_fragment:ev,logdepthbuf_pars_vertex:tv,logdepthbuf_vertex:nv,map_fragment:iv,map_pars_fragment:sv,map_particle_fragment:rv,map_particle_pars_fragment:ov,metalnessmap_fragment:av,metalnessmap_pars_fragment:lv,morphcolor_vertex:cv,morphnormal_vertex:uv,morphtarget_pars_vertex:hv,morphtarget_vertex:fv,normal_fragment_begin:dv,normal_fragment_maps:pv,normal_pars_fragment:mv,normal_pars_vertex:vv,normal_vertex:gv,normalmap_pars_fragment:xv,clearcoat_normal_fragment_begin:yv,clearcoat_normal_fragment_maps:_v,clearcoat_pars_fragment:Mv,iridescence_pars_fragment:wv,opaque_fragment:bv,packing:Ev,premultiplied_alpha_fragment:Sv,project_vertex:Tv,dithering_fragment:Av,dithering_pars_fragment:Rv,roughnessmap_fragment:Cv,roughnessmap_pars_fragment:Pv,shadowmap_pars_fragment:Lv,shadowmap_pars_vertex:Iv,shadowmap_vertex:Dv,shadowmask_pars_fragment:Uv,skinbase_vertex:Fv,skinning_pars_vertex:zv,skinning_vertex:Nv,skinnormal_vertex:Ov,specularmap_fragment:kv,specularmap_pars_fragment:Bv,tonemapping_fragment:Hv,tonemapping_pars_fragment:Vv,transmission_fragment:Gv,transmission_pars_fragment:Wv,uv_pars_fragment:qv,uv_pars_vertex:Xv,uv_vertex:Yv,worldpos_vertex:Zv,background_vert:$v,background_frag:Kv,backgroundCube_vert:jv,backgroundCube_frag:Jv,cube_vert:Qv,cube_frag:eg,depth_vert:tg,depth_frag:ng,distanceRGBA_vert:ig,distanceRGBA_frag:sg,equirect_vert:rg,equirect_frag:og,linedashed_vert:ag,linedashed_frag:lg,meshbasic_vert:cg,meshbasic_frag:ug,meshlambert_vert:hg,meshlambert_frag:fg,meshmatcap_vert:dg,meshmatcap_frag:pg,meshnormal_vert:mg,meshnormal_frag:vg,meshphong_vert:gg,meshphong_frag:xg,meshphysical_vert:yg,meshphysical_frag:_g,meshtoon_vert:Mg,meshtoon_frag:wg,points_vert:bg,points_frag:Eg,shadow_vert:Sg,shadow_frag:Tg,sprite_vert:Ag,sprite_frag:Rg},De={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},ii={basic:{uniforms:hn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:hn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new He(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:hn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:hn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:hn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new He(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:hn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:hn([De.points,De.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:hn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:hn([De.common,De.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:hn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:hn([De.sprite,De.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:hn([De.common,De.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:hn([De.lights,De.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};ii.physical={uniforms:hn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var ko={r:0,b:0,g:0};function Cg(n,e,t,i,s,r,a){let o=new He(0),l=r===!0?0:1,c,u,h=null,d=0,p=null;function g(m,f){let x=!1,v=f.isScene===!0?f.background:null;v&&v.isTexture&&(v=(f.backgroundBlurriness>0?t:e).get(v)),v===null?_(o,l):v&&v.isColor&&(_(v,1),x=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Ta)?(u===void 0&&(u=new Ge(new Xr(1,1,1),new nt({name:"BackgroundCubeMaterial",uniforms:fr(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,u.material.toneMapped=Mt.getTransfer(v.colorSpace)!==Et,(h!==v||d!==v.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=v,d=v.version,p=n.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ge(new Wt(2,2),new nt({name:"BackgroundMaterial",uniforms:fr(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=Mt.getTransfer(v.colorSpace)!==Et,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,p=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function _(m,f){m.getRGB(ko,Tf(n)),i.buffers.color.setClear(ko.r,ko.g,ko.b,f,a)}return{getClearColor:function(){return o},setClearColor:function(m,f=1){o.set(m),l=f,_(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,_(o,l)},render:g}}function Pg(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=m(null),c=l,u=!1;function h(F,O,V,K,J){let se=!1;if(a){let he=_(K,V,O);c!==he&&(c=he,p(c.object)),se=f(F,K,V,J),se&&x(F,K,V,J)}else{let he=O.wireframe===!0;(c.geometry!==K.id||c.program!==V.id||c.wireframe!==he)&&(c.geometry=K.id,c.program=V.id,c.wireframe=he,se=!0)}J!==null&&t.update(J,n.ELEMENT_ARRAY_BUFFER),(se||u)&&(u=!1,L(F,O,V,K),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function d(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function p(F){return i.isWebGL2?n.bindVertexArray(F):r.bindVertexArrayOES(F)}function g(F){return i.isWebGL2?n.deleteVertexArray(F):r.deleteVertexArrayOES(F)}function _(F,O,V){let K=V.wireframe===!0,J=o[F.id];J===void 0&&(J={},o[F.id]=J);let se=J[O.id];se===void 0&&(se={},J[O.id]=se);let he=se[K];return he===void 0&&(he=m(d()),se[K]=he),he}function m(F){let O=[],V=[],K=[];for(let J=0;J<s;J++)O[J]=0,V[J]=0,K[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:V,attributeDivisors:K,object:F,attributes:{},index:null}}function f(F,O,V,K){let J=c.attributes,se=O.attributes,he=0,Y=V.getAttributes();for(let te in Y)if(Y[te].location>=0){let D=J[te],C=se[te];if(C===void 0&&(te==="instanceMatrix"&&F.instanceMatrix&&(C=F.instanceMatrix),te==="instanceColor"&&F.instanceColor&&(C=F.instanceColor)),D===void 0||D.attribute!==C||C&&D.data!==C.data)return!0;he++}return c.attributesNum!==he||c.index!==K}function x(F,O,V,K){let J={},se=O.attributes,he=0,Y=V.getAttributes();for(let te in Y)if(Y[te].location>=0){let D=se[te];D===void 0&&(te==="instanceMatrix"&&F.instanceMatrix&&(D=F.instanceMatrix),te==="instanceColor"&&F.instanceColor&&(D=F.instanceColor));let C={};C.attribute=D,D&&D.data&&(C.data=D.data),J[te]=C,he++}c.attributes=J,c.attributesNum=he,c.index=K}function v(){let F=c.newAttributes;for(let O=0,V=F.length;O<V;O++)F[O]=0}function y(F){S(F,0)}function S(F,O){let V=c.newAttributes,K=c.enabledAttributes,J=c.attributeDivisors;V[F]=1,K[F]===0&&(n.enableVertexAttribArray(F),K[F]=1),J[F]!==O&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](F,O),J[F]=O)}function E(){let F=c.newAttributes,O=c.enabledAttributes;for(let V=0,K=O.length;V<K;V++)O[V]!==F[V]&&(n.disableVertexAttribArray(V),O[V]=0)}function T(F,O,V,K,J,se,he){he===!0?n.vertexAttribIPointer(F,O,V,J,se):n.vertexAttribPointer(F,O,V,K,J,se)}function L(F,O,V,K){if(i.isWebGL2===!1&&(F.isInstancedMesh||K.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();let J=K.attributes,se=V.getAttributes(),he=O.defaultAttributeValues;for(let Y in se){let te=se[Y];if(te.location>=0){let ie=J[Y];if(ie===void 0&&(Y==="instanceMatrix"&&F.instanceMatrix&&(ie=F.instanceMatrix),Y==="instanceColor"&&F.instanceColor&&(ie=F.instanceColor)),ie!==void 0){let D=ie.normalized,C=ie.itemSize,z=t.get(ie);if(z===void 0)continue;let N=z.buffer,G=z.type,q=z.bytesPerElement,oe=i.isWebGL2===!0&&(G===n.INT||G===n.UNSIGNED_INT||ie.gpuType===pf);if(ie.isInterleavedBufferAttribute){let re=ie.data,A=re.stride,j=ie.offset;if(re.isInstancedInterleavedBuffer){for(let W=0;W<te.locationSize;W++)S(te.location+W,re.meshPerAttribute);F.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let W=0;W<te.locationSize;W++)y(te.location+W);n.bindBuffer(n.ARRAY_BUFFER,N);for(let W=0;W<te.locationSize;W++)T(te.location+W,C/te.locationSize,G,D,A*q,(j+C/te.locationSize*W)*q,oe)}else{if(ie.isInstancedBufferAttribute){for(let re=0;re<te.locationSize;re++)S(te.location+re,ie.meshPerAttribute);F.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let re=0;re<te.locationSize;re++)y(te.location+re);n.bindBuffer(n.ARRAY_BUFFER,N);for(let re=0;re<te.locationSize;re++)T(te.location+re,C/te.locationSize,G,D,C*q,C/te.locationSize*re*q,oe)}}else if(he!==void 0){let D=he[Y];if(D!==void 0)switch(D.length){case 2:n.vertexAttrib2fv(te.location,D);break;case 3:n.vertexAttrib3fv(te.location,D);break;case 4:n.vertexAttrib4fv(te.location,D);break;default:n.vertexAttrib1fv(te.location,D)}}}}E()}function Z(){k();for(let F in o){let O=o[F];for(let V in O){let K=O[V];for(let J in K)g(K[J].object),delete K[J];delete O[V]}delete o[F]}}function M(F){if(o[F.id]===void 0)return;let O=o[F.id];for(let V in O){let K=O[V];for(let J in K)g(K[J].object),delete K[J];delete O[V]}delete o[F.id]}function R(F){for(let O in o){let V=o[O];if(V[F.id]===void 0)continue;let K=V[F.id];for(let J in K)g(K[J].object),delete K[J];delete V[F.id]}}function k(){X(),u=!0,c!==l&&(c=l,p(c.object))}function X(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:k,resetDefaultState:X,dispose:Z,releaseStatesOfGeometry:M,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:y,disableUnusedAttributes:E}}function Lg(n,e,t,i){let s=i.isWebGL2,r;function a(u){r=u}function o(u,h){n.drawArrays(r,u,h),t.update(h,r,1)}function l(u,h,d){if(d===0)return;let p,g;if(s)p=n,g="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](r,u,h,d),t.update(h,r,d)}function c(u,h,d){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<d;g++)this.render(u[g],h[g]);else{p.multiDrawArraysWEBGL(r,u,0,h,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_];t.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function Ig(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),f=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,y=a||e.has("OES_texture_float"),S=v&&y,E=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:m,maxVaryings:f,maxFragmentUniforms:x,vertexTextures:v,floatFragmentTextures:y,floatVertexTextures:S,maxSamples:E}}function Dg(n){let e=this,t=null,i=0,s=!1,r=!1,a=new wi,o=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||i!==0||s;return s=d,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){let g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,f=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let x=r?0:i,v=x*4,y=f.clippingState||null;l.value=y,y=u(g,d,v,p);for(let S=0;S!==v;++S)y[S]=t[S];f.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,p,g){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let f=p+_*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<f)&&(m=new Float32Array(f));for(let v=0,y=p;v!==_;++v,y+=4)a.copy(h[v]).applyMatrix4(x,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Ug(n){let e=new WeakMap;function t(a,o){return o===Bl?a.mapping=ar:o===Hl&&(a.mapping=lr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Bl||o===Hl)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Yl(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Yr=class extends Fn{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},er=4,Ch=[.125,.215,.35,.446,.526,.582],ps=20,Ll=new Yr,Ph=new He,Il=null,Dl=0,Ul=0,ds=(1+Math.sqrt(5))/2,Ks=1/ds,Lh=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,ds,Ks),new I(0,ds,-Ks),new I(Ks,0,ds),new I(-Ks,0,ds),new I(ds,Ks,0),new I(-ds,Ks,0)],fa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Il=this._renderer.getRenderTarget(),Dl=this._renderer.getActiveCubeFace(),Ul=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Il,Dl,Ul),e.scissorTest=!1,Bo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ar||e.mapping===lr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Il=this._renderer.getRenderTarget(),Dl=this._renderer.getActiveCubeFace(),Ul=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:At,minFilter:At,generateMipmaps:!1,type:Tn,format:qn,colorSpace:Xn,depthBuffer:!1},s=Ih(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ih(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fg(r)),this._blurMaterial=zg(r,e,t)}return s}_compileMaterial(e){let t=new Ge(this._lodPlanes[0],e);this._renderer.compile(t,Ll)}_sceneToCubeUV(e,t,i,s){let o=new Vt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Ph),u.toneMapping=si,u.autoClear=!1;let p=new hr({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),g=new Ge(new Xr,p),_=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,_=!0):(p.color.copy(Ph),_=!0);for(let f=0;f<6;f++){let x=f%3;x===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):x===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));let v=this._cubeSize;Bo(s,x*v,f>2?v:0,v,v),u.setRenderTarget(s),_&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===ar||e.mapping===lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ge(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Bo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Ll)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Lh[(s-1)%Lh.length];this._blur(e,s-1,s,r,a)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ge(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ps-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):ps;m>ps&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ps}`);let f=[],x=0;for(let T=0;T<ps;++T){let L=T/_,Z=Math.exp(-L*L/2);f.push(Z),T===0?x+=Z:T<m&&(x+=2*Z)}for(let T=0;T<f.length;T++)f[T]=f[T]/x;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-i;let y=this._sizeLods[s],S=3*y*(s>v-er?s-v+er:0),E=4*(this._cubeSize-y);Bo(t,S,E,3*y,2*y),l.setRenderTarget(t),l.render(h,Ll)}};function Fg(n){let e=[],t=[],i=[],s=n,r=n-er+1+Ch.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-er?l=Ch[a-n+er-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,_=3,m=2,f=1,x=new Float32Array(_*g*p),v=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let E=0;E<p;E++){let T=E%3*2/3-1,L=E>2?0:-1,Z=[T,L,0,T+2/3,L,0,T+2/3,L+1,0,T,L,0,T+2/3,L+1,0,T,L+1,0];x.set(Z,_*g*E),v.set(d,m*g*E);let M=[E,E,E,E,E,E];y.set(M,f*g*E)}let S=new tt;S.setAttribute("position",new en(x,_)),S.setAttribute("uv",new en(v,m)),S.setAttribute("faceIndex",new en(y,f)),e.push(S),s>er&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Ih(n,e,t){let i=new Nt(n,e,t);return i.texture.mapping=Ta,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Bo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function zg(n,e,t){let i=new Float32Array(ps),s=new I(0,1,0);return new nt({name:"SphericalGaussianBlur",defines:{n:ps,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Fc(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Dh(){return new nt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fc(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Uh(){return new nt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Fc(){return`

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
	`}function Ng(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Bl||l===Hl,u=l===ar||l===lr;if(c||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let h=e.get(o);return t===null&&(t=new fa(n)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),e.set(o,h),h.texture}else{if(e.has(o))return e.get(o).texture;{let h=o.image;if(c&&h&&h.height>0||u&&h&&s(h)){t===null&&(t=new fa(n));let d=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Og(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function kg(n,e,t,i){let s={},r=new WeakMap;function a(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let m=0,f=_.length;m<f;m++)e.remove(_[m])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let g in d)e.update(d[g],n.ARRAY_BUFFER);let p=h.morphAttributes;for(let g in p){let _=p[g];for(let m=0,f=_.length;m<f;m++)e.update(_[m],n.ARRAY_BUFFER)}}function c(h){let d=[],p=h.index,g=h.attributes.position,_=0;if(p!==null){let x=p.array;_=p.version;for(let v=0,y=x.length;v<y;v+=3){let S=x[v+0],E=x[v+1],T=x[v+2];d.push(S,E,E,T,T,S)}}else if(g!==void 0){let x=g.array;_=g.version;for(let v=0,y=x.length/3-1;v<y;v+=3){let S=v+0,E=v+1,T=v+2;d.push(S,E,E,T,T,S)}}else return;let m=new(Ef(d)?ca:la)(d,1);m.version=_;let f=r.get(h);f&&e.remove(f),r.set(h,m)}function u(h){let d=r.get(h);if(d){let p=h.index;p!==null&&d.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function Bg(n,e,t,i){let s=i.isWebGL2,r;function a(p){r=p}let o,l;function c(p){o=p.type,l=p.bytesPerElement}function u(p,g){n.drawElements(r,g,o,p*l),t.update(g,r,1)}function h(p,g,_){if(_===0)return;let m,f;if(s)m=n,f="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[f](r,g,o,p*l,_),t.update(g,r,_)}function d(p,g,_){if(_===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<_;f++)this.render(p[f]/l,g[f]);else{m.multiDrawElementsWEBGL(r,g,0,o,p,0,_);let f=0;for(let x=0;x<_;x++)f+=g[x];t.update(f,r,1)}}this.setMode=a,this.setIndex=c,this.render=u,this.renderInstances=h,this.renderMultiDraw=d}function Hg(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Vg(n,e){return n[0]-e[0]}function Gg(n,e){return Math.abs(e[1])-Math.abs(n[1])}function Wg(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,a=new Qe,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,u,h){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let p=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=p!==void 0?p.length:0,_=r.get(u);if(_===void 0||_.count!==g){let F=function(){k.dispose(),r.delete(u),u.removeEventListener("dispose",F)};_!==void 0&&_.texture.dispose();let x=u.morphAttributes.position!==void 0,v=u.morphAttributes.normal!==void 0,y=u.morphAttributes.color!==void 0,S=u.morphAttributes.position||[],E=u.morphAttributes.normal||[],T=u.morphAttributes.color||[],L=0;x===!0&&(L=1),v===!0&&(L=2),y===!0&&(L=3);let Z=u.attributes.position.count*L,M=1;Z>e.maxTextureSize&&(M=Math.ceil(Z/e.maxTextureSize),Z=e.maxTextureSize);let R=new Float32Array(Z*M*4*g),k=new aa(R,Z,M,g);k.type=Ei,k.needsUpdate=!0;let X=L*4;for(let O=0;O<g;O++){let V=S[O],K=E[O],J=T[O],se=Z*M*4*O;for(let he=0;he<V.count;he++){let Y=he*X;x===!0&&(a.fromBufferAttribute(V,he),R[se+Y+0]=a.x,R[se+Y+1]=a.y,R[se+Y+2]=a.z,R[se+Y+3]=0),v===!0&&(a.fromBufferAttribute(K,he),R[se+Y+4]=a.x,R[se+Y+5]=a.y,R[se+Y+6]=a.z,R[se+Y+7]=0),y===!0&&(a.fromBufferAttribute(J,he),R[se+Y+8]=a.x,R[se+Y+9]=a.y,R[se+Y+10]=a.z,R[se+Y+11]=J.itemSize===4?a.w:1)}}_={count:g,texture:k,size:new ye(Z,M)},r.set(u,_),u.addEventListener("dispose",F)}let m=0;for(let x=0;x<d.length;x++)m+=d[x];let f=u.morphTargetsRelative?1:1-m;h.getUniforms().setValue(n,"morphTargetBaseInfluence",f),h.getUniforms().setValue(n,"morphTargetInfluences",d),h.getUniforms().setValue(n,"morphTargetsTexture",_.texture,t),h.getUniforms().setValue(n,"morphTargetsTextureSize",_.size)}else{let p=d===void 0?0:d.length,g=i[u.id];if(g===void 0||g.length!==p){g=[];for(let v=0;v<p;v++)g[v]=[v,0];i[u.id]=g}for(let v=0;v<p;v++){let y=g[v];y[0]=v,y[1]=d[v]}g.sort(Gg);for(let v=0;v<8;v++)v<p&&g[v][1]?(o[v][0]=g[v][0],o[v][1]=g[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(Vg);let _=u.morphAttributes.position,m=u.morphAttributes.normal,f=0;for(let v=0;v<8;v++){let y=o[v],S=y[0],E=y[1];S!==Number.MAX_SAFE_INTEGER&&E?(_&&u.getAttribute("morphTarget"+v)!==_[S]&&u.setAttribute("morphTarget"+v,_[S]),m&&u.getAttribute("morphNormal"+v)!==m[S]&&u.setAttribute("morphNormal"+v,m[S]),s[v]=E,f+=E):(_&&u.hasAttribute("morphTarget"+v)===!0&&u.deleteAttribute("morphTarget"+v),m&&u.hasAttribute("morphNormal"+v)===!0&&u.deleteAttribute("morphNormal"+v),s[v]=0)}let x=u.morphTargetsRelative?1:1-f;h.getUniforms().setValue(n,"morphTargetBaseInfluence",x),h.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function qg(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var da=class extends zt{constructor(e,t,i,s,r,a,o,l,c,u){if(u=u!==void 0?u:vs,u!==vs&&u!==cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===vs&&(i=Yi),i===void 0&&u===cr&&(i=ms),super(null,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Bt,this.minFilter=l!==void 0?l:Bt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Rf=new zt,Cf=new da(1,1);Cf.compareFunction=wf;var Pf=new aa,Lf=new ql,If=new ua,Fh=[],zh=[],Nh=new Float32Array(16),Oh=new Float32Array(9),kh=new Float32Array(4);function xr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Fh[s];if(r===void 0&&(r=new Float32Array(s),Fh[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Xt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ra(n,e){let t=zh[e];t===void 0&&(t=new Int32Array(e),zh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Xg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Yg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2fv(this.addr,e),Xt(t,e)}}function Zg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;n.uniform3fv(this.addr,e),Xt(t,e)}}function $g(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4fv(this.addr,e),Xt(t,e)}}function Kg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(qt(t,i))return;kh.set(i),n.uniformMatrix2fv(this.addr,!1,kh),Xt(t,i)}}function jg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(qt(t,i))return;Oh.set(i),n.uniformMatrix3fv(this.addr,!1,Oh),Xt(t,i)}}function Jg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(qt(t,i))return;Nh.set(i),n.uniformMatrix4fv(this.addr,!1,Nh),Xt(t,i)}}function Qg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function e1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2iv(this.addr,e),Xt(t,e)}}function t1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3iv(this.addr,e),Xt(t,e)}}function n1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4iv(this.addr,e),Xt(t,e)}}function i1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function s1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2uiv(this.addr,e),Xt(t,e)}}function r1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3uiv(this.addr,e),Xt(t,e)}}function o1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4uiv(this.addr,e),Xt(t,e)}}function a1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Cf:Rf;t.setTexture2D(e||r,s)}function l1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Lf,s)}function c1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||If,s)}function u1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Pf,s)}function h1(n){switch(n){case 5126:return Xg;case 35664:return Yg;case 35665:return Zg;case 35666:return $g;case 35674:return Kg;case 35675:return jg;case 35676:return Jg;case 5124:case 35670:return Qg;case 35667:case 35671:return e1;case 35668:case 35672:return t1;case 35669:case 35673:return n1;case 5125:return i1;case 36294:return s1;case 36295:return r1;case 36296:return o1;case 35678:case 36198:case 36298:case 36306:case 35682:return a1;case 35679:case 36299:case 36307:return l1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return u1}}function f1(n,e){n.uniform1fv(this.addr,e)}function d1(n,e){let t=xr(e,this.size,2);n.uniform2fv(this.addr,t)}function p1(n,e){let t=xr(e,this.size,3);n.uniform3fv(this.addr,t)}function m1(n,e){let t=xr(e,this.size,4);n.uniform4fv(this.addr,t)}function v1(n,e){let t=xr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function g1(n,e){let t=xr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function x1(n,e){let t=xr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function y1(n,e){n.uniform1iv(this.addr,e)}function _1(n,e){n.uniform2iv(this.addr,e)}function M1(n,e){n.uniform3iv(this.addr,e)}function w1(n,e){n.uniform4iv(this.addr,e)}function b1(n,e){n.uniform1uiv(this.addr,e)}function E1(n,e){n.uniform2uiv(this.addr,e)}function S1(n,e){n.uniform3uiv(this.addr,e)}function T1(n,e){n.uniform4uiv(this.addr,e)}function A1(n,e,t){let i=this.cache,s=e.length,r=Ra(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Xt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Rf,r[a])}function R1(n,e,t){let i=this.cache,s=e.length,r=Ra(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Xt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Lf,r[a])}function C1(n,e,t){let i=this.cache,s=e.length,r=Ra(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Xt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||If,r[a])}function P1(n,e,t){let i=this.cache,s=e.length,r=Ra(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Xt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Pf,r[a])}function L1(n){switch(n){case 5126:return f1;case 35664:return d1;case 35665:return p1;case 35666:return m1;case 35674:return v1;case 35675:return g1;case 35676:return x1;case 5124:case 35670:return y1;case 35667:case 35671:return _1;case 35668:case 35672:return M1;case 35669:case 35673:return w1;case 5125:return b1;case 36294:return E1;case 36295:return S1;case 36296:return T1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return R1;case 35680:case 36300:case 36308:case 36293:return C1;case 36289:case 36303:case 36311:case 36292:return P1}}var Zl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=h1(t.type)}},$l=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=L1(t.type)}},Kl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Fl=/(\w+)(\])?(\[|\.)?/g;function Bh(n,e){n.seq.push(e),n.map[e.id]=e}function I1(n,e,t){let i=n.name,s=i.length;for(Fl.lastIndex=0;;){let r=Fl.exec(i),a=Fl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Bh(t,c===void 0?new Zl(o,n,e):new $l(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new Kl(o),Bh(t,h)),t=h}}}var or=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);I1(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Hh(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var D1=37297,U1=0;function F1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function z1(n){let e=Mt.getPrimaries(Mt.workingColorSpace),t=Mt.getPrimaries(n),i;switch(e===t?i="":e===ta&&t===ea?i="LinearDisplayP3ToLinearSRGB":e===ea&&t===ta&&(i="LinearSRGBToLinearDisplayP3"),n){case Xn:case Aa:return[i,"LinearTransferOETF"];case Ht:case Ic:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Vh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+F1(n.getShaderSource(e),a)}else return s}function N1(n,e){let t=z1(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function O1(n,e){let t;switch(e){case Gp:t="Linear";break;case Wp:t="Reinhard";break;case qp:t="OptimizedCineon";break;case Xp:t="ACESFilmic";break;case Zp:t="AgX";break;case Yp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function k1(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.alphaToCoverage||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(tr).join(`
`)}function B1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tr).join(`
`)}function H1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function V1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function tr(n){return n!==""}function Gh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var G1=/^[ \t]*#include +<([\w\d./]+)>/gm;function jl(n){return n.replace(G1,q1)}var W1=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function q1(n,e){let t=ot[e];if(t===void 0){let i=W1.get(e);if(i!==void 0)t=ot[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return jl(t)}var X1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qh(n){return n.replace(X1,Y1)}function Y1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Z1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===hf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===wp?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Mi&&(e="SHADOWMAP_TYPE_VSM"),e}function $1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ar:case lr:e="ENVMAP_TYPE_CUBE";break;case Ta:e="ENVMAP_TYPE_CUBE_UV";break}return e}function K1(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===lr&&(e="ENVMAP_MODE_REFRACTION"),e}function j1(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ff:e="ENVMAP_BLENDING_MULTIPLY";break;case Hp:e="ENVMAP_BLENDING_MIX";break;case Vp:e="ENVMAP_BLENDING_ADD";break}return e}function J1(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Q1(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Z1(t),c=$1(t),u=K1(t),h=j1(t),d=J1(t),p=t.isWebGL2?"":k1(t),g=B1(t),_=H1(r),m=s.createProgram(),f,x,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(tr).join(`
`),f.length>0&&(f+=`
`),x=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(tr).join(`
`),x.length>0&&(x+=`
`)):(f=[Xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tr).join(`
`),x=[p,Xh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?ot.tonemapping_pars_fragment:"",t.toneMapping!==si?O1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,N1("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(tr).join(`
`)),a=jl(a),a=Gh(a,t),a=Wh(a,t),o=jl(o),o=Gh(o,t),o=Wh(o,t),a=qh(a),o=qh(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,f=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,x=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=v+f+a,S=v+x+o,E=Hh(s,s.VERTEX_SHADER,y),T=Hh(s,s.FRAGMENT_SHADER,S);s.attachShader(m,E),s.attachShader(m,T),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function L(k){if(n.debug.checkShaderErrors){let X=s.getProgramInfoLog(m).trim(),F=s.getShaderInfoLog(E).trim(),O=s.getShaderInfoLog(T).trim(),V=!0,K=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,E,T);else{let J=Vh(s,E,"vertex"),se=Vh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+X+`
`+J+`
`+se)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(F===""||O==="")&&(K=!1);K&&(k.diagnostics={runnable:V,programLog:X,vertexShader:{log:F,prefix:f},fragmentShader:{log:O,prefix:x}})}s.deleteShader(E),s.deleteShader(T),Z=new or(s,m),M=V1(s,m)}let Z;this.getUniforms=function(){return Z===void 0&&L(this),Z};let M;this.getAttributes=function(){return M===void 0&&L(this),M};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,D1)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=U1++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=T,this}var ex=0,Jl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ql(e),t.set(e,i)),i}},Ql=class{constructor(e){this.id=ex++,this.code=e,this.usedTimes=0}};function tx(n,e,t,i,s,r,a){let o=new qr,l=new Jl,c=new Set,u=[],h=s.isWebGL2,d=s.logarithmicDepthBuffer,p=s.vertexTextures,g=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return c.add(M),M===0?"uv":`uv${M}`}function f(M,R,k,X,F){let O=X.fog,V=F.geometry,K=M.isMeshStandardMaterial?X.environment:null,J=(M.isMeshStandardMaterial?t:e).get(M.envMap||K),se=J&&J.mapping===Ta?J.image.height:null,he=_[M.type];M.precision!==null&&(g=s.getMaxPrecision(M.precision),g!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",g,"instead."));let Y=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,te=Y!==void 0?Y.length:0,ie=0;V.morphAttributes.position!==void 0&&(ie=1),V.morphAttributes.normal!==void 0&&(ie=2),V.morphAttributes.color!==void 0&&(ie=3);let D,C,z,N;if(he){let xt=ii[he];D=xt.vertexShader,C=xt.fragmentShader}else D=M.vertexShader,C=M.fragmentShader,l.update(M),z=l.getVertexShaderID(M),N=l.getFragmentShaderID(M);let G=n.getRenderTarget(),q=F.isInstancedMesh===!0,oe=F.isBatchedMesh===!0,re=!!M.map,A=!!M.matcap,j=!!J,W=!!M.aoMap,ne=!!M.lightMap,P=!!M.bumpMap,$=!!M.normalMap,ee=!!M.displacementMap,b=!!M.emissiveMap,w=!!M.metalnessMap,H=!!M.roughnessMap,ue=M.anisotropy>0,pe=M.clearcoat>0,ae=M.iridescence>0,be=M.sheen>0,we=M.transmission>0,Pe=ue&&!!M.anisotropyMap,Ue=pe&&!!M.clearcoatMap,Ae=pe&&!!M.clearcoatNormalMap,Q=pe&&!!M.clearcoatRoughnessMap,_e=ae&&!!M.iridescenceMap,Le=ae&&!!M.iridescenceThicknessMap,ce=be&&!!M.sheenColorMap,xe=be&&!!M.sheenRoughnessMap,Me=!!M.specularMap,Ne=!!M.specularColorMap,Ie=!!M.specularIntensityMap,ze=we&&!!M.transmissionMap,ke=we&&!!M.thicknessMap,qe=!!M.gradientMap,B=!!M.alphaMap,Se=M.alphaTest>0,Te=!!M.alphaHash,Be=!!M.extensions,Fe=si;M.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Fe=n.toneMapping);let lt={isWebGL2:h,shaderID:he,shaderType:M.type,shaderName:M.name,vertexShader:D,fragmentShader:C,defines:M.defines,customVertexShaderID:z,customFragmentShaderID:N,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:g,batching:oe,instancing:q,instancingColor:q&&F.instanceColor!==null,supportsVertexTextures:p,outputColorSpace:G===null?n.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Xn,alphaToCoverage:!!M.alphaToCoverage,map:re,matcap:A,envMap:j,envMapMode:j&&J.mapping,envMapCubeUVHeight:se,aoMap:W,lightMap:ne,bumpMap:P,normalMap:$,displacementMap:p&&ee,emissiveMap:b,normalMapObjectSpace:$&&M.normalMapType===om,normalMapTangentSpace:$&&M.normalMapType===rm,metalnessMap:w,roughnessMap:H,anisotropy:ue,anisotropyMap:Pe,clearcoat:pe,clearcoatMap:Ue,clearcoatNormalMap:Ae,clearcoatRoughnessMap:Q,iridescence:ae,iridescenceMap:_e,iridescenceThicknessMap:Le,sheen:be,sheenColorMap:ce,sheenRoughnessMap:xe,specularMap:Me,specularColorMap:Ne,specularIntensityMap:Ie,transmission:we,transmissionMap:ze,thicknessMap:ke,gradientMap:qe,opaque:M.transparent===!1&&M.blending===ir&&M.alphaToCoverage===!1,alphaMap:B,alphaTest:Se,alphaHash:Te,combine:M.combine,mapUv:re&&m(M.map.channel),aoMapUv:W&&m(M.aoMap.channel),lightMapUv:ne&&m(M.lightMap.channel),bumpMapUv:P&&m(M.bumpMap.channel),normalMapUv:$&&m(M.normalMap.channel),displacementMapUv:ee&&m(M.displacementMap.channel),emissiveMapUv:b&&m(M.emissiveMap.channel),metalnessMapUv:w&&m(M.metalnessMap.channel),roughnessMapUv:H&&m(M.roughnessMap.channel),anisotropyMapUv:Pe&&m(M.anisotropyMap.channel),clearcoatMapUv:Ue&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:xe&&m(M.sheenRoughnessMap.channel),specularMapUv:Me&&m(M.specularMap.channel),specularColorMapUv:Ne&&m(M.specularColorMap.channel),specularIntensityMapUv:Ie&&m(M.specularIntensityMap.channel),transmissionMapUv:ze&&m(M.transmissionMap.channel),thicknessMapUv:ke&&m(M.thicknessMap.channel),alphaMapUv:B&&m(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&($||ue),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!V.attributes.uv&&(re||B),fog:!!O,useFog:M.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:F.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:ie,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:Fe,useLegacyLights:n._useLegacyLights,decodeVideoTexture:re&&M.map.isVideoTexture===!0&&Mt.getTransfer(M.map.colorSpace)===Et,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ht,flipSided:M.side===ln,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:Be&&M.extensions.derivatives===!0,extensionFragDepth:Be&&M.extensions.fragDepth===!0,extensionDrawBuffers:Be&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:Be&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Be&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:Be&&M.extensions.multiDraw===!0&&i.has("WEBGL_multi_draw"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt}function x(M){let R=[];if(M.shaderID?R.push(M.shaderID):(R.push(M.customVertexShaderID),R.push(M.customFragmentShaderID)),M.defines!==void 0)for(let k in M.defines)R.push(k),R.push(M.defines[k]);return M.isRawShaderMaterial===!1&&(v(R,M),y(R,M),R.push(n.outputColorSpace)),R.push(M.customProgramCacheKey),R.join()}function v(M,R){M.push(R.precision),M.push(R.outputColorSpace),M.push(R.envMapMode),M.push(R.envMapCubeUVHeight),M.push(R.mapUv),M.push(R.alphaMapUv),M.push(R.lightMapUv),M.push(R.aoMapUv),M.push(R.bumpMapUv),M.push(R.normalMapUv),M.push(R.displacementMapUv),M.push(R.emissiveMapUv),M.push(R.metalnessMapUv),M.push(R.roughnessMapUv),M.push(R.anisotropyMapUv),M.push(R.clearcoatMapUv),M.push(R.clearcoatNormalMapUv),M.push(R.clearcoatRoughnessMapUv),M.push(R.iridescenceMapUv),M.push(R.iridescenceThicknessMapUv),M.push(R.sheenColorMapUv),M.push(R.sheenRoughnessMapUv),M.push(R.specularMapUv),M.push(R.specularColorMapUv),M.push(R.specularIntensityMapUv),M.push(R.transmissionMapUv),M.push(R.thicknessMapUv),M.push(R.combine),M.push(R.fogExp2),M.push(R.sizeAttenuation),M.push(R.morphTargetsCount),M.push(R.morphAttributeCount),M.push(R.numDirLights),M.push(R.numPointLights),M.push(R.numSpotLights),M.push(R.numSpotLightMaps),M.push(R.numHemiLights),M.push(R.numRectAreaLights),M.push(R.numDirLightShadows),M.push(R.numPointLightShadows),M.push(R.numSpotLightShadows),M.push(R.numSpotLightShadowsWithMaps),M.push(R.numLightProbes),M.push(R.shadowMapType),M.push(R.toneMapping),M.push(R.numClippingPlanes),M.push(R.numClipIntersection),M.push(R.depthPacking)}function y(M,R){o.disableAll(),R.isWebGL2&&o.enable(0),R.supportsVertexTextures&&o.enable(1),R.instancing&&o.enable(2),R.instancingColor&&o.enable(3),R.matcap&&o.enable(4),R.envMap&&o.enable(5),R.normalMapObjectSpace&&o.enable(6),R.normalMapTangentSpace&&o.enable(7),R.clearcoat&&o.enable(8),R.iridescence&&o.enable(9),R.alphaTest&&o.enable(10),R.vertexColors&&o.enable(11),R.vertexAlphas&&o.enable(12),R.vertexUv1s&&o.enable(13),R.vertexUv2s&&o.enable(14),R.vertexUv3s&&o.enable(15),R.vertexTangents&&o.enable(16),R.anisotropy&&o.enable(17),R.alphaHash&&o.enable(18),R.batching&&o.enable(19),M.push(o.mask),o.disableAll(),R.fog&&o.enable(0),R.useFog&&o.enable(1),R.flatShading&&o.enable(2),R.logarithmicDepthBuffer&&o.enable(3),R.skinning&&o.enable(4),R.morphTargets&&o.enable(5),R.morphNormals&&o.enable(6),R.morphColors&&o.enable(7),R.premultipliedAlpha&&o.enable(8),R.shadowMapEnabled&&o.enable(9),R.useLegacyLights&&o.enable(10),R.doubleSided&&o.enable(11),R.flipSided&&o.enable(12),R.useDepthPacking&&o.enable(13),R.dithering&&o.enable(14),R.transmission&&o.enable(15),R.sheen&&o.enable(16),R.opaque&&o.enable(17),R.pointsUvs&&o.enable(18),R.decodeVideoTexture&&o.enable(19),R.alphaToCoverage&&o.enable(20),M.push(o.mask)}function S(M){let R=_[M.type],k;if(R){let X=ii[R];k=Wm.clone(X.uniforms)}else k=M.uniforms;return k}function E(M,R){let k;for(let X=0,F=u.length;X<F;X++){let O=u[X];if(O.cacheKey===R){k=O,++k.usedTimes;break}}return k===void 0&&(k=new Q1(n,R,M,r),u.push(k)),k}function T(M){if(--M.usedTimes===0){let R=u.indexOf(M);u[R]=u[u.length-1],u.pop(),M.destroy()}}function L(M){l.remove(M)}function Z(){l.dispose()}return{getParameters:f,getProgramCacheKey:x,getUniforms:S,acquireProgram:E,releaseProgram:T,releaseShaderCache:L,programs:u,dispose:Z}}function nx(){let n=new WeakMap;function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function t(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function ix(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Yh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Zh(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h,d,p,g,_,m){let f=n[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},n[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=_,f.group=m),e++,f}function o(h,d,p,g,_,m){let f=a(h,d,p,g,_,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(h,d,p,g,_,m){let f=a(h,d,p,g,_,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(h,d){t.length>1&&t.sort(h||ix),i.length>1&&i.sort(d||Yh),s.length>1&&s.sort(d||Yh)}function u(){for(let h=e,d=n.length;h<d;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function sx(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Zh,n.set(i,[a])):s>=r.length?(a=new Zh,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function rx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new He};break;case"SpotLight":t={position:new I,direction:new I,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function ox(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var ax=0;function lx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function cx(n,e){let t=new rx,i=ox(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new I);let r=new I,a=new ft,o=new ft;function l(u,h){let d=0,p=0,g=0;for(let k=0;k<9;k++)s.probe[k].set(0,0,0);let _=0,m=0,f=0,x=0,v=0,y=0,S=0,E=0,T=0,L=0,Z=0;u.sort(lx);let M=h===!0?Math.PI:1;for(let k=0,X=u.length;k<X;k++){let F=u[k],O=F.color,V=F.intensity,K=F.distance,J=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)d+=O.r*V*M,p+=O.g*V*M,g+=O.b*V*M;else if(F.isLightProbe){for(let se=0;se<9;se++)s.probe[se].addScaledVector(F.sh.coefficients[se],V);Z++}else if(F.isDirectionalLight){let se=t.get(F);if(se.color.copy(F.color).multiplyScalar(F.intensity*M),F.castShadow){let he=F.shadow,Y=i.get(F);Y.shadowBias=he.bias,Y.shadowNormalBias=he.normalBias,Y.shadowRadius=he.radius,Y.shadowMapSize=he.mapSize,s.directionalShadow[_]=Y,s.directionalShadowMap[_]=J,s.directionalShadowMatrix[_]=F.shadow.matrix,y++}s.directional[_]=se,_++}else if(F.isSpotLight){let se=t.get(F);se.position.setFromMatrixPosition(F.matrixWorld),se.color.copy(O).multiplyScalar(V*M),se.distance=K,se.coneCos=Math.cos(F.angle),se.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),se.decay=F.decay,s.spot[f]=se;let he=F.shadow;if(F.map&&(s.spotLightMap[T]=F.map,T++,he.updateMatrices(F),F.castShadow&&L++),s.spotLightMatrix[f]=he.matrix,F.castShadow){let Y=i.get(F);Y.shadowBias=he.bias,Y.shadowNormalBias=he.normalBias,Y.shadowRadius=he.radius,Y.shadowMapSize=he.mapSize,s.spotShadow[f]=Y,s.spotShadowMap[f]=J,E++}f++}else if(F.isRectAreaLight){let se=t.get(F);se.color.copy(O).multiplyScalar(V),se.halfWidth.set(F.width*.5,0,0),se.halfHeight.set(0,F.height*.5,0),s.rectArea[x]=se,x++}else if(F.isPointLight){let se=t.get(F);if(se.color.copy(F.color).multiplyScalar(F.intensity*M),se.distance=F.distance,se.decay=F.decay,F.castShadow){let he=F.shadow,Y=i.get(F);Y.shadowBias=he.bias,Y.shadowNormalBias=he.normalBias,Y.shadowRadius=he.radius,Y.shadowMapSize=he.mapSize,Y.shadowCameraNear=he.camera.near,Y.shadowCameraFar=he.camera.far,s.pointShadow[m]=Y,s.pointShadowMap[m]=J,s.pointShadowMatrix[m]=F.shadow.matrix,S++}s.point[m]=se,m++}else if(F.isHemisphereLight){let se=t.get(F);se.skyColor.copy(F.color).multiplyScalar(V*M),se.groundColor.copy(F.groundColor).multiplyScalar(V*M),s.hemi[v]=se,v++}}x>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=De.LTC_FLOAT_1,s.rectAreaLTC2=De.LTC_FLOAT_2):(s.rectAreaLTC1=De.LTC_HALF_1,s.rectAreaLTC2=De.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=De.LTC_FLOAT_1,s.rectAreaLTC2=De.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=De.LTC_HALF_1,s.rectAreaLTC2=De.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=p,s.ambient[2]=g;let R=s.hash;(R.directionalLength!==_||R.pointLength!==m||R.spotLength!==f||R.rectAreaLength!==x||R.hemiLength!==v||R.numDirectionalShadows!==y||R.numPointShadows!==S||R.numSpotShadows!==E||R.numSpotMaps!==T||R.numLightProbes!==Z)&&(s.directional.length=_,s.spot.length=f,s.rectArea.length=x,s.point.length=m,s.hemi.length=v,s.directionalShadow.length=y,s.directionalShadowMap.length=y,s.pointShadow.length=S,s.pointShadowMap.length=S,s.spotShadow.length=E,s.spotShadowMap.length=E,s.directionalShadowMatrix.length=y,s.pointShadowMatrix.length=S,s.spotLightMatrix.length=E+T-L,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=L,s.numLightProbes=Z,R.directionalLength=_,R.pointLength=m,R.spotLength=f,R.rectAreaLength=x,R.hemiLength=v,R.numDirectionalShadows=y,R.numPointShadows=S,R.numSpotShadows=E,R.numSpotMaps=T,R.numLightProbes=Z,s.version=ax++)}function c(u,h){let d=0,p=0,g=0,_=0,m=0,f=h.matrixWorldInverse;for(let x=0,v=u.length;x<v;x++){let y=u[x];if(y.isDirectionalLight){let S=s.directional[d];S.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(f),d++}else if(y.isSpotLight){let S=s.spot[g];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(f),S.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(f),g++}else if(y.isRectAreaLight){let S=s.rectArea[_];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(f),o.identity(),a.copy(y.matrixWorld),a.premultiply(f),o.extractRotation(a),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let S=s.point[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(f),p++}else if(y.isHemisphereLight){let S=s.hemi[m];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(f),m++}}}return{setup:l,setupView:c,state:s}}function $h(n,e){let t=new cx(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function a(h){i.push(h)}function o(h){s.push(h)}function l(h){t.setup(i,h)}function c(h){t.setupView(i,h)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ux(n,e){let t=new WeakMap;function i(r,a=0){let o=t.get(r),l;return o===void 0?(l=new $h(n,e),t.set(r,[l])):a>=o.length?(l=new $h(n,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:i,dispose:s}}var ec=class extends Qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=im,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tc=class extends Qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},hx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fx=`uniform sampler2D shadow_pass;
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
}`;function dx(n,e,t){let i=new ha,s=new ye,r=new ye,a=new Qe,o=new ec({depthPacking:sm}),l=new tc,c={},u=t.maxTextureSize,h={[ji]:ln,[ln]:ji,[ht]:ht},d=new nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:hx,fragmentShader:fx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new tt;g.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ge(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hf;let f=this.type;this.render=function(E,T,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let Z=n.getRenderTarget(),M=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Zi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let X=f!==Mi&&this.type===Mi,F=f===Mi&&this.type!==Mi;for(let O=0,V=E.length;O<V;O++){let K=E[O],J=K.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let se=J.getFrameExtents();if(s.multiply(se),r.copy(J.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/se.x),s.x=r.x*se.x,J.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/se.y),s.y=r.y*se.y,J.mapSize.y=r.y)),J.map===null||X===!0||F===!0){let Y=this.type!==Mi?{minFilter:Bt,magFilter:Bt}:{};J.map!==null&&J.map.dispose(),J.map=new Nt(s.x,s.y,Y),J.map.texture.name=K.name+".shadowMap",J.camera.updateProjectionMatrix()}n.setRenderTarget(J.map),n.clear();let he=J.getViewportCount();for(let Y=0;Y<he;Y++){let te=J.getViewport(Y);a.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),k.viewport(a),J.updateMatrices(K,Y),i=J.getFrustum(),y(T,L,J.camera,K,this.type)}J.isPointLightShadow!==!0&&this.type===Mi&&x(J,L),J.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(Z,M,R)};function x(E,T){let L=e.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Nt(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(T,null,L,d,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(T,null,L,p,_,null)}function v(E,T,L,Z){let M=null,R=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)M=R;else if(M=L.isPointLight===!0?l:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let k=M.uuid,X=T.uuid,F=c[k];F===void 0&&(F={},c[k]=F);let O=F[X];O===void 0&&(O=M.clone(),F[X]=O,T.addEventListener("dispose",S)),M=O}if(M.visible=T.visible,M.wireframe=T.wireframe,Z===Mi?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:h[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let k=n.properties.get(M);k.light=L}return M}function y(E,T,L,Z,M){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Mi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);let X=e.update(E),F=E.material;if(Array.isArray(F)){let O=X.groups;for(let V=0,K=O.length;V<K;V++){let J=O[V],se=F[J.materialIndex];if(se&&se.visible){let he=v(E,se,Z,M);E.onBeforeShadow(n,E,T,L,X,he,J),n.renderBufferDirect(L,null,X,he,E,J),E.onAfterShadow(n,E,T,L,X,he,J)}}}else if(F.visible){let O=v(E,F,Z,M);E.onBeforeShadow(n,E,T,L,X,O,null),n.renderBufferDirect(L,null,X,O,E,null),E.onAfterShadow(n,E,T,L,X,O,null)}}let k=E.children;for(let X=0,F=k.length;X<F;X++)y(k[X],T,L,Z,M)}function S(E){E.target.removeEventListener("dispose",S);for(let L in c){let Z=c[L],M=E.target.uuid;M in Z&&(Z[M].dispose(),delete Z[M])}}}function px(n,e,t){let i=t.isWebGL2;function s(){let B=!1,Se=new Qe,Te=null,Be=new Qe(0,0,0,0);return{setMask:function(Fe){Te!==Fe&&!B&&(n.colorMask(Fe,Fe,Fe,Fe),Te=Fe)},setLocked:function(Fe){B=Fe},setClear:function(Fe,lt,xt,Ut,In){In===!0&&(Fe*=Ut,lt*=Ut,xt*=Ut),Se.set(Fe,lt,xt,Ut),Be.equals(Se)===!1&&(n.clearColor(Fe,lt,xt,Ut),Be.copy(Se))},reset:function(){B=!1,Te=null,Be.set(-1,0,0,0)}}}function r(){let B=!1,Se=null,Te=null,Be=null;return{setTest:function(Fe){Fe?q(n.DEPTH_TEST):oe(n.DEPTH_TEST)},setMask:function(Fe){Se!==Fe&&!B&&(n.depthMask(Fe),Se=Fe)},setFunc:function(Fe){if(Te!==Fe){switch(Fe){case Up:n.depthFunc(n.NEVER);break;case Fp:n.depthFunc(n.ALWAYS);break;case zp:n.depthFunc(n.LESS);break;case Ko:n.depthFunc(n.LEQUAL);break;case Np:n.depthFunc(n.EQUAL);break;case Op:n.depthFunc(n.GEQUAL);break;case kp:n.depthFunc(n.GREATER);break;case Bp:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Te=Fe}},setLocked:function(Fe){B=Fe},setClear:function(Fe){Be!==Fe&&(n.clearDepth(Fe),Be=Fe)},reset:function(){B=!1,Se=null,Te=null,Be=null}}}function a(){let B=!1,Se=null,Te=null,Be=null,Fe=null,lt=null,xt=null,Ut=null,In=null;return{setTest:function(bt){B||(bt?q(n.STENCIL_TEST):oe(n.STENCIL_TEST))},setMask:function(bt){Se!==bt&&!B&&(n.stencilMask(bt),Se=bt)},setFunc:function(bt,cn,ni){(Te!==bt||Be!==cn||Fe!==ni)&&(n.stencilFunc(bt,cn,ni),Te=bt,Be=cn,Fe=ni)},setOp:function(bt,cn,ni){(lt!==bt||xt!==cn||Ut!==ni)&&(n.stencilOp(bt,cn,ni),lt=bt,xt=cn,Ut=ni)},setLocked:function(bt){B=bt},setClear:function(bt){In!==bt&&(n.clearStencil(bt),In=bt)},reset:function(){B=!1,Se=null,Te=null,Be=null,Fe=null,lt=null,xt=null,Ut=null,In=null}}}let o=new s,l=new r,c=new a,u=new WeakMap,h=new WeakMap,d={},p={},g=new WeakMap,_=[],m=null,f=!1,x=null,v=null,y=null,S=null,E=null,T=null,L=null,Z=new He(0,0,0),M=0,R=!1,k=null,X=null,F=null,O=null,V=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,se=0,he=n.getParameter(n.VERSION);he.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(he)[1]),J=se>=1):he.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(he)[1]),J=se>=2);let Y=null,te={},ie=n.getParameter(n.SCISSOR_BOX),D=n.getParameter(n.VIEWPORT),C=new Qe().fromArray(ie),z=new Qe().fromArray(D);function N(B,Se,Te,Be){let Fe=new Uint8Array(4),lt=n.createTexture();n.bindTexture(B,lt),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let xt=0;xt<Te;xt++)i&&(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)?n.texImage3D(Se,0,n.RGBA,1,1,Be,0,n.RGBA,n.UNSIGNED_BYTE,Fe):n.texImage2D(Se+xt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Fe);return lt}let G={};G[n.TEXTURE_2D]=N(n.TEXTURE_2D,n.TEXTURE_2D,1),G[n.TEXTURE_CUBE_MAP]=N(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(G[n.TEXTURE_2D_ARRAY]=N(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),G[n.TEXTURE_3D]=N(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),q(n.DEPTH_TEST),l.setFunc(Ko),ee(!1),b(Ru),q(n.CULL_FACE),P(Zi);function q(B){d[B]!==!0&&(n.enable(B),d[B]=!0)}function oe(B){d[B]!==!1&&(n.disable(B),d[B]=!1)}function re(B,Se){return p[B]!==Se?(n.bindFramebuffer(B,Se),p[B]=Se,i&&(B===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=Se),B===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=Se)),!0):!1}function A(B,Se){let Te=_,Be=!1;if(B)if(Te=g.get(Se),Te===void 0&&(Te=[],g.set(Se,Te)),B.isWebGLMultipleRenderTargets){let Fe=B.texture;if(Te.length!==Fe.length||Te[0]!==n.COLOR_ATTACHMENT0){for(let lt=0,xt=Fe.length;lt<xt;lt++)Te[lt]=n.COLOR_ATTACHMENT0+lt;Te.length=Fe.length,Be=!0}}else Te[0]!==n.COLOR_ATTACHMENT0&&(Te[0]=n.COLOR_ATTACHMENT0,Be=!0);else Te[0]!==n.BACK&&(Te[0]=n.BACK,Be=!0);Be&&(t.isWebGL2?n.drawBuffers(Te):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Te))}function j(B){return m!==B?(n.useProgram(B),m=B,!0):!1}let W={[bi]:n.FUNC_ADD,[bp]:n.FUNC_SUBTRACT,[Ep]:n.FUNC_REVERSE_SUBTRACT};if(i)W[Lu]=n.MIN,W[$o]=n.MAX;else{let B=e.get("EXT_blend_minmax");B!==null&&(W[Lu]=B.MIN_EXT,W[$o]=B.MAX_EXT)}let ne={[bs]:n.ZERO,[Rt]:n.ONE,[Sp]:n.SRC_COLOR,[xs]:n.SRC_ALPHA,[Lp]:n.SRC_ALPHA_SATURATE,[Cp]:n.DST_COLOR,[Ap]:n.DST_ALPHA,[Tp]:n.ONE_MINUS_SRC_COLOR,[Ai]:n.ONE_MINUS_SRC_ALPHA,[Pp]:n.ONE_MINUS_DST_COLOR,[Rp]:n.ONE_MINUS_DST_ALPHA,[Ip]:n.CONSTANT_COLOR,[Dp]:n.ONE_MINUS_CONSTANT_COLOR,[Cc]:n.CONSTANT_ALPHA,[Pc]:n.ONE_MINUS_CONSTANT_ALPHA};function P(B,Se,Te,Be,Fe,lt,xt,Ut,In,bt){if(B===Zi){f===!0&&(oe(n.BLEND),f=!1);return}if(f===!1&&(q(n.BLEND),f=!0),B!==tn){if(B!==x||bt!==R){if((v!==bi||E!==bi)&&(n.blendEquation(n.FUNC_ADD),v=bi,E=bi),bt)switch(B){case ir:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fn:n.blendFunc(n.ONE,n.ONE);break;case Cu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Pu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case ir:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Cu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Pu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}y=null,S=null,T=null,L=null,Z.set(0,0,0),M=0,x=B,R=bt}return}Fe=Fe||Se,lt=lt||Te,xt=xt||Be,(Se!==v||Fe!==E)&&(n.blendEquationSeparate(W[Se],W[Fe]),v=Se,E=Fe),(Te!==y||Be!==S||lt!==T||xt!==L)&&(n.blendFuncSeparate(ne[Te],ne[Be],ne[lt],ne[xt]),y=Te,S=Be,T=lt,L=xt),(Ut.equals(Z)===!1||In!==M)&&(n.blendColor(Ut.r,Ut.g,Ut.b,In),Z.copy(Ut),M=In),x=B,R=!1}function $(B,Se){B.side===ht?oe(n.CULL_FACE):q(n.CULL_FACE);let Te=B.side===ln;Se&&(Te=!Te),ee(Te),B.blending===ir&&B.transparent===!1?P(Zi):P(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),l.setFunc(B.depthFunc),l.setTest(B.depthTest),l.setMask(B.depthWrite),o.setMask(B.colorWrite);let Be=B.stencilWrite;c.setTest(Be),Be&&(c.setMask(B.stencilWriteMask),c.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),c.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),H(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?q(n.SAMPLE_ALPHA_TO_COVERAGE):oe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ee(B){k!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),k=B)}function b(B){B!==_p?(q(n.CULL_FACE),B!==X&&(B===Ru?n.cullFace(n.BACK):B===Mp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):oe(n.CULL_FACE),X=B}function w(B){B!==F&&(J&&n.lineWidth(B),F=B)}function H(B,Se,Te){B?(q(n.POLYGON_OFFSET_FILL),(O!==Se||V!==Te)&&(n.polygonOffset(Se,Te),O=Se,V=Te)):oe(n.POLYGON_OFFSET_FILL)}function ue(B){B?q(n.SCISSOR_TEST):oe(n.SCISSOR_TEST)}function pe(B){B===void 0&&(B=n.TEXTURE0+K-1),Y!==B&&(n.activeTexture(B),Y=B)}function ae(B,Se,Te){Te===void 0&&(Y===null?Te=n.TEXTURE0+K-1:Te=Y);let Be=te[Te];Be===void 0&&(Be={type:void 0,texture:void 0},te[Te]=Be),(Be.type!==B||Be.texture!==Se)&&(Y!==Te&&(n.activeTexture(Te),Y=Te),n.bindTexture(B,Se||G[B]),Be.type=B,Be.texture=Se)}function be(){let B=te[Y];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function we(){try{n.compressedTexImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Pe(){try{n.compressedTexImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ue(){try{n.texSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ae(){try{n.texSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Q(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function _e(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Le(){try{n.texStorage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ce(){try{n.texStorage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function xe(){try{n.texImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Me(){try{n.texImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ne(B){C.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),C.copy(B))}function Ie(B){z.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),z.copy(B))}function ze(B,Se){let Te=h.get(Se);Te===void 0&&(Te=new WeakMap,h.set(Se,Te));let Be=Te.get(B);Be===void 0&&(Be=n.getUniformBlockIndex(Se,B.name),Te.set(B,Be))}function ke(B,Se){let Be=h.get(Se).get(B);u.get(Se)!==Be&&(n.uniformBlockBinding(Se,Be,B.__bindingPointIndex),u.set(Se,Be))}function qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},Y=null,te={},p={},g=new WeakMap,_=[],m=null,f=!1,x=null,v=null,y=null,S=null,E=null,T=null,L=null,Z=new He(0,0,0),M=0,R=!1,k=null,X=null,F=null,O=null,V=null,C.set(0,0,n.canvas.width,n.canvas.height),z.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:q,disable:oe,bindFramebuffer:re,drawBuffers:A,useProgram:j,setBlending:P,setMaterial:$,setFlipSided:ee,setCullFace:b,setLineWidth:w,setPolygonOffset:H,setScissorTest:ue,activeTexture:pe,bindTexture:ae,unbindTexture:be,compressedTexImage2D:we,compressedTexImage3D:Pe,texImage2D:xe,texImage3D:Me,updateUBOMapping:ze,uniformBlockBinding:ke,texStorage2D:Le,texStorage3D:ce,texSubImage2D:Ue,texSubImage3D:Ae,compressedTexSubImage2D:Q,compressedTexSubImage3D:_e,scissor:Ne,viewport:Ie,reset:qe}}function mx(n,e,t,i,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,w){return p?new OffscreenCanvas(b,w):sa("canvas")}function _(b,w,H,ue){let pe=1;if((b.width>ue||b.height>ue)&&(pe=ue/Math.max(b.width,b.height)),pe<1||w===!0)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap){let ae=w?ia:Math.floor,be=ae(pe*b.width),we=ae(pe*b.height);h===void 0&&(h=g(be,we));let Pe=H?g(be,we):h;return Pe.width=be,Pe.height=we,Pe.getContext("2d").drawImage(b,0,0,be,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+be+"x"+we+")."),Pe}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),b;return b}function m(b){return Gl(b.width)&&Gl(b.height)}function f(b){return o?!1:b.wrapS!==Wn||b.wrapT!==Wn||b.minFilter!==Bt&&b.minFilter!==At}function x(b,w){return b.generateMipmaps&&w&&b.minFilter!==Bt&&b.minFilter!==At}function v(b){n.generateMipmap(b)}function y(b,w,H,ue,pe=!1){if(o===!1)return w;if(b!==null){if(n[b]!==void 0)return n[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ae=w;if(w===n.RED&&(H===n.FLOAT&&(ae=n.R32F),H===n.HALF_FLOAT&&(ae=n.R16F),H===n.UNSIGNED_BYTE&&(ae=n.R8)),w===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(ae=n.R8UI),H===n.UNSIGNED_SHORT&&(ae=n.R16UI),H===n.UNSIGNED_INT&&(ae=n.R32UI),H===n.BYTE&&(ae=n.R8I),H===n.SHORT&&(ae=n.R16I),H===n.INT&&(ae=n.R32I)),w===n.RG&&(H===n.FLOAT&&(ae=n.RG32F),H===n.HALF_FLOAT&&(ae=n.RG16F),H===n.UNSIGNED_BYTE&&(ae=n.RG8)),w===n.RGBA){let be=pe?Qo:Mt.getTransfer(ue);H===n.FLOAT&&(ae=n.RGBA32F),H===n.HALF_FLOAT&&(ae=n.RGBA16F),H===n.UNSIGNED_BYTE&&(ae=be===Et?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(ae=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(ae=n.RGB5_A1)}return(ae===n.R16F||ae===n.R32F||ae===n.RG16F||ae===n.RG32F||ae===n.RGBA16F||ae===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function S(b,w,H){return x(b,H)===!0||b.isFramebufferTexture&&b.minFilter!==Bt&&b.minFilter!==At?Math.log2(Math.max(w.width,w.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?w.mipmaps.length:1}function E(b){return b===Bt||b===Iu||b===Pr?n.NEAREST:n.LINEAR}function T(b){let w=b.target;w.removeEventListener("dispose",T),Z(w),w.isVideoTexture&&u.delete(w)}function L(b){let w=b.target;w.removeEventListener("dispose",L),R(w)}function Z(b){let w=i.get(b);if(w.__webglInit===void 0)return;let H=b.source,ue=d.get(H);if(ue){let pe=ue[w.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&M(b),Object.keys(ue).length===0&&d.delete(H)}i.remove(b)}function M(b){let w=i.get(b);n.deleteTexture(w.__webglTexture);let H=b.source,ue=d.get(H);delete ue[w.__cacheKey],a.memory.textures--}function R(b){let w=b.texture,H=i.get(b),ue=i.get(w);if(ue.__webglTexture!==void 0&&(n.deleteTexture(ue.__webglTexture),a.memory.textures--),b.depthTexture&&b.depthTexture.dispose(),b.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(H.__webglFramebuffer[pe]))for(let ae=0;ae<H.__webglFramebuffer[pe].length;ae++)n.deleteFramebuffer(H.__webglFramebuffer[pe][ae]);else n.deleteFramebuffer(H.__webglFramebuffer[pe]);H.__webglDepthbuffer&&n.deleteRenderbuffer(H.__webglDepthbuffer[pe])}else{if(Array.isArray(H.__webglFramebuffer))for(let pe=0;pe<H.__webglFramebuffer.length;pe++)n.deleteFramebuffer(H.__webglFramebuffer[pe]);else n.deleteFramebuffer(H.__webglFramebuffer);if(H.__webglDepthbuffer&&n.deleteRenderbuffer(H.__webglDepthbuffer),H.__webglMultisampledFramebuffer&&n.deleteFramebuffer(H.__webglMultisampledFramebuffer),H.__webglColorRenderbuffer)for(let pe=0;pe<H.__webglColorRenderbuffer.length;pe++)H.__webglColorRenderbuffer[pe]&&n.deleteRenderbuffer(H.__webglColorRenderbuffer[pe]);H.__webglDepthRenderbuffer&&n.deleteRenderbuffer(H.__webglDepthRenderbuffer)}if(b.isWebGLMultipleRenderTargets)for(let pe=0,ae=w.length;pe<ae;pe++){let be=i.get(w[pe]);be.__webglTexture&&(n.deleteTexture(be.__webglTexture),a.memory.textures--),i.remove(w[pe])}i.remove(w),i.remove(b)}let k=0;function X(){k=0}function F(){let b=k;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),k+=1,b}function O(b){let w=[];return w.push(b.wrapS),w.push(b.wrapT),w.push(b.wrapR||0),w.push(b.magFilter),w.push(b.minFilter),w.push(b.anisotropy),w.push(b.internalFormat),w.push(b.format),w.push(b.type),w.push(b.generateMipmaps),w.push(b.premultiplyAlpha),w.push(b.flipY),w.push(b.unpackAlignment),w.push(b.colorSpace),w.join()}function V(b,w){let H=i.get(b);if(b.isVideoTexture&&$(b),b.isRenderTargetTexture===!1&&b.version>0&&H.__version!==b.version){let ue=b.image;if(ue===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{C(H,b,w);return}}t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+w)}function K(b,w){let H=i.get(b);if(b.version>0&&H.__version!==b.version){C(H,b,w);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+w)}function J(b,w){let H=i.get(b);if(b.version>0&&H.__version!==b.version){C(H,b,w);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+w)}function se(b,w){let H=i.get(b);if(b.version>0&&H.__version!==b.version){z(H,b,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+w)}let he={[Vr]:n.REPEAT,[Wn]:n.CLAMP_TO_EDGE,[Gr]:n.MIRRORED_REPEAT},Y={[Bt]:n.NEAREST,[Iu]:n.NEAREST_MIPMAP_NEAREST,[Pr]:n.NEAREST_MIPMAP_LINEAR,[At]:n.LINEAR,[al]:n.LINEAR_MIPMAP_NEAREST,[Si]:n.LINEAR_MIPMAP_LINEAR},te={[am]:n.NEVER,[dm]:n.ALWAYS,[lm]:n.LESS,[wf]:n.LEQUAL,[cm]:n.EQUAL,[fm]:n.GEQUAL,[um]:n.GREATER,[hm]:n.NOTEQUAL};function ie(b,w,H){if(w.type===Ei&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===At||w.magFilter===al||w.magFilter===Pr||w.magFilter===Si||w.minFilter===At||w.minFilter===al||w.minFilter===Pr||w.minFilter===Si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),H?(n.texParameteri(b,n.TEXTURE_WRAP_S,he[w.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,he[w.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,he[w.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,Y[w.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,Y[w.minFilter])):(n.texParameteri(b,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(b,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(w.wrapS!==Wn||w.wrapT!==Wn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(b,n.TEXTURE_MAG_FILTER,E(w.magFilter)),n.texParameteri(b,n.TEXTURE_MIN_FILTER,E(w.minFilter)),w.minFilter!==Bt&&w.minFilter!==At&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),w.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,te[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ue=e.get("EXT_texture_filter_anisotropic");if(w.magFilter===Bt||w.minFilter!==Pr&&w.minFilter!==Si||w.type===Ei&&e.has("OES_texture_float_linear")===!1||o===!1&&w.type===Tn&&e.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||i.get(w).__currentAnisotropy)&&(n.texParameterf(b,ue.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy)}}function D(b,w){let H=!1;b.__webglInit===void 0&&(b.__webglInit=!0,w.addEventListener("dispose",T));let ue=w.source,pe=d.get(ue);pe===void 0&&(pe={},d.set(ue,pe));let ae=O(w);if(ae!==b.__cacheKey){pe[ae]===void 0&&(pe[ae]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),pe[ae].usedTimes++;let be=pe[b.__cacheKey];be!==void 0&&(pe[b.__cacheKey].usedTimes--,be.usedTimes===0&&M(w)),b.__cacheKey=ae,b.__webglTexture=pe[ae].texture}return H}function C(b,w,H){let ue=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ue=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ue=n.TEXTURE_3D);let pe=D(b,w),ae=w.source;t.bindTexture(ue,b.__webglTexture,n.TEXTURE0+H);let be=i.get(ae);if(ae.version!==be.__version||pe===!0){t.activeTexture(n.TEXTURE0+H);let we=Mt.getPrimaries(Mt.workingColorSpace),Pe=w.colorSpace===Gt?null:Mt.getPrimaries(w.colorSpace),Ue=w.colorSpace===Gt||we===Pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let Ae=f(w)&&m(w.image)===!1,Q=_(w.image,Ae,!1,s.maxTextureSize);Q=ee(w,Q);let _e=m(Q)||o,Le=r.convert(w.format,w.colorSpace),ce=r.convert(w.type),xe=y(w.internalFormat,Le,ce,w.colorSpace,w.isVideoTexture);ie(ue,w,_e);let Me,Ne=w.mipmaps,Ie=o&&w.isVideoTexture!==!0&&xe!==_f,ze=be.__version===void 0||pe===!0,ke=ae.dataReady,qe=S(w,Q,_e);if(w.isDepthTexture)xe=n.DEPTH_COMPONENT,o?w.type===Ei?xe=n.DEPTH_COMPONENT32F:w.type===Yi?xe=n.DEPTH_COMPONENT24:w.type===ms?xe=n.DEPTH24_STENCIL8:xe=n.DEPTH_COMPONENT16:w.type===Ei&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===vs&&xe===n.DEPTH_COMPONENT&&w.type!==Lc&&w.type!==Yi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=Yi,ce=r.convert(w.type)),w.format===cr&&xe===n.DEPTH_COMPONENT&&(xe=n.DEPTH_STENCIL,w.type!==ms&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=ms,ce=r.convert(w.type))),ze&&(Ie?t.texStorage2D(n.TEXTURE_2D,1,xe,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,xe,Q.width,Q.height,0,Le,ce,null));else if(w.isDataTexture)if(Ne.length>0&&_e){Ie&&ze&&t.texStorage2D(n.TEXTURE_2D,qe,xe,Ne[0].width,Ne[0].height);for(let B=0,Se=Ne.length;B<Se;B++)Me=Ne[B],Ie?ke&&t.texSubImage2D(n.TEXTURE_2D,B,0,0,Me.width,Me.height,Le,ce,Me.data):t.texImage2D(n.TEXTURE_2D,B,xe,Me.width,Me.height,0,Le,ce,Me.data);w.generateMipmaps=!1}else Ie?(ze&&t.texStorage2D(n.TEXTURE_2D,qe,xe,Q.width,Q.height),ke&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Q.width,Q.height,Le,ce,Q.data)):t.texImage2D(n.TEXTURE_2D,0,xe,Q.width,Q.height,0,Le,ce,Q.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ie&&ze&&t.texStorage3D(n.TEXTURE_2D_ARRAY,qe,xe,Ne[0].width,Ne[0].height,Q.depth);for(let B=0,Se=Ne.length;B<Se;B++)Me=Ne[B],w.format!==qn?Le!==null?Ie?ke&&t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,B,0,0,0,Me.width,Me.height,Q.depth,Le,Me.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,B,xe,Me.width,Me.height,Q.depth,0,Me.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?ke&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,B,0,0,0,Me.width,Me.height,Q.depth,Le,ce,Me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,B,xe,Me.width,Me.height,Q.depth,0,Le,ce,Me.data)}else{Ie&&ze&&t.texStorage2D(n.TEXTURE_2D,qe,xe,Ne[0].width,Ne[0].height);for(let B=0,Se=Ne.length;B<Se;B++)Me=Ne[B],w.format!==qn?Le!==null?Ie?ke&&t.compressedTexSubImage2D(n.TEXTURE_2D,B,0,0,Me.width,Me.height,Le,Me.data):t.compressedTexImage2D(n.TEXTURE_2D,B,xe,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?ke&&t.texSubImage2D(n.TEXTURE_2D,B,0,0,Me.width,Me.height,Le,ce,Me.data):t.texImage2D(n.TEXTURE_2D,B,xe,Me.width,Me.height,0,Le,ce,Me.data)}else if(w.isDataArrayTexture)Ie?(ze&&t.texStorage3D(n.TEXTURE_2D_ARRAY,qe,xe,Q.width,Q.height,Q.depth),ke&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,Le,ce,Q.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,xe,Q.width,Q.height,Q.depth,0,Le,ce,Q.data);else if(w.isData3DTexture)Ie?(ze&&t.texStorage3D(n.TEXTURE_3D,qe,xe,Q.width,Q.height,Q.depth),ke&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,Le,ce,Q.data)):t.texImage3D(n.TEXTURE_3D,0,xe,Q.width,Q.height,Q.depth,0,Le,ce,Q.data);else if(w.isFramebufferTexture){if(ze)if(Ie)t.texStorage2D(n.TEXTURE_2D,qe,xe,Q.width,Q.height);else{let B=Q.width,Se=Q.height;for(let Te=0;Te<qe;Te++)t.texImage2D(n.TEXTURE_2D,Te,xe,B,Se,0,Le,ce,null),B>>=1,Se>>=1}}else if(Ne.length>0&&_e){Ie&&ze&&t.texStorage2D(n.TEXTURE_2D,qe,xe,Ne[0].width,Ne[0].height);for(let B=0,Se=Ne.length;B<Se;B++)Me=Ne[B],Ie?ke&&t.texSubImage2D(n.TEXTURE_2D,B,0,0,Le,ce,Me):t.texImage2D(n.TEXTURE_2D,B,xe,Le,ce,Me);w.generateMipmaps=!1}else Ie?(ze&&t.texStorage2D(n.TEXTURE_2D,qe,xe,Q.width,Q.height),ke&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Le,ce,Q)):t.texImage2D(n.TEXTURE_2D,0,xe,Le,ce,Q);x(w,_e)&&v(ue),be.__version=ae.version,w.onUpdate&&w.onUpdate(w)}b.__version=w.version}function z(b,w,H){if(w.image.length!==6)return;let ue=D(b,w),pe=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+H);let ae=i.get(pe);if(pe.version!==ae.__version||ue===!0){t.activeTexture(n.TEXTURE0+H);let be=Mt.getPrimaries(Mt.workingColorSpace),we=w.colorSpace===Gt?null:Mt.getPrimaries(w.colorSpace),Pe=w.colorSpace===Gt||be===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let Ue=w.isCompressedTexture||w.image[0].isCompressedTexture,Ae=w.image[0]&&w.image[0].isDataTexture,Q=[];for(let B=0;B<6;B++)!Ue&&!Ae?Q[B]=_(w.image[B],!1,!0,s.maxCubemapSize):Q[B]=Ae?w.image[B].image:w.image[B],Q[B]=ee(w,Q[B]);let _e=Q[0],Le=m(_e)||o,ce=r.convert(w.format,w.colorSpace),xe=r.convert(w.type),Me=y(w.internalFormat,ce,xe,w.colorSpace),Ne=o&&w.isVideoTexture!==!0,Ie=ae.__version===void 0||ue===!0,ze=pe.dataReady,ke=S(w,_e,Le);ie(n.TEXTURE_CUBE_MAP,w,Le);let qe;if(Ue){Ne&&Ie&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ke,Me,_e.width,_e.height);for(let B=0;B<6;B++){qe=Q[B].mipmaps;for(let Se=0;Se<qe.length;Se++){let Te=qe[Se];w.format!==qn?ce!==null?Ne?ze&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,Se,0,0,Te.width,Te.height,ce,Te.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,Se,Me,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?ze&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,Se,0,0,Te.width,Te.height,ce,xe,Te.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,Se,Me,Te.width,Te.height,0,ce,xe,Te.data)}}}else{qe=w.mipmaps,Ne&&Ie&&(qe.length>0&&ke++,t.texStorage2D(n.TEXTURE_CUBE_MAP,ke,Me,Q[0].width,Q[0].height));for(let B=0;B<6;B++)if(Ae){Ne?ze&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,0,0,Q[B].width,Q[B].height,ce,xe,Q[B].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,Me,Q[B].width,Q[B].height,0,ce,xe,Q[B].data);for(let Se=0;Se<qe.length;Se++){let Be=qe[Se].image[B].image;Ne?ze&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,Se+1,0,0,Be.width,Be.height,ce,xe,Be.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,Se+1,Me,Be.width,Be.height,0,ce,xe,Be.data)}}else{Ne?ze&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,0,0,ce,xe,Q[B]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,Me,ce,xe,Q[B]);for(let Se=0;Se<qe.length;Se++){let Te=qe[Se];Ne?ze&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,Se+1,0,0,ce,xe,Te.image[B]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,Se+1,Me,ce,xe,Te.image[B])}}}x(w,Le)&&v(n.TEXTURE_CUBE_MAP),ae.__version=pe.version,w.onUpdate&&w.onUpdate(w)}b.__version=w.version}function N(b,w,H,ue,pe,ae){let be=r.convert(H.format,H.colorSpace),we=r.convert(H.type),Pe=y(H.internalFormat,be,we,H.colorSpace);if(!i.get(w).__hasExternalTextures){let Ae=Math.max(1,w.width>>ae),Q=Math.max(1,w.height>>ae);pe===n.TEXTURE_3D||pe===n.TEXTURE_2D_ARRAY?t.texImage3D(pe,ae,Pe,Ae,Q,w.depth,0,be,we,null):t.texImage2D(pe,ae,Pe,Ae,Q,0,be,we,null)}t.bindFramebuffer(n.FRAMEBUFFER,b),P(w)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,pe,i.get(H).__webglTexture,0,ne(w)):(pe===n.TEXTURE_2D||pe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ue,pe,i.get(H).__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function G(b,w,H){if(n.bindRenderbuffer(n.RENDERBUFFER,b),w.depthBuffer&&!w.stencilBuffer){let ue=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(H||P(w)){let pe=w.depthTexture;pe&&pe.isDepthTexture&&(pe.type===Ei?ue=n.DEPTH_COMPONENT32F:pe.type===Yi&&(ue=n.DEPTH_COMPONENT24));let ae=ne(w);P(w)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae,ue,w.width,w.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,ue,w.width,w.height)}else n.renderbufferStorage(n.RENDERBUFFER,ue,w.width,w.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,b)}else if(w.depthBuffer&&w.stencilBuffer){let ue=ne(w);H&&P(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,n.DEPTH24_STENCIL8,w.width,w.height):P(w)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,n.DEPTH24_STENCIL8,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,b)}else{let ue=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let pe=0;pe<ue.length;pe++){let ae=ue[pe],be=r.convert(ae.format,ae.colorSpace),we=r.convert(ae.type),Pe=y(ae.internalFormat,be,we,ae.colorSpace),Ue=ne(w);H&&P(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue,Pe,w.width,w.height):P(w)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ue,Pe,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Pe,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function q(b,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,b),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),V(w.depthTexture,0);let ue=i.get(w.depthTexture).__webglTexture,pe=ne(w);if(w.depthTexture.format===vs)P(w)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ue,0,pe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ue,0);else if(w.depthTexture.format===cr)P(w)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ue,0,pe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function oe(b){let w=i.get(b),H=b.isWebGLCubeRenderTarget===!0;if(b.depthTexture&&!w.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");q(w.__webglFramebuffer,b)}else if(H){w.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[ue]),w.__webglDepthbuffer[ue]=n.createRenderbuffer(),G(w.__webglDepthbuffer[ue],b,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=n.createRenderbuffer(),G(w.__webglDepthbuffer,b,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function re(b,w,H){let ue=i.get(b);w!==void 0&&N(ue.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&oe(b)}function A(b){let w=b.texture,H=i.get(b),ue=i.get(w);b.addEventListener("dispose",L),b.isWebGLMultipleRenderTargets!==!0&&(ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture()),ue.__version=w.version,a.memory.textures++);let pe=b.isWebGLCubeRenderTarget===!0,ae=b.isWebGLMultipleRenderTargets===!0,be=m(b)||o;if(pe){H.__webglFramebuffer=[];for(let we=0;we<6;we++)if(o&&w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[we]=[];for(let Pe=0;Pe<w.mipmaps.length;Pe++)H.__webglFramebuffer[we][Pe]=n.createFramebuffer()}else H.__webglFramebuffer[we]=n.createFramebuffer()}else{if(o&&w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let we=0;we<w.mipmaps.length;we++)H.__webglFramebuffer[we]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(ae)if(s.drawBuffers){let we=b.texture;for(let Pe=0,Ue=we.length;Pe<Ue;Pe++){let Ae=i.get(we[Pe]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&b.samples>0&&P(b)===!1){let we=ae?w:[w];H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Pe=0;Pe<we.length;Pe++){let Ue=we[Pe];H.__webglColorRenderbuffer[Pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[Pe]);let Ae=r.convert(Ue.format,Ue.colorSpace),Q=r.convert(Ue.type),_e=y(Ue.internalFormat,Ae,Q,Ue.colorSpace,b.isXRRenderTarget===!0),Le=ne(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,_e,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,H.__webglColorRenderbuffer[Pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),G(H.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture),ie(n.TEXTURE_CUBE_MAP,w,be);for(let we=0;we<6;we++)if(o&&w.mipmaps&&w.mipmaps.length>0)for(let Pe=0;Pe<w.mipmaps.length;Pe++)N(H.__webglFramebuffer[we][Pe],b,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Pe);else N(H.__webglFramebuffer[we],b,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);x(w,be)&&v(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ae){let we=b.texture;for(let Pe=0,Ue=we.length;Pe<Ue;Pe++){let Ae=we[Pe],Q=i.get(Ae);t.bindTexture(n.TEXTURE_2D,Q.__webglTexture),ie(n.TEXTURE_2D,Ae,be),N(H.__webglFramebuffer,b,Ae,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,0),x(Ae,be)&&v(n.TEXTURE_2D)}t.unbindTexture()}else{let we=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(o?we=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(we,ue.__webglTexture),ie(we,w,be),o&&w.mipmaps&&w.mipmaps.length>0)for(let Pe=0;Pe<w.mipmaps.length;Pe++)N(H.__webglFramebuffer[Pe],b,w,n.COLOR_ATTACHMENT0,we,Pe);else N(H.__webglFramebuffer,b,w,n.COLOR_ATTACHMENT0,we,0);x(w,be)&&v(we),t.unbindTexture()}b.depthBuffer&&oe(b)}function j(b){let w=m(b)||o,H=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let ue=0,pe=H.length;ue<pe;ue++){let ae=H[ue];if(x(ae,w)){let be=b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,we=i.get(ae).__webglTexture;t.bindTexture(be,we),v(be),t.unbindTexture()}}}function W(b){if(o&&b.samples>0&&P(b)===!1){let w=b.isWebGLMultipleRenderTargets?b.texture:[b.texture],H=b.width,ue=b.height,pe=n.COLOR_BUFFER_BIT,ae=[],be=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=i.get(b),Pe=b.isWebGLMultipleRenderTargets===!0;if(Pe)for(let Ue=0;Ue<w.length;Ue++)t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Ue=0;Ue<w.length;Ue++){ae.push(n.COLOR_ATTACHMENT0+Ue),b.depthBuffer&&ae.push(be);let Ae=we.__ignoreDepthValues!==void 0?we.__ignoreDepthValues:!1;if(Ae===!1&&(b.depthBuffer&&(pe|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&(pe|=n.STENCIL_BUFFER_BIT)),Pe&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,we.__webglColorRenderbuffer[Ue]),Ae===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[be]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[be])),Pe){let Q=i.get(w[Ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Q,0)}n.blitFramebuffer(0,0,H,ue,0,0,H,ue,pe,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ae)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Pe)for(let Ue=0;Ue<w.length;Ue++){t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,we.__webglColorRenderbuffer[Ue]);let Ae=i.get(w[Ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,Ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}}function ne(b){return Math.min(s.maxSamples,b.samples)}function P(b){let w=i.get(b);return o&&b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function $(b){let w=a.render.frame;u.get(b)!==w&&(u.set(b,w),b.update())}function ee(b,w){let H=b.colorSpace,ue=b.format,pe=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||b.format===Vl||H!==Xn&&H!==Gt&&(Mt.getTransfer(H)===Et?o===!1?e.has("EXT_sRGB")===!0&&ue===qn?(b.format=Vl,b.minFilter=At,b.generateMipmaps=!1):w=ra.sRGBToLinear(w):(ue!==qn||pe!==$i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),w}this.allocateTextureUnit=F,this.resetTextureUnits=X,this.setTexture2D=V,this.setTexture2DArray=K,this.setTexture3D=J,this.setTextureCube=se,this.rebindTextures=re,this.setupRenderTarget=A,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=W,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=N,this.useMultisampledRTT=P}function vx(n,e,t){let i=t.isWebGL2;function s(r,a=Gt){let o,l=Mt.getTransfer(a);if(r===$i)return n.UNSIGNED_BYTE;if(r===mf)return n.UNSIGNED_SHORT_4_4_4_4;if(r===vf)return n.UNSIGNED_SHORT_5_5_5_1;if(r===$p)return n.BYTE;if(r===Kp)return n.SHORT;if(r===Lc)return n.UNSIGNED_SHORT;if(r===pf)return n.INT;if(r===Yi)return n.UNSIGNED_INT;if(r===Ei)return n.FLOAT;if(r===Tn)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===jp)return n.ALPHA;if(r===qn)return n.RGBA;if(r===Jp)return n.LUMINANCE;if(r===Qp)return n.LUMINANCE_ALPHA;if(r===vs)return n.DEPTH_COMPONENT;if(r===cr)return n.DEPTH_STENCIL;if(r===Vl)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===em)return n.RED;if(r===gf)return n.RED_INTEGER;if(r===tm)return n.RG;if(r===xf)return n.RG_INTEGER;if(r===yf)return n.RGBA_INTEGER;if(r===ll||r===cl||r===ul||r===hl)if(l===Et)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===ll)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===cl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ul)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===hl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===ll)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===cl)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ul)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===hl)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Du||r===Uu||r===Fu||r===zu)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Du)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Uu)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Fu)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===zu)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===_f)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Nu||r===Ou)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Nu)return l===Et?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Ou)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===ku||r===Bu||r===Hu||r===Vu||r===Gu||r===Wu||r===qu||r===Xu||r===Yu||r===Zu||r===$u||r===Ku||r===ju||r===Ju)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===ku)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Bu)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Hu)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Vu)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Gu)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Wu)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===qu)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Xu)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Yu)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Zu)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===$u)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ku)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===ju)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ju)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===fl||r===Qu||r===eh)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===fl)return l===Et?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Qu)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===eh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===nm||r===th||r===nh||r===ih)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===fl)return o.COMPRESSED_RED_RGTC1_EXT;if(r===th)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===nh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ih)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ms?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var nc=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},yt=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},gx={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new yt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},xx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yx=`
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

}`,ic=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new zt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}render(e,t){if(this.texture!==null){if(this.mesh===null){let i=t.cameras[0].viewport,s=new nt({extensions:{fragDepth:!0},vertexShader:xx,fragmentShader:yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Ge(new Wt(20,20),s)}e.render(this.mesh,t)}}reset(){this.texture=null,this.mesh=null}},sc=class extends Ji{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,g=null,_=new ic,m=t.getContextAttributes(),f=null,x=null,v=[],y=[],S=new ye,E=null,T=new Vt;T.layers.enable(1),T.viewport=new Qe;let L=new Vt;L.layers.enable(2),L.viewport=new Qe;let Z=[T,L],M=new nc;M.layers.enable(1),M.layers.enable(2);let R=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let C=v[D];return C===void 0&&(C=new kr,v[D]=C),C.getTargetRaySpace()},this.getControllerGrip=function(D){let C=v[D];return C===void 0&&(C=new kr,v[D]=C),C.getGripSpace()},this.getHand=function(D){let C=v[D];return C===void 0&&(C=new kr,v[D]=C),C.getHandSpace()};function X(D){let C=y.indexOf(D.inputSource);if(C===-1)return;let z=v[C];z!==void 0&&(z.update(D.inputSource,D.frame,c||a),z.dispatchEvent({type:D.type,data:D.inputSource}))}function F(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",O);for(let D=0;D<v.length;D++){let C=y[D];C!==null&&(y[D]=null,v[D].disconnect(C))}R=null,k=null,_.reset(),e.setRenderTarget(f),p=null,d=null,h=null,s=null,x=null,ie.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){o=D,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(D){c=D},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(D){if(s=D,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",F),s.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(S),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let C={antialias:s.renderState.layers===void 0?m.antialias:!0,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,C),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Nt(p.framebufferWidth,p.framebufferHeight,{format:qn,type:$i,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let C=null,z=null,N=null;m.depth&&(N=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,C=m.stencil?cr:vs,z=m.stencil?ms:Yi);let G={colorFormat:t.RGBA8,depthFormat:N,scaleFactor:r};h=new XRWebGLBinding(s,t),d=h.createProjectionLayer(G),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Nt(d.textureWidth,d.textureHeight,{format:qn,type:$i,depthTexture:new da(d.textureWidth,d.textureHeight,z,void 0,void 0,void 0,void 0,void 0,void 0,C),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0});let q=e.properties.get(x);q.__ignoreDepthValues=d.ignoreDepthValues}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ie.setContext(s),ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function O(D){for(let C=0;C<D.removed.length;C++){let z=D.removed[C],N=y.indexOf(z);N>=0&&(y[N]=null,v[N].disconnect(z))}for(let C=0;C<D.added.length;C++){let z=D.added[C],N=y.indexOf(z);if(N===-1){for(let q=0;q<v.length;q++)if(q>=y.length){y.push(z),N=q;break}else if(y[q]===null){y[q]=z,N=q;break}if(N===-1)break}let G=v[N];G&&G.connect(z)}}let V=new I,K=new I;function J(D,C,z){V.setFromMatrixPosition(C.matrixWorld),K.setFromMatrixPosition(z.matrixWorld);let N=V.distanceTo(K),G=C.projectionMatrix.elements,q=z.projectionMatrix.elements,oe=G[14]/(G[10]-1),re=G[14]/(G[10]+1),A=(G[9]+1)/G[5],j=(G[9]-1)/G[5],W=(G[8]-1)/G[0],ne=(q[8]+1)/q[0],P=oe*W,$=oe*ne,ee=N/(-W+ne),b=ee*-W;C.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(b),D.translateZ(ee),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert();let w=oe+ee,H=re+ee,ue=P-b,pe=$+(N-b),ae=A*re/H*w,be=j*re/H*w;D.projectionMatrix.makePerspective(ue,pe,ae,be,w,H),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}function se(D,C){C===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(C.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(s===null)return;_.texture!==null&&(D.near=_.depthNear,D.far=_.depthFar),M.near=L.near=T.near=D.near,M.far=L.far=T.far=D.far,(R!==M.near||k!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,k=M.far,T.near=R,T.far=k,L.near=R,L.far=k,T.updateProjectionMatrix(),L.updateProjectionMatrix(),D.updateProjectionMatrix());let C=D.parent,z=M.cameras;se(M,C);for(let N=0;N<z.length;N++)se(z[N],C);z.length===2?J(M,T,L):M.projectionMatrix.copy(T.projectionMatrix),he(D,M,C)};function he(D,C,z){z===null?D.matrix.copy(C.matrixWorld):(D.matrix.copy(z.matrixWorld),D.matrix.invert(),D.matrix.multiply(C.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=Wr*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(D){l=D,d!==null&&(d.fixedFoveation=D),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=D)},this.hasDepthSensing=function(){return _.texture!==null};let Y=null;function te(D,C){if(u=C.getViewerPose(c||a),g=C,u!==null){let z=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let N=!1;z.length!==M.cameras.length&&(M.cameras.length=0,N=!0);for(let q=0;q<z.length;q++){let oe=z[q],re=null;if(p!==null)re=p.getViewport(oe);else{let j=h.getViewSubImage(d,oe);re=j.viewport,q===0&&(e.setRenderTargetTextures(x,j.colorTexture,d.ignoreDepthValues?void 0:j.depthStencilTexture),e.setRenderTarget(x))}let A=Z[q];A===void 0&&(A=new Vt,A.layers.enable(q),A.viewport=new Qe,Z[q]=A),A.matrix.fromArray(oe.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.projectionMatrix.fromArray(oe.projectionMatrix),A.projectionMatrixInverse.copy(A.projectionMatrix).invert(),A.viewport.set(re.x,re.y,re.width,re.height),q===0&&(M.matrix.copy(A.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),N===!0&&M.cameras.push(A)}let G=s.enabledFeatures;if(G&&G.includes("depth-sensing")){let q=h.getDepthInformation(z[0]);q&&q.isValid&&q.texture&&_.init(e,q,s.renderState)}}for(let z=0;z<v.length;z++){let N=y[z],G=v[z];N!==null&&G!==void 0&&G.update(N,C,c||a)}_.render(e,M),Y&&Y(D,C),C.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:C}),g=null}let ie=new Af;ie.setAnimationLoop(te),this.setAnimationLoop=function(D){Y=D},this.dispose=function(){}}};function _x(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Tf(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,x,v,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),h(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,x,v):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===ln&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===ln&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let x=e.get(f).envMap;if(x&&(m.envMap.value=x,m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap){m.lightMap.value=f.lightMap;let v=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=f.lightMapIntensity*v,t(f.lightMap,m.lightMapTransform)}f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,x,v){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*x,m.scale.value=v*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),e.get(f).envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,x){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ln&&m.clearcoatNormalScale.value.negate())),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let x=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Mx(n,e,t,i){let s={},r={},a=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(x,v){let y=v.program;i.uniformBlockBinding(x,y)}function c(x,v){let y=s[x.id];y===void 0&&(g(x),y=u(x),s[x.id]=y,x.addEventListener("dispose",m));let S=v.program;i.updateUBOMapping(x,S);let E=e.render.frame;r[x.id]!==E&&(d(x),r[x.id]=E)}function u(x){let v=h();x.__bindingPointIndex=v;let y=n.createBuffer(),S=x.__size,E=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,S,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function h(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let v=s[x.id],y=x.uniforms,S=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let E=0,T=y.length;E<T;E++){let L=Array.isArray(y[E])?y[E]:[y[E]];for(let Z=0,M=L.length;Z<M;Z++){let R=L[Z];if(p(R,E,Z,S)===!0){let k=R.__offset,X=Array.isArray(R.value)?R.value:[R.value],F=0;for(let O=0;O<X.length;O++){let V=X[O],K=_(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,k+F,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,F),F+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(x,v,y,S){let E=x.value,T=v+"_"+y;if(S[T]===void 0)return typeof E=="number"||typeof E=="boolean"?S[T]=E:S[T]=E.clone(),!0;{let L=S[T];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return S[T]=E,!0}else if(L.equals(E)===!1)return L.copy(E),!0}return!1}function g(x){let v=x.uniforms,y=0,S=16;for(let T=0,L=v.length;T<L;T++){let Z=Array.isArray(v[T])?v[T]:[v[T]];for(let M=0,R=Z.length;M<R;M++){let k=Z[M],X=Array.isArray(k.value)?k.value:[k.value];for(let F=0,O=X.length;F<O;F++){let V=X[F],K=_(V),J=y%S;J!==0&&S-J<K.boundary&&(y+=S-J),k.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=K.storage}}}let E=y%S;return E>0&&(y+=S-E),x.__size=y,x.__cache={},this}function _(x){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function m(x){let v=x.target;v.removeEventListener("dispose",m);let y=a.indexOf(v.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function f(){for(let x in s)n.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var ys=class{constructor(e={}){let{canvas:t=Rm(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=a;let p=new Uint32Array(4),g=new Int32Array(4),_=null,m=null,f=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ht,this._useLegacyLights=!1,this.toneMapping=si,this.toneMappingExposure=1;let v=this,y=!1,S=0,E=0,T=null,L=-1,Z=null,M=new Qe,R=new Qe,k=null,X=new He(0),F=0,O=t.width,V=t.height,K=1,J=null,se=null,he=new Qe(0,0,O,V),Y=new Qe(0,0,O,V),te=!1,ie=new ha,D=!1,C=!1,z=null,N=new ft,G=new ye,q=new I,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function re(){return T===null?K:1}let A=i;function j(U,le){for(let de=0;de<U.length;de++){let me=U[de],fe=t.getContext(me,le);if(fe!==null)return fe}return null}try{let U={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r161"),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",B,!1),t.addEventListener("webglcontextcreationerror",Se,!1),A===null){let le=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&le.shift(),A=j(le,U),A===null)throw j(le)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&A instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),A.getShaderPrecisionFormat===void 0&&(A.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let W,ne,P,$,ee,b,w,H,ue,pe,ae,be,we,Pe,Ue,Ae,Q,_e,Le,ce,xe,Me,Ne,Ie;function ze(){W=new Og(A),ne=new Ig(A,W,e),W.init(ne),Me=new vx(A,W,ne),P=new px(A,W,ne),$=new Hg(A),ee=new nx,b=new mx(A,W,P,ee,ne,Me,$),w=new Ug(v),H=new Ng(v),ue=new $m(A,ne),Ne=new Pg(A,W,ue,ne),pe=new kg(A,ue,$,Ne),ae=new qg(A,pe,ue,$),Le=new Wg(A,ne,b),Ae=new Dg(ee),be=new tx(v,w,H,W,ne,Ne,Ae),we=new _x(v,ee),Pe=new sx,Ue=new ux(W,ne),_e=new Cg(v,w,H,P,ae,d,l),Q=new dx(v,ae,ne),Ie=new Mx(A,$,ne,P),ce=new Lg(A,W,$,ne),xe=new Bg(A,W,$,ne),$.programs=be.programs,v.capabilities=ne,v.extensions=W,v.properties=ee,v.renderLists=Pe,v.shadowMap=Q,v.state=P,v.info=$}ze();let ke=new sc(v,A);this.xr=ke,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let U=W.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=W.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(U){U!==void 0&&(K=U,this.setSize(O,V,!1))},this.getSize=function(U){return U.set(O,V)},this.setSize=function(U,le,de=!0){if(ke.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=U,V=le,t.width=Math.floor(U*K),t.height=Math.floor(le*K),de===!0&&(t.style.width=U+"px",t.style.height=le+"px"),this.setViewport(0,0,U,le)},this.getDrawingBufferSize=function(U){return U.set(O*K,V*K).floor()},this.setDrawingBufferSize=function(U,le,de){O=U,V=le,K=de,t.width=Math.floor(U*de),t.height=Math.floor(le*de),this.setViewport(0,0,U,le)},this.getCurrentViewport=function(U){return U.copy(M)},this.getViewport=function(U){return U.copy(he)},this.setViewport=function(U,le,de,me){U.isVector4?he.set(U.x,U.y,U.z,U.w):he.set(U,le,de,me),P.viewport(M.copy(he).multiplyScalar(K).floor())},this.getScissor=function(U){return U.copy(Y)},this.setScissor=function(U,le,de,me){U.isVector4?Y.set(U.x,U.y,U.z,U.w):Y.set(U,le,de,me),P.scissor(R.copy(Y).multiplyScalar(K).floor())},this.getScissorTest=function(){return te},this.setScissorTest=function(U){P.setScissorTest(te=U)},this.setOpaqueSort=function(U){J=U},this.setTransparentSort=function(U){se=U},this.getClearColor=function(U){return U.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor.apply(_e,arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha.apply(_e,arguments)},this.clear=function(U=!0,le=!0,de=!0){let me=0;if(U){let fe=!1;if(T!==null){let Oe=T.texture.format;fe=Oe===yf||Oe===xf||Oe===gf}if(fe){let Oe=T.texture.type,Ye=Oe===$i||Oe===Yi||Oe===Lc||Oe===ms||Oe===mf||Oe===vf,Ke=_e.getClearColor(),je=_e.getClearAlpha(),at=Ke.r,et=Ke.g,st=Ke.b;Ye?(p[0]=at,p[1]=et,p[2]=st,p[3]=je,A.clearBufferuiv(A.COLOR,0,p)):(g[0]=at,g[1]=et,g[2]=st,g[3]=je,A.clearBufferiv(A.COLOR,0,g))}else me|=A.COLOR_BUFFER_BIT}le&&(me|=A.DEPTH_BUFFER_BIT),de&&(me|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(me)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",B,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Pe.dispose(),Ue.dispose(),ee.dispose(),w.dispose(),H.dispose(),ae.dispose(),Ne.dispose(),Ie.dispose(),be.dispose(),ke.dispose(),ke.removeEventListener("sessionstart",In),ke.removeEventListener("sessionend",bt),z&&(z.dispose(),z=null),cn.stop()};function qe(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function B(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let U=$.autoReset,le=Q.enabled,de=Q.autoUpdate,me=Q.needsUpdate,fe=Q.type;ze(),$.autoReset=U,Q.enabled=le,Q.autoUpdate=de,Q.needsUpdate=me,Q.type=fe}function Se(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Te(U){let le=U.target;le.removeEventListener("dispose",Te),Be(le)}function Be(U){Fe(U),ee.remove(U)}function Fe(U){let le=ee.get(U).programs;le!==void 0&&(le.forEach(function(de){be.releaseProgram(de)}),U.isShaderMaterial&&be.releaseShaderCache(U))}this.renderBufferDirect=function(U,le,de,me,fe,Oe){le===null&&(le=oe);let Ye=fe.isMesh&&fe.matrixWorld.determinant()<0,Ke=vp(U,le,de,me,fe);P.setMaterial(me,Ye);let je=de.index,at=1;if(me.wireframe===!0){if(je=pe.getWireframeAttribute(de),je===void 0)return;at=2}let et=de.drawRange,st=de.attributes.position,It=et.start*at,bn=(et.start+et.count)*at;Oe!==null&&(It=Math.max(It,Oe.start*at),bn=Math.min(bn,(Oe.start+Oe.count)*at)),je!==null?(It=Math.max(It,0),bn=Math.min(bn,je.count)):st!=null&&(It=Math.max(It,0),bn=Math.min(bn,st.count));let Kt=bn-It;if(Kt<0||Kt===1/0)return;Ne.setup(fe,me,Ke,de,je);let mi,Ct=ce;if(je!==null&&(mi=ue.get(je),Ct=xe,Ct.setIndex(mi)),fe.isMesh)me.wireframe===!0?(P.setLineWidth(me.wireframeLinewidth*re()),Ct.setMode(A.LINES)):Ct.setMode(A.TRIANGLES);else if(fe.isLine){let ct=me.linewidth;ct===void 0&&(ct=1),P.setLineWidth(ct*re()),fe.isLineSegments?Ct.setMode(A.LINES):fe.isLineLoop?Ct.setMode(A.LINE_LOOP):Ct.setMode(A.LINE_STRIP)}else fe.isPoints?Ct.setMode(A.POINTS):fe.isSprite&&Ct.setMode(A.TRIANGLES);if(fe.isBatchedMesh)Ct.renderMultiDraw(fe._multiDrawStarts,fe._multiDrawCounts,fe._multiDrawCount);else if(fe.isInstancedMesh)Ct.renderInstances(It,Kt,fe.count);else if(de.isInstancedBufferGeometry){let ct=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,il=Math.min(de.instanceCount,ct);Ct.renderInstances(It,Kt,il)}else Ct.render(It,Kt)};function lt(U,le,de){U.transparent===!0&&U.side===ht&&U.forceSinglePass===!1?(U.side=ln,U.needsUpdate=!0,yo(U,le,de),U.side=ji,U.needsUpdate=!0,yo(U,le,de),U.side=ht):yo(U,le,de)}this.compile=function(U,le,de=null){de===null&&(de=U),m=Ue.get(de),m.init(),x.push(m),de.traverseVisible(function(fe){fe.isLight&&fe.layers.test(le.layers)&&(m.pushLight(fe),fe.castShadow&&m.pushShadow(fe))}),U!==de&&U.traverseVisible(function(fe){fe.isLight&&fe.layers.test(le.layers)&&(m.pushLight(fe),fe.castShadow&&m.pushShadow(fe))}),m.setupLights(v._useLegacyLights);let me=new Set;return U.traverse(function(fe){let Oe=fe.material;if(Oe)if(Array.isArray(Oe))for(let Ye=0;Ye<Oe.length;Ye++){let Ke=Oe[Ye];lt(Ke,de,fe),me.add(Ke)}else lt(Oe,de,fe),me.add(Oe)}),x.pop(),m=null,me},this.compileAsync=function(U,le,de=null){let me=this.compile(U,le,de);return new Promise(fe=>{function Oe(){if(me.forEach(function(Ye){ee.get(Ye).currentProgram.isReady()&&me.delete(Ye)}),me.size===0){fe(U);return}setTimeout(Oe,10)}W.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let xt=null;function Ut(U){xt&&xt(U)}function In(){cn.stop()}function bt(){cn.start()}let cn=new Af;cn.setAnimationLoop(Ut),typeof self<"u"&&cn.setContext(self),this.setAnimationLoop=function(U){xt=U,ke.setAnimationLoop(U),U===null?cn.stop():cn.start()},ke.addEventListener("sessionstart",In),ke.addEventListener("sessionend",bt),this.render=function(U,le){if(le!==void 0&&le.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),le.parent===null&&le.matrixWorldAutoUpdate===!0&&le.updateMatrixWorld(),ke.enabled===!0&&ke.isPresenting===!0&&(ke.cameraAutoUpdate===!0&&ke.updateCamera(le),le=ke.getCamera()),U.isScene===!0&&U.onBeforeRender(v,U,le,T),m=Ue.get(U,x.length),m.init(),x.push(m),N.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),ie.setFromProjectionMatrix(N),C=this.localClippingEnabled,D=Ae.init(this.clippingPlanes,C),_=Pe.get(U,f.length),_.init(),f.push(_),ni(U,le,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(J,se),this.info.render.frame++,D===!0&&Ae.beginShadows();let de=m.state.shadowsArray;if(Q.render(de,U,le),D===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset(),(ke.enabled===!1||ke.isPresenting===!1||ke.hasDepthSensing()===!1)&&_e.render(_,U),m.setupLights(v._useLegacyLights),le.isArrayCamera){let me=le.cameras;for(let fe=0,Oe=me.length;fe<Oe;fe++){let Ye=me[fe];wu(_,U,Ye,Ye.viewport)}}else wu(_,U,le);T!==null&&(b.updateMultisampleRenderTarget(T),b.updateRenderTargetMipmap(T)),U.isScene===!0&&U.onAfterRender(v,U,le),Ne.resetDefaultState(),L=-1,Z=null,x.pop(),x.length>0?m=x[x.length-1]:m=null,f.pop(),f.length>0?_=f[f.length-1]:_=null};function ni(U,le,de,me){if(U.visible===!1)return;if(U.layers.test(le.layers)){if(U.isGroup)de=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(le);else if(U.isLight)m.pushLight(U),U.castShadow&&m.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||ie.intersectsSprite(U)){me&&q.setFromMatrixPosition(U.matrixWorld).applyMatrix4(N);let Ye=ae.update(U),Ke=U.material;Ke.visible&&_.push(U,Ye,Ke,de,q.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||ie.intersectsObject(U))){let Ye=ae.update(U),Ke=U.material;if(me&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),q.copy(U.boundingSphere.center)):(Ye.boundingSphere===null&&Ye.computeBoundingSphere(),q.copy(Ye.boundingSphere.center)),q.applyMatrix4(U.matrixWorld).applyMatrix4(N)),Array.isArray(Ke)){let je=Ye.groups;for(let at=0,et=je.length;at<et;at++){let st=je[at],It=Ke[st.materialIndex];It&&It.visible&&_.push(U,Ye,It,de,q.z,st)}}else Ke.visible&&_.push(U,Ye,Ke,de,q.z,null)}}let Oe=U.children;for(let Ye=0,Ke=Oe.length;Ye<Ke;Ye++)ni(Oe[Ye],le,de,me)}function wu(U,le,de,me){let fe=U.opaque,Oe=U.transmissive,Ye=U.transparent;m.setupLightsView(de),D===!0&&Ae.setGlobalState(v.clippingPlanes,de),Oe.length>0&&mp(fe,Oe,le,de),me&&P.viewport(M.copy(me)),fe.length>0&&xo(fe,le,de),Oe.length>0&&xo(Oe,le,de),Ye.length>0&&xo(Ye,le,de),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function mp(U,le,de,me){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;let Oe=ne.isWebGL2;z===null&&(z=new Nt(1,1,{generateMipmaps:!0,type:W.has("EXT_color_buffer_half_float")?Tn:$i,minFilter:Si,samples:Oe?4:0})),v.getDrawingBufferSize(G),Oe?z.setSize(G.x,G.y):z.setSize(ia(G.x),ia(G.y));let Ye=v.getRenderTarget();v.setRenderTarget(z),v.getClearColor(X),F=v.getClearAlpha(),F<1&&v.setClearColor(16777215,.5),v.clear();let Ke=v.toneMapping;v.toneMapping=si,xo(U,de,me),b.updateMultisampleRenderTarget(z),b.updateRenderTargetMipmap(z);let je=!1;for(let at=0,et=le.length;at<et;at++){let st=le[at],It=st.object,bn=st.geometry,Kt=st.material,mi=st.group;if(Kt.side===ht&&It.layers.test(me.layers)){let Ct=Kt.side;Kt.side=ln,Kt.needsUpdate=!0,bu(It,de,me,bn,Kt,mi),Kt.side=Ct,Kt.needsUpdate=!0,je=!0}}je===!0&&(b.updateMultisampleRenderTarget(z),b.updateRenderTargetMipmap(z)),v.setRenderTarget(Ye),v.setClearColor(X,F),v.toneMapping=Ke}function xo(U,le,de){let me=le.isScene===!0?le.overrideMaterial:null;for(let fe=0,Oe=U.length;fe<Oe;fe++){let Ye=U[fe],Ke=Ye.object,je=Ye.geometry,at=me===null?Ye.material:me,et=Ye.group;Ke.layers.test(de.layers)&&bu(Ke,le,de,je,at,et)}}function bu(U,le,de,me,fe,Oe){U.onBeforeRender(v,le,de,me,fe,Oe),U.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),fe.onBeforeRender(v,le,de,me,U,Oe),fe.transparent===!0&&fe.side===ht&&fe.forceSinglePass===!1?(fe.side=ln,fe.needsUpdate=!0,v.renderBufferDirect(de,le,me,fe,U,Oe),fe.side=ji,fe.needsUpdate=!0,v.renderBufferDirect(de,le,me,fe,U,Oe),fe.side=ht):v.renderBufferDirect(de,le,me,fe,U,Oe),U.onAfterRender(v,le,de,me,fe,Oe)}function yo(U,le,de){le.isScene!==!0&&(le=oe);let me=ee.get(U),fe=m.state.lights,Oe=m.state.shadowsArray,Ye=fe.state.version,Ke=be.getParameters(U,fe.state,Oe,le,de),je=be.getProgramCacheKey(Ke),at=me.programs;me.environment=U.isMeshStandardMaterial?le.environment:null,me.fog=le.fog,me.envMap=(U.isMeshStandardMaterial?H:w).get(U.envMap||me.environment),at===void 0&&(U.addEventListener("dispose",Te),at=new Map,me.programs=at);let et=at.get(je);if(et!==void 0){if(me.currentProgram===et&&me.lightsStateVersion===Ye)return Su(U,Ke),et}else Ke.uniforms=be.getUniforms(U),U.onBuild(de,Ke,v),U.onBeforeCompile(Ke,v),et=be.acquireProgram(Ke,je),at.set(je,et),me.uniforms=Ke.uniforms;let st=me.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(st.clippingPlanes=Ae.uniform),Su(U,Ke),me.needsLights=xp(U),me.lightsStateVersion=Ye,me.needsLights&&(st.ambientLightColor.value=fe.state.ambient,st.lightProbe.value=fe.state.probe,st.directionalLights.value=fe.state.directional,st.directionalLightShadows.value=fe.state.directionalShadow,st.spotLights.value=fe.state.spot,st.spotLightShadows.value=fe.state.spotShadow,st.rectAreaLights.value=fe.state.rectArea,st.ltc_1.value=fe.state.rectAreaLTC1,st.ltc_2.value=fe.state.rectAreaLTC2,st.pointLights.value=fe.state.point,st.pointLightShadows.value=fe.state.pointShadow,st.hemisphereLights.value=fe.state.hemi,st.directionalShadowMap.value=fe.state.directionalShadowMap,st.directionalShadowMatrix.value=fe.state.directionalShadowMatrix,st.spotShadowMap.value=fe.state.spotShadowMap,st.spotLightMatrix.value=fe.state.spotLightMatrix,st.spotLightMap.value=fe.state.spotLightMap,st.pointShadowMap.value=fe.state.pointShadowMap,st.pointShadowMatrix.value=fe.state.pointShadowMatrix),me.currentProgram=et,me.uniformsList=null,et}function Eu(U){if(U.uniformsList===null){let le=U.currentProgram.getUniforms();U.uniformsList=or.seqWithValue(le.seq,U.uniforms)}return U.uniformsList}function Su(U,le){let de=ee.get(U);de.outputColorSpace=le.outputColorSpace,de.batching=le.batching,de.instancing=le.instancing,de.instancingColor=le.instancingColor,de.skinning=le.skinning,de.morphTargets=le.morphTargets,de.morphNormals=le.morphNormals,de.morphColors=le.morphColors,de.morphTargetsCount=le.morphTargetsCount,de.numClippingPlanes=le.numClippingPlanes,de.numIntersection=le.numClipIntersection,de.vertexAlphas=le.vertexAlphas,de.vertexTangents=le.vertexTangents,de.toneMapping=le.toneMapping}function vp(U,le,de,me,fe){le.isScene!==!0&&(le=oe),b.resetTextureUnits();let Oe=le.fog,Ye=me.isMeshStandardMaterial?le.environment:null,Ke=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Xn,je=(me.isMeshStandardMaterial?H:w).get(me.envMap||Ye),at=me.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,et=!!de.attributes.tangent&&(!!me.normalMap||me.anisotropy>0),st=!!de.morphAttributes.position,It=!!de.morphAttributes.normal,bn=!!de.morphAttributes.color,Kt=si;me.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Kt=v.toneMapping);let mi=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,Ct=mi!==void 0?mi.length:0,ct=ee.get(me),il=m.state.lights;if(D===!0&&(C===!0||U!==Z)){let Dn=U===Z&&me.id===L;Ae.setState(me,U,Dn)}let Lt=!1;me.version===ct.__version?(ct.needsLights&&ct.lightsStateVersion!==il.state.version||ct.outputColorSpace!==Ke||fe.isBatchedMesh&&ct.batching===!1||!fe.isBatchedMesh&&ct.batching===!0||fe.isInstancedMesh&&ct.instancing===!1||!fe.isInstancedMesh&&ct.instancing===!0||fe.isSkinnedMesh&&ct.skinning===!1||!fe.isSkinnedMesh&&ct.skinning===!0||fe.isInstancedMesh&&ct.instancingColor===!0&&fe.instanceColor===null||fe.isInstancedMesh&&ct.instancingColor===!1&&fe.instanceColor!==null||ct.envMap!==je||me.fog===!0&&ct.fog!==Oe||ct.numClippingPlanes!==void 0&&(ct.numClippingPlanes!==Ae.numPlanes||ct.numIntersection!==Ae.numIntersection)||ct.vertexAlphas!==at||ct.vertexTangents!==et||ct.morphTargets!==st||ct.morphNormals!==It||ct.morphColors!==bn||ct.toneMapping!==Kt||ne.isWebGL2===!0&&ct.morphTargetsCount!==Ct)&&(Lt=!0):(Lt=!0,ct.__version=me.version);let as=ct.currentProgram;Lt===!0&&(as=yo(me,le,fe));let Tu=!1,Cr=!1,sl=!1,rn=as.getUniforms(),ls=ct.uniforms;if(P.useProgram(as.program)&&(Tu=!0,Cr=!0,sl=!0),me.id!==L&&(L=me.id,Cr=!0),Tu||Z!==U){rn.setValue(A,"projectionMatrix",U.projectionMatrix),rn.setValue(A,"viewMatrix",U.matrixWorldInverse);let Dn=rn.map.cameraPosition;Dn!==void 0&&Dn.setValue(A,q.setFromMatrixPosition(U.matrixWorld)),ne.logarithmicDepthBuffer&&rn.setValue(A,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(me.isMeshPhongMaterial||me.isMeshToonMaterial||me.isMeshLambertMaterial||me.isMeshBasicMaterial||me.isMeshStandardMaterial||me.isShaderMaterial)&&rn.setValue(A,"isOrthographic",U.isOrthographicCamera===!0),Z!==U&&(Z=U,Cr=!0,sl=!0)}if(fe.isSkinnedMesh){rn.setOptional(A,fe,"bindMatrix"),rn.setOptional(A,fe,"bindMatrixInverse");let Dn=fe.skeleton;Dn&&(ne.floatVertexTextures?(Dn.boneTexture===null&&Dn.computeBoneTexture(),rn.setValue(A,"boneTexture",Dn.boneTexture,b)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}fe.isBatchedMesh&&(rn.setOptional(A,fe,"batchingTexture"),rn.setValue(A,"batchingTexture",fe._matricesTexture,b));let rl=de.morphAttributes;if((rl.position!==void 0||rl.normal!==void 0||rl.color!==void 0&&ne.isWebGL2===!0)&&Le.update(fe,de,as),(Cr||ct.receiveShadow!==fe.receiveShadow)&&(ct.receiveShadow=fe.receiveShadow,rn.setValue(A,"receiveShadow",fe.receiveShadow)),me.isMeshGouraudMaterial&&me.envMap!==null&&(ls.envMap.value=je,ls.flipEnvMap.value=je.isCubeTexture&&je.isRenderTargetTexture===!1?-1:1),Cr&&(rn.setValue(A,"toneMappingExposure",v.toneMappingExposure),ct.needsLights&&gp(ls,sl),Oe&&me.fog===!0&&we.refreshFogUniforms(ls,Oe),we.refreshMaterialUniforms(ls,me,K,V,z),or.upload(A,Eu(ct),ls,b)),me.isShaderMaterial&&me.uniformsNeedUpdate===!0&&(or.upload(A,Eu(ct),ls,b),me.uniformsNeedUpdate=!1),me.isSpriteMaterial&&rn.setValue(A,"center",fe.center),rn.setValue(A,"modelViewMatrix",fe.modelViewMatrix),rn.setValue(A,"normalMatrix",fe.normalMatrix),rn.setValue(A,"modelMatrix",fe.matrixWorld),me.isShaderMaterial||me.isRawShaderMaterial){let Dn=me.uniformsGroups;for(let ol=0,yp=Dn.length;ol<yp;ol++)if(ne.isWebGL2){let Au=Dn[ol];Ie.update(Au,as),Ie.bind(Au,as)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return as}function gp(U,le){U.ambientLightColor.needsUpdate=le,U.lightProbe.needsUpdate=le,U.directionalLights.needsUpdate=le,U.directionalLightShadows.needsUpdate=le,U.pointLights.needsUpdate=le,U.pointLightShadows.needsUpdate=le,U.spotLights.needsUpdate=le,U.spotLightShadows.needsUpdate=le,U.rectAreaLights.needsUpdate=le,U.hemisphereLights.needsUpdate=le}function xp(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(U,le,de){ee.get(U.texture).__webglTexture=le,ee.get(U.depthTexture).__webglTexture=de;let me=ee.get(U);me.__hasExternalTextures=!0,me.__hasExternalTextures&&(me.__autoAllocateDepthBuffer=de===void 0,me.__autoAllocateDepthBuffer||W.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),me.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(U,le){let de=ee.get(U);de.__webglFramebuffer=le,de.__useDefaultFramebuffer=le===void 0},this.setRenderTarget=function(U,le=0,de=0){T=U,S=le,E=de;let me=!0,fe=null,Oe=!1,Ye=!1;if(U){let je=ee.get(U);je.__useDefaultFramebuffer!==void 0?(P.bindFramebuffer(A.FRAMEBUFFER,null),me=!1):je.__webglFramebuffer===void 0?b.setupRenderTarget(U):je.__hasExternalTextures&&b.rebindTextures(U,ee.get(U.texture).__webglTexture,ee.get(U.depthTexture).__webglTexture);let at=U.texture;(at.isData3DTexture||at.isDataArrayTexture||at.isCompressedArrayTexture)&&(Ye=!0);let et=ee.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(et[le])?fe=et[le][de]:fe=et[le],Oe=!0):ne.isWebGL2&&U.samples>0&&b.useMultisampledRTT(U)===!1?fe=ee.get(U).__webglMultisampledFramebuffer:Array.isArray(et)?fe=et[de]:fe=et,M.copy(U.viewport),R.copy(U.scissor),k=U.scissorTest}else M.copy(he).multiplyScalar(K).floor(),R.copy(Y).multiplyScalar(K).floor(),k=te;if(P.bindFramebuffer(A.FRAMEBUFFER,fe)&&ne.drawBuffers&&me&&P.drawBuffers(U,fe),P.viewport(M),P.scissor(R),P.setScissorTest(k),Oe){let je=ee.get(U.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+le,je.__webglTexture,de)}else if(Ye){let je=ee.get(U.texture),at=le||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,je.__webglTexture,de||0,at)}L=-1},this.readRenderTargetPixels=function(U,le,de,me,fe,Oe,Ye){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ke=ee.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ye!==void 0&&(Ke=Ke[Ye]),Ke){P.bindFramebuffer(A.FRAMEBUFFER,Ke);try{let je=U.texture,at=je.format,et=je.type;if(at!==qn&&Me.convert(at)!==A.getParameter(A.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let st=et===Tn&&(W.has("EXT_color_buffer_half_float")||ne.isWebGL2&&W.has("EXT_color_buffer_float"));if(et!==$i&&Me.convert(et)!==A.getParameter(A.IMPLEMENTATION_COLOR_READ_TYPE)&&!(et===Ei&&(ne.isWebGL2||W.has("OES_texture_float")||W.has("WEBGL_color_buffer_float")))&&!st){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}le>=0&&le<=U.width-me&&de>=0&&de<=U.height-fe&&A.readPixels(le,de,me,fe,Me.convert(at),Me.convert(et),Oe)}finally{let je=T!==null?ee.get(T).__webglFramebuffer:null;P.bindFramebuffer(A.FRAMEBUFFER,je)}}},this.copyFramebufferToTexture=function(U,le,de=0){let me=Math.pow(2,-de),fe=Math.floor(le.image.width*me),Oe=Math.floor(le.image.height*me);b.setTexture2D(le,0),A.copyTexSubImage2D(A.TEXTURE_2D,de,0,0,U.x,U.y,fe,Oe),P.unbindTexture()},this.copyTextureToTexture=function(U,le,de,me=0){let fe=le.image.width,Oe=le.image.height,Ye=Me.convert(de.format),Ke=Me.convert(de.type);b.setTexture2D(de,0),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,de.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,de.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,de.unpackAlignment),le.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,me,U.x,U.y,fe,Oe,Ye,Ke,le.image.data):le.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,me,U.x,U.y,le.mipmaps[0].width,le.mipmaps[0].height,Ye,le.mipmaps[0].data):A.texSubImage2D(A.TEXTURE_2D,me,U.x,U.y,Ye,Ke,le.image),me===0&&de.generateMipmaps&&A.generateMipmap(A.TEXTURE_2D),P.unbindTexture()},this.copyTextureToTexture3D=function(U,le,de,me,fe=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Oe=U.max.x-U.min.x+1,Ye=U.max.y-U.min.y+1,Ke=U.max.z-U.min.z+1,je=Me.convert(me.format),at=Me.convert(me.type),et;if(me.isData3DTexture)b.setTexture3D(me,0),et=A.TEXTURE_3D;else if(me.isDataArrayTexture||me.isCompressedArrayTexture)b.setTexture2DArray(me,0),et=A.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,me.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,me.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,me.unpackAlignment);let st=A.getParameter(A.UNPACK_ROW_LENGTH),It=A.getParameter(A.UNPACK_IMAGE_HEIGHT),bn=A.getParameter(A.UNPACK_SKIP_PIXELS),Kt=A.getParameter(A.UNPACK_SKIP_ROWS),mi=A.getParameter(A.UNPACK_SKIP_IMAGES),Ct=de.isCompressedTexture?de.mipmaps[fe]:de.image;A.pixelStorei(A.UNPACK_ROW_LENGTH,Ct.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Ct.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,U.min.x),A.pixelStorei(A.UNPACK_SKIP_ROWS,U.min.y),A.pixelStorei(A.UNPACK_SKIP_IMAGES,U.min.z),de.isDataTexture||de.isData3DTexture?A.texSubImage3D(et,fe,le.x,le.y,le.z,Oe,Ye,Ke,je,at,Ct.data):de.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),A.compressedTexSubImage3D(et,fe,le.x,le.y,le.z,Oe,Ye,Ke,je,Ct.data)):A.texSubImage3D(et,fe,le.x,le.y,le.z,Oe,Ye,Ke,je,at,Ct),A.pixelStorei(A.UNPACK_ROW_LENGTH,st),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,It),A.pixelStorei(A.UNPACK_SKIP_PIXELS,bn),A.pixelStorei(A.UNPACK_SKIP_ROWS,Kt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,mi),fe===0&&me.generateMipmaps&&A.generateMipmap(et),P.unbindTexture()},this.initTexture=function(U){U.isCubeTexture?b.setTextureCube(U,0):U.isData3DTexture?b.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?b.setTexture2DArray(U,0):b.setTexture2D(U,0),P.unbindTexture()},this.resetState=function(){S=0,E=0,T=null,P.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Ic?"display-p3":"srgb",t.unpackColorSpace=Mt.workingColorSpace===Aa?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ht?gs:Mf}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===gs?Ht:Xn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},rc=class extends ys{};rc.prototype.isWebGL1Renderer=!0;var Mn=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var es=class extends zt{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Bt,u=Bt,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wt=class extends en{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},js=new ft,Kh=new ft,Ho=[],jh=new An,wx=new ft,Fr=new Ge,zr=new Ri,dr=class extends Ge{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wt(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,wx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new An),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,js),jh.copy(e.boundingBox).applyMatrix4(js),this.boundingBox.union(jh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ri),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,js),zr.copy(e.boundingSphere).applyMatrix4(js),this.boundingSphere.union(zr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Fr.geometry=this.geometry,Fr.material=this.material,Fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(i),e.ray.intersectsSphere(zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,js),Kh.multiplyMatrices(i,js),Fr.matrixWorld=Kh,Fr.raycast(e,Ho);for(let a=0,o=Ho.length;a<o;a++){let l=Ho[a];l.instanceId=r,l.object=this,t.push(l)}Ho.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new wt(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var oc=class extends Qi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Jh=new I,Qh=new I,ef=new ft,zl=new ur,Vo=new Ri,ac=class extends Rn{constructor(e=new tt,t=new oc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Jh.fromBufferAttribute(t,s-1),Qh.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Jh.distanceTo(Qh);e.setAttribute("lineDistance",new Ee(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Vo.copy(i.boundingSphere),Vo.applyMatrix4(s),Vo.radius+=r,e.ray.intersectsSphere(Vo)===!1)return;ef.copy(s).invert(),zl.copy(e.ray).applyMatrix4(ef);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new I,u=new I,h=new I,d=new I,p=this.isLineSegments?2:1,g=i.index,m=i.attributes.position;if(g!==null){let f=Math.max(0,a.start),x=Math.min(g.count,a.start+a.count);for(let v=f,y=x-1;v<y;v+=p){let S=g.getX(v),E=g.getX(v+1);if(c.fromBufferAttribute(m,S),u.fromBufferAttribute(m,E),zl.distanceSqToSegment(c,u,d,h)>l)continue;d.applyMatrix4(this.matrixWorld);let L=e.ray.origin.distanceTo(d);L<e.near||L>e.far||t.push({distance:L,point:h.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{let f=Math.max(0,a.start),x=Math.min(m.count,a.start+a.count);for(let v=f,y=x-1;v<y;v+=p){if(c.fromBufferAttribute(m,v),u.fromBufferAttribute(m,v+1),zl.distanceSqToSegment(c,u,d,h)>l)continue;d.applyMatrix4(this.matrixWorld);let E=e.ray.origin.distanceTo(d);E<e.near||E>e.far||t.push({distance:E,point:h.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},tf=new I,nf=new I,pr=class extends ac{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)tf.fromBufferAttribute(t,s),nf.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+tf.distanceTo(nf);e.setAttribute("lineDistance",new Ee(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var lc=class extends Qi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sf=new ft,cc=new ur,Go=new Ri,Wo=new I,Ci=class extends Rn{constructor(e=new tt,t=new lc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Go.copy(i.boundingSphere),Go.applyMatrix4(s),Go.radius+=r,e.ray.intersectsSphere(Go)===!1)return;sf.copy(s).invert(),cc.copy(e.ray).applyMatrix4(sf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,_=p;g<_;g++){let m=c.getX(g);Wo.fromBufferAttribute(h,m),rf(Wo,m,l,s,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=d,_=p;g<_;g++)Wo.fromBufferAttribute(h,g),rf(Wo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function rf(n,e,t,i,s,r,a){let o=cc.distanceSqToPoint(n);if(o<t){let l=new I;cc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var pa=class extends zt{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:At,this.magFilter=r!==void 0?r:At,this.generateMipmaps=!1;let u=this;function h(){u.needsUpdate=!0,e.requestVideoFrameCallback(h)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(h)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}},ma=class extends zt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Bt,this.minFilter=Bt,this.generateMipmaps=!1,this.needsUpdate=!0}};var dn=class extends zt{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],d=i[s+1]-u,p=(a-u)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ye:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new I,s=[],r=[],a=[],o=new I,l=new ft;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Jt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Jt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Zr=class extends zn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new ye,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*h+this.aX,c=d*h+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},uc=class extends Zr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function zc(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,p*=u,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var qo=new I,Nl=new zc,Ol=new zc,kl=new zc,Pi=class extends zn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new I){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(qo.subVectors(s[0],s[1]).add(s[0]),c=qo);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(qo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=qo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),p),_=Math.pow(h.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(u),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Nl.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,_,m),Ol.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,_,m),kl.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(Nl.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Ol.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),kl.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return i.set(Nl.calc(l),Ol.calc(l),kl.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function of(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function bx(n,e){let t=1-n;return t*t*e}function Ex(n,e){return 2*(1-n)*n*e}function Sx(n,e){return n*n*e}function Br(n,e,t,i){return bx(n,e)+Ex(n,t)+Sx(n,i)}function Tx(n,e){let t=1-n;return t*t*t*e}function Ax(n,e){let t=1-n;return 3*t*t*n*e}function Rx(n,e){return 3*(1-n)*n*n*e}function Cx(n,e){return n*n*n*e}function Hr(n,e,t,i,s){return Tx(n,e)+Ax(n,t)+Rx(n,i)+Cx(n,s)}var va=class extends zn{constructor(e=new ye,t=new ye,i=new ye,s=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ye){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Hr(e,s.x,r.x,a.x,o.x),Hr(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hc=class extends zn{constructor(e=new I,t=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Hr(e,s.x,r.x,a.x,o.x),Hr(e,s.y,r.y,a.y,o.y),Hr(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ga=class extends zn{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fc=class extends zn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends zn{constructor(e=new ye,t=new ye,i=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ye){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Br(e,s.x,r.x,a.x),Br(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends zn{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Br(e,s.x,r.x,a.x),Br(e,s.y,r.y,a.y),Br(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(of(o,l.x,c.x,u.x,h.x),of(o,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ye().fromArray(s))}return this}},Ma=Object.freeze({__proto__:null,ArcCurve:uc,CatmullRomCurve3:Pi,CubicBezierCurve:va,CubicBezierCurve3:hc,EllipseCurve:Zr,LineCurve:ga,LineCurve3:fc,QuadraticBezierCurve:xa,QuadraticBezierCurve3:ya,SplineCurve:_a}),dc=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ma[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Ma[s.type]().fromJSON(s))}return this}},ts=class extends dc{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ga(this.currentPoint.clone(),new ye(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new xa(this.currentPoint.clone(),new ye(e,t),new ye(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new va(this.currentPoint.clone(),new ye(e,t),new ye(i,s),new ye(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new _a(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Zr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},pc=class n extends tt{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Jt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,h=new I,d=new ye,p=new I,g=new I,_=new I,m=0,f=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,f=e[x+1].y-e[x].y,p.x=f*1,p.y=-m,p.z=f*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[x+1].x-e[x].x,f=e[x+1].y-e[x].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(g)}for(let x=0;x<=t;x++){let v=i+x*u*s,y=Math.sin(v),S=Math.cos(v);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*y,h.y=e[E].y,h.z=e[E].x*S,a.push(h.x,h.y,h.z),d.x=x/t,d.y=E/(e.length-1),o.push(d.x,d.y);let T=l[3*E+0]*y,L=l[3*E+1],Z=l[3*E+0]*S;c.push(T,L,Z)}}for(let x=0;x<t;x++)for(let v=0;v<e.length-1;v++){let y=v+x*e.length,S=y,E=y+e.length,T=y+e.length+1,L=y+1;r.push(S,E,L),r.push(T,L,E)}this.setIndex(r),this.setAttribute("position",new Ee(a,3)),this.setAttribute("uv",new Ee(o,2)),this.setAttribute("normal",new Ee(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},wa=class n extends pc{constructor(e=1,t=1,i=4,s=8){let r=new ts;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}};var Yn=class n extends tt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],p=[],g=0,_=[],m=i/2,f=0;x(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Ee(h,3)),this.setAttribute("normal",new Ee(d,3)),this.setAttribute("uv",new Ee(p,2));function x(){let y=new I,S=new I,E=0,T=(t-e)/i;for(let L=0;L<=r;L++){let Z=[],M=L/r,R=M*(t-e)+e;for(let k=0;k<=s;k++){let X=k/s,F=X*l+o,O=Math.sin(F),V=Math.cos(F);S.x=R*O,S.y=-M*i+m,S.z=R*V,h.push(S.x,S.y,S.z),y.set(O,T,V).normalize(),d.push(y.x,y.y,y.z),p.push(X,1-M),Z.push(g++)}_.push(Z)}for(let L=0;L<s;L++)for(let Z=0;Z<r;Z++){let M=_[Z][L],R=_[Z+1][L],k=_[Z+1][L+1],X=_[Z][L+1];u.push(M,R,X),u.push(R,k,X),E+=6}c.addGroup(f,E,0),f+=E}function v(y){let S=g,E=new ye,T=new I,L=0,Z=y===!0?e:t,M=y===!0?1:-1;for(let k=1;k<=s;k++)h.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),g++;let R=g;for(let k=0;k<=s;k++){let F=k/s*l+o,O=Math.cos(F),V=Math.sin(F);T.x=Z*V,T.y=m*M,T.z=Z*O,h.push(T.x,T.y,T.z),d.push(0,M,0),E.x=O*.5+.5,E.y=V*.5*M+.5,p.push(E.x,E.y),g++}for(let k=0;k<s;k++){let X=S+k,F=R+k;y===!0?u.push(F,F+1,X):u.push(F+1,F,X),L+=3}c.addGroup(f,L,y===!0?1:2),f+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var mc=class n extends tt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new Ee(r,3)),this.setAttribute("normal",new Ee(r.slice(),3)),this.setAttribute("uv",new Ee(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let v=new I,y=new I,S=new I;for(let E=0;E<t.length;E+=3)p(t[E+0],v),p(t[E+1],y),p(t[E+2],S),l(v,y,S,x)}function l(x,v,y,S){let E=S+1,T=[];for(let L=0;L<=E;L++){T[L]=[];let Z=x.clone().lerp(y,L/E),M=v.clone().lerp(y,L/E),R=E-L;for(let k=0;k<=R;k++)k===0&&L===E?T[L][k]=Z:T[L][k]=Z.clone().lerp(M,k/R)}for(let L=0;L<E;L++)for(let Z=0;Z<2*(E-L)-1;Z++){let M=Math.floor(Z/2);Z%2===0?(d(T[L][M+1]),d(T[L+1][M]),d(T[L][M])):(d(T[L][M+1]),d(T[L+1][M+1]),d(T[L+1][M]))}}function c(x){let v=new I;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(x),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function u(){let x=new I;for(let v=0;v<r.length;v+=3){x.x=r[v+0],x.y=r[v+1],x.z=r[v+2];let y=m(x)/2/Math.PI+.5,S=f(x)/Math.PI+.5;a.push(y,1-S)}g(),h()}function h(){for(let x=0;x<a.length;x+=6){let v=a[x+0],y=a[x+2],S=a[x+4],E=Math.max(v,y,S),T=Math.min(v,y,S);E>.9&&T<.1&&(v<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),S<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function p(x,v){let y=x*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function g(){let x=new I,v=new I,y=new I,S=new I,E=new ye,T=new ye,L=new ye;for(let Z=0,M=0;Z<r.length;Z+=9,M+=6){x.set(r[Z+0],r[Z+1],r[Z+2]),v.set(r[Z+3],r[Z+4],r[Z+5]),y.set(r[Z+6],r[Z+7],r[Z+8]),E.set(a[M+0],a[M+1]),T.set(a[M+2],a[M+3]),L.set(a[M+4],a[M+5]),S.copy(x).add(v).add(y).divideScalar(3);let R=m(S);_(E,M+0,x,R),_(T,M+2,v,R),_(L,M+4,y,R)}}function _(x,v,y,S){S<0&&x.x===1&&(a[v]=x.x-1),y.x===0&&y.z===0&&(a[v]=S/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Li=class extends ts{constructor(e){super(e),this.uuid=Es(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new ts().fromJSON(s))}return this}},Px={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Df(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,u,h,d,p;if(i&&(r=Fx(n,e,r,t)),n.length>80*t){o=c=n[0],l=u=n[1];for(let g=t;g<s;g+=t)h=n[g],d=n[g+1],h<o&&(o=h),d<l&&(l=d),h>c&&(c=h),d>u&&(u=d);p=Math.max(c-o,u-l),p=p!==0?32767/p:0}return $r(r,a,t,o,l,p,0),a}};function Df(n,e,t,i,s){let r,a;if(s===Xx(n,e,t,i)>0)for(r=e;r<t;r+=i)a=af(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=af(r,n[r],n[r+1],a);return a&&Ca(a,a.next)&&(jr(a),a=a.next),a}function _s(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ca(t,t.next)||Pt(t.prev,t,t.next)===0)){if(jr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function $r(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Bx(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?Ix(n,i,s,r):Lx(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),jr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Dx(_s(n),e,t),$r(n,e,t,i,s,r,2)):a===2&&Ux(n,e,t,i,s,r):$r(_s(n),e,t,i,s,r,1);break}}}function Lx(n){let e=n.prev,t=n,i=n.next;if(Pt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=s<r?s<a?s:a:r<a?r:a,h=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=p&&nr(s,o,r,l,a,c,g.x,g.y)&&Pt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ix(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Pt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,g=u<h?u<d?u:d:h<d?h:d,_=o>l?o>c?o:c:l>c?l:c,m=u>h?u>d?u:d:h>d?h:d,f=vc(p,g,e,t,i),x=vc(_,m,e,t,i),v=n.prevZ,y=n.nextZ;for(;v&&v.z>=f&&y&&y.z<=x;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&nr(o,u,l,h,c,d,v.x,v.y)&&Pt(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=p&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&nr(o,u,l,h,c,d,y.x,y.y)&&Pt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=f;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&nr(o,u,l,h,c,d,v.x,v.y)&&Pt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=x;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&nr(o,u,l,h,c,d,y.x,y.y)&&Pt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Dx(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!Ca(s,r)&&Uf(s,i,i.next,r)&&Kr(s,r)&&Kr(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),jr(i),jr(i.next),i=n=r),i=i.next}while(i!==n);return _s(i)}function Ux(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Gx(a,o)){let l=Ff(a,o);a=_s(a,a.next),l=_s(l,l.next),$r(a,e,t,i,s,r,0),$r(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Fx(n,e,t,i){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Df(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(Vx(c));for(s.sort(zx),r=0;r<s.length;r++)t=Nx(s[r],t);return t}function zx(n,e){return n.x-e.x}function Nx(n,e){let t=Ox(n,e);if(!t)return e;let i=Ff(t,n);return _s(i,i.next),_s(t,t.next)}function Ox(n,e){let t=e,i=-1/0,s,r=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>i&&(i=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,u=1/0,h;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&nr(a<c?r:i,a,l,c,a<c?i:r,a,t.x,t.y)&&(h=Math.abs(a-t.y)/(r-t.x),Kr(t,n)&&(h<u||h===u&&(t.x>s.x||t.x===s.x&&kx(s,t)))&&(s=t,u=h)),t=t.next;while(t!==o);return s}function kx(n,e){return Pt(n.prev,n,e.prev)<0&&Pt(e.next,n,n.next)<0}function Bx(n,e,t,i){let s=n;do s.z===0&&(s.z=vc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Hx(s)}function Hx(n){let e,t,i,s,r,a,o,l,c=1;do{for(t=n,n=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(a>1);return n}function vc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Vx(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function nr(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Gx(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Wx(n,e)&&(Kr(n,e)&&Kr(e,n)&&qx(n,e)&&(Pt(n.prev,n,e.prev)||Pt(n,e.prev,e))||Ca(n,e)&&Pt(n.prev,n,n.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ca(n,e){return n.x===e.x&&n.y===e.y}function Uf(n,e,t,i){let s=Yo(Pt(n,e,t)),r=Yo(Pt(n,e,i)),a=Yo(Pt(t,i,n)),o=Yo(Pt(t,i,e));return!!(s!==r&&a!==o||s===0&&Xo(n,t,e)||r===0&&Xo(n,i,e)||a===0&&Xo(t,n,i)||o===0&&Xo(t,e,i))}function Xo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Yo(n){return n>0?1:n<0?-1:0}function Wx(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Uf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Kr(n,e){return Pt(n.prev,n,n.next)<0?Pt(n,e,n.next)>=0&&Pt(n,n.prev,e)>=0:Pt(n,e,n.prev)<0||Pt(n,n.next,e)<0}function qx(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Ff(n,e){let t=new gc(n.i,n.x,n.y),i=new gc(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function af(n,e,t,i){let s=new gc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function jr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function gc(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Xx(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Ki=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];lf(e),cf(i,e);let a=e.length;t.forEach(lf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,cf(i,t[l]);let o=Px.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function lf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function cf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var mr=class n extends tt{constructor(e=new Li([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ee(s,3)),this.setAttribute("uv",new Ee(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Yx,v,y=!1,S,E,T,L;f&&(v=f.getSpacedPoints(u),y=!0,d=!1,S=f.computeFrenetFrames(u,!1),E=new I,T=new I,L=new I),d||(m=0,p=0,g=0,_=0);let Z=o.extractPoints(c),M=Z.shape,R=Z.holes;if(!Ki.isClockWise(M)){M=M.reverse();for(let A=0,j=R.length;A<j;A++){let W=R[A];Ki.isClockWise(W)&&(R[A]=W.reverse())}}let X=Ki.triangulateShape(M,R),F=M;for(let A=0,j=R.length;A<j;A++){let W=R[A];M=M.concat(W)}function O(A,j,W){return j||console.error("THREE.ExtrudeGeometry: vec does not exist"),A.clone().addScaledVector(j,W)}let V=M.length,K=X.length;function J(A,j,W){let ne,P,$,ee=A.x-j.x,b=A.y-j.y,w=W.x-A.x,H=W.y-A.y,ue=ee*ee+b*b,pe=ee*H-b*w;if(Math.abs(pe)>Number.EPSILON){let ae=Math.sqrt(ue),be=Math.sqrt(w*w+H*H),we=j.x-b/ae,Pe=j.y+ee/ae,Ue=W.x-H/be,Ae=W.y+w/be,Q=((Ue-we)*H-(Ae-Pe)*w)/(ee*H-b*w);ne=we+ee*Q-A.x,P=Pe+b*Q-A.y;let _e=ne*ne+P*P;if(_e<=2)return new ye(ne,P);$=Math.sqrt(_e/2)}else{let ae=!1;ee>Number.EPSILON?w>Number.EPSILON&&(ae=!0):ee<-Number.EPSILON?w<-Number.EPSILON&&(ae=!0):Math.sign(b)===Math.sign(H)&&(ae=!0),ae?(ne=-b,P=ee,$=Math.sqrt(ue)):(ne=ee,P=b,$=Math.sqrt(ue/2))}return new ye(ne/$,P/$)}let se=[];for(let A=0,j=F.length,W=j-1,ne=A+1;A<j;A++,W++,ne++)W===j&&(W=0),ne===j&&(ne=0),se[A]=J(F[A],F[W],F[ne]);let he=[],Y,te=se.concat();for(let A=0,j=R.length;A<j;A++){let W=R[A];Y=[];for(let ne=0,P=W.length,$=P-1,ee=ne+1;ne<P;ne++,$++,ee++)$===P&&($=0),ee===P&&(ee=0),Y[ne]=J(W[ne],W[$],W[ee]);he.push(Y),te=te.concat(Y)}for(let A=0;A<m;A++){let j=A/m,W=p*Math.cos(j*Math.PI/2),ne=g*Math.sin(j*Math.PI/2)+_;for(let P=0,$=F.length;P<$;P++){let ee=O(F[P],se[P],ne);N(ee.x,ee.y,-W)}for(let P=0,$=R.length;P<$;P++){let ee=R[P];Y=he[P];for(let b=0,w=ee.length;b<w;b++){let H=O(ee[b],Y[b],ne);N(H.x,H.y,-W)}}}let ie=g+_;for(let A=0;A<V;A++){let j=d?O(M[A],te[A],ie):M[A];y?(T.copy(S.normals[0]).multiplyScalar(j.x),E.copy(S.binormals[0]).multiplyScalar(j.y),L.copy(v[0]).add(T).add(E),N(L.x,L.y,L.z)):N(j.x,j.y,0)}for(let A=1;A<=u;A++)for(let j=0;j<V;j++){let W=d?O(M[j],te[j],ie):M[j];y?(T.copy(S.normals[A]).multiplyScalar(W.x),E.copy(S.binormals[A]).multiplyScalar(W.y),L.copy(v[A]).add(T).add(E),N(L.x,L.y,L.z)):N(W.x,W.y,h/u*A)}for(let A=m-1;A>=0;A--){let j=A/m,W=p*Math.cos(j*Math.PI/2),ne=g*Math.sin(j*Math.PI/2)+_;for(let P=0,$=F.length;P<$;P++){let ee=O(F[P],se[P],ne);N(ee.x,ee.y,h+W)}for(let P=0,$=R.length;P<$;P++){let ee=R[P];Y=he[P];for(let b=0,w=ee.length;b<w;b++){let H=O(ee[b],Y[b],ne);y?N(H.x,H.y+v[u-1].y,v[u-1].x+W):N(H.x,H.y,h+W)}}}D(),C();function D(){let A=s.length/3;if(d){let j=0,W=V*j;for(let ne=0;ne<K;ne++){let P=X[ne];G(P[2]+W,P[1]+W,P[0]+W)}j=u+m*2,W=V*j;for(let ne=0;ne<K;ne++){let P=X[ne];G(P[0]+W,P[1]+W,P[2]+W)}}else{for(let j=0;j<K;j++){let W=X[j];G(W[2],W[1],W[0])}for(let j=0;j<K;j++){let W=X[j];G(W[0]+V*u,W[1]+V*u,W[2]+V*u)}}i.addGroup(A,s.length/3-A,0)}function C(){let A=s.length/3,j=0;z(F,j),j+=F.length;for(let W=0,ne=R.length;W<ne;W++){let P=R[W];z(P,j),j+=P.length}i.addGroup(A,s.length/3-A,1)}function z(A,j){let W=A.length;for(;--W>=0;){let ne=W,P=W-1;P<0&&(P=A.length-1);for(let $=0,ee=u+m*2;$<ee;$++){let b=V*$,w=V*($+1),H=j+ne+b,ue=j+P+b,pe=j+P+w,ae=j+ne+w;q(H,ue,pe,ae)}}}function N(A,j,W){l.push(A),l.push(j),l.push(W)}function G(A,j,W){oe(A),oe(j),oe(W);let ne=s.length/3,P=x.generateTopUV(i,s,ne-3,ne-2,ne-1);re(P[0]),re(P[1]),re(P[2])}function q(A,j,W,ne){oe(A),oe(j),oe(ne),oe(j),oe(W),oe(ne);let P=s.length/3,$=x.generateSideWallUV(i,s,P-6,P-3,P-2,P-1);re($[0]),re($[1]),re($[3]),re($[1]),re($[2]),re($[3])}function oe(A){s.push(l[A*3+0]),s.push(l[A*3+1]),s.push(l[A*3+2])}function re(A){r.push(A.x),r.push(A.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Zx(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ma[s.type]().fromJSON(s)),new n(i,e.options)}},Yx={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new ye(r,a),new ye(o,l),new ye(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],d=e[s*3],p=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],f=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ye(a,1-l),new ye(c,1-h),new ye(d,1-g),new ye(_,1-f)]:[new ye(o,1-l),new ye(u,1-h),new ye(p,1-g),new ye(m,1-f)]}};function Zx(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ba=class n extends mc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Ea=class n extends tt{constructor(e=new Li([new ye(0,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ee(s,3)),this.setAttribute("normal",new Ee(r,3)),this.setAttribute("uv",new Ee(a,2));function c(u){let h=s.length/3,d=u.extractPoints(t),p=d.shape,g=d.holes;Ki.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=g.length;m<f;m++){let x=g[m];Ki.isClockWise(x)===!0&&(g[m]=x.reverse())}let _=Ki.triangulateShape(p,g);for(let m=0,f=g.length;m<f;m++){let x=g[m];p=p.concat(x)}for(let m=0,f=p.length;m<f;m++){let x=p[m];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let m=0,f=_.length;m<f;m++){let x=_[m],v=x[0]+h,y=x[1]+h,S=x[2]+h;i.push(v,y,S),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return $x(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function $x(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var oi=class n extends tt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new I,d=new I,p=[],g=[],_=[],m=[];for(let f=0;f<=i;f++){let x=[],v=f/i,y=0;f===0&&a===0?y=.5/t:f===i&&l===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){let E=S/t;h.x=-e*Math.cos(s+E*r)*Math.sin(a+v*o),h.y=e*Math.cos(a+v*o),h.z=e*Math.sin(s+E*r)*Math.sin(a+v*o),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),m.push(E+y,1-v),x.push(c++)}u.push(x)}for(let f=0;f<i;f++)for(let x=0;x<t;x++){let v=u[f][x+1],y=u[f][x],S=u[f+1][x],E=u[f+1][x+1];(f!==0||a>0)&&p.push(v,y,E),(f!==i-1||l<Math.PI)&&p.push(y,S,E)}this.setIndex(p),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(_,3)),this.setAttribute("uv",new Ee(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vr=class n extends tt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],u=new I,h=new I,d=new I;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){let _=g/s*r,m=p/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){let _=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,x=(s+1)*p+g;a.push(_,m,x),a.push(m,f,x)}this.setIndex(a),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(l,3)),this.setAttribute("uv",new Ee(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ai=class n extends tt{constructor(e=new ya(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new ye,u=new I,h=[],d=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Ee(h,3)),this.setAttribute("normal",new Ee(d,3)),this.setAttribute("uv",new Ee(p,2));function _(){for(let v=0;v<t;v++)m(v);m(r===!1?t:0),x(),f()}function m(v){u=e.getPointAt(v/t,u);let y=a.normals[v],S=a.binormals[v];for(let E=0;E<=s;E++){let T=E/s*Math.PI*2,L=Math.sin(T),Z=-Math.cos(T);l.x=Z*y.x+L*S.x,l.y=Z*y.y+L*S.y,l.z=Z*y.z+L*S.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,h.push(o.x,o.y,o.z)}}function f(){for(let v=1;v<=t;v++)for(let y=1;y<=s;y++){let S=(s+1)*(v-1)+(y-1),E=(s+1)*v+(y-1),T=(s+1)*v+y,L=(s+1)*(v-1)+y;g.push(S,E,L),g.push(E,T,L)}}function x(){for(let v=0;v<=t;v++)for(let y=0;y<=s;y++)c.x=v/t,c.y=y/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Ma[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Zo(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Kx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var gr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xc=class extends gr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sh,endingEnd:sh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case rh:r=e,o=2*t-i;break;case oh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case rh:a=e,l=2*i-t;break;case oh:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),_=g*g,m=_*g,f=-d*m+2*d*_-d*g,x=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,v=(-1-p)*m+(1.5+p)*_+.5*g,y=p*m-p*_;for(let S=0;S!==o;++S)r[S]=f*a[u+S]+x*a[c+S]+v*a[l+S]+y*a[h+S];return r}},yc=class extends gr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},_c=class extends gr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Zn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zo(t,this.TimeBufferType),this.values=Zo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Zo(e.times,Array),values:Zo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new _c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case jo:t=this.InterpolantFactoryMethodDiscrete;break;case Jo:t=this.InterpolantFactoryMethodLinear;break;case dl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jo;case this.InterpolantFactoryMethodLinear:return Jo;case this.InterpolantFactoryMethodSmooth:return dl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Kx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===dl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*i,d=h-i,p=h+i;for(let g=0;g!==i;++g){let _=t[h+g];if(_!==t[d+g]||_!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let p=0;p!==i;++p)t[d+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=Jo;var Ms=class extends Zn{};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=jo;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Mc=class extends Zn{};Mc.prototype.ValueTypeName="color";var wc=class extends Zn{};wc.prototype.ValueTypeName="number";var bc=class extends gr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)pt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Jr=class extends Zn{InterpolantFactoryMethodLinear(e){return new bc(this.times,this.values,this.getValueSize(),e)}};Jr.prototype.ValueTypeName="quaternion";Jr.prototype.DefaultInterpolation=Jo;Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends Zn{};ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=jo;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Ec=class extends Zn{};Ec.prototype.ValueTypeName="vector";var Sc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}},jx=new Sc,Tc=class{constructor(e){this.manager=e!==void 0?e:jx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Tc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yt=class extends tt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Nc="\\[\\]\\.:\\/",Jx=new RegExp("["+Nc+"]","g"),Oc="[^"+Nc+"]",Qx="[^"+Nc.replace("\\.","")+"]",ey=/((?:WC+[\/:])*)/.source.replace("WC",Oc),ty=/(WCOD+)?/.source.replace("WCOD",Qx),ny=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oc),iy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oc),sy=new RegExp("^"+ey+ty+ny+iy+"$"),ry=["material","materials","bones","map"],Ac=class{constructor(e,t,i){let s=i||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jx,"")}static parseTrackName(e){let t=sy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ry.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=Ac;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var t2=new Float32Array(1);var Sa=class{constructor(e,t,i=0,s=1/0){this.ray=new ur(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,i=[]){return Rc(e,this,i,t),i.sort(uf),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Rc(e[s],this,i,t);return i.sort(uf),i}};function uf(n,e){return n.distance-e.distance}function Rc(n,e,t,i){if(n.layers.test(e.layers)&&n.raycast(e,t),i===!0){let s=n.children;for(let r=0,a=s.length;r<a;r++)Rc(s[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"161"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="161");var oy=new Yr(-1,1,1,-1,0,1),kc=class extends tt{constructor(){super(),this.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ee([0,2,0,0,2,0],2))}},ay=new kc,Cn=class{constructor(e){this._mesh=new Ge(ay,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,oy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var yr=n=>new He(n),ly=new I(.118,.262,-1).normalize(),ve={uTime:{value:0},uZoom:{value:0},uCam:{value:new I},uHillX:{value:5},uLow:{value:0},uRain:{value:0},uSnow:{value:0},uCloud:{value:0},uSun:{value:0},uDay:{value:0},uWarm:{value:0},uFrost:{value:0},uHeat:{value:0},uFlash:{value:0},uLit:{value:1},uPhase:{value:new ye(1,0)},uGreen:{value:new I(1,1,1)},uPtr:{value:new Qe(0,0,0,0)},uShock:{value:new Qe(0,0,-99,0)},uCalm:{value:0},uBlast:{value:[0,1,2,3].map(()=>new Qe(0,0,-99,0))},uBlastOn:{value:0},uSpark:{value:new Qe(0,0,-40,0)},cSpark:{value:new He(1,.62,.3)},uAmb:{value:new He(1,1,1)},cClk:{value:yr(8327705)},uNoise:{value:null},uMoon:{value:ly},cMoon:{value:yr(16771528)},cGlow:{value:yr(9413542)},cMist:{value:yr(4939880)},cZen:{value:yr(726300)},cInk:{value:yr(857369)}};function Nf(){let e=new Uint8Array(262144),t=7,i=()=>(t=t*16807%2147483647)/2147483647;for(let r=0;r<e.length;r++)e[r]=i()*255;let s=new es(e,256,256);return s.wrapS=s.wrapT=Vr,s.magFilter=s.minFilter=At,s.needsUpdate=!0,s}var zf=`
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
`,pn=(n,e,t=ve.uHillX.value)=>{let i=(s,r,a)=>(a=Math.min(1,Math.max(0,(a-s)/(r-s))),a*a*(3-2*a));return .22*Math.sin(n*.35+1.3)*Math.cos(e*.3)+.1*Math.sin(n*.9+e*.7)+2.4*i(-14,-62,e)+4.3*Math.exp(-((n-t)**2/190+(e+42)**2/150))};function vt(n){let e=!!n.transparent,t=n.blending===fn,i=new nt({...n,uniforms:{...n.uniforms||{}},vertexShader:zf+n.vertexShader,fragmentShader:zf+n.fragmentShader.replace(/}\s*$/," vec4 q_=gl_FragColor; gl_FragColor=(q_.r>=0.&&q_.g>=0.&&q_.b>=0.&&q_.a>=0.)?min(q_,vec4(40.)):vec4(0.);"+(e?"":" gl_FragColor.a=clamp(35./(700.-gl_FragCoord.z*699.95)/60.,0.,1.);")+" }")});return e&&(i.blending=tn,i.blendSrc=xs,i.blendDst=t?Rt:Ai,i.blendSrcAlpha=bs,i.blendDstAlpha=Rt),Object.assign(i.uniforms,ve),i}var $n=n=>()=>(n=n*16807%2147483647)/2147483647;function Qr(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new tt,c=0;for(let u=0;u<n.length;++u){let h=n[u],d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.morphAttributes[p])}if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,h=[];for(let d=0;d<n.length;++d){let p=n[d].index;for(let g=0;g<p.count;++g)h.push(p.getX(g)+u);u+=n[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Of(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let p=[];for(let _=0;_<a[u].length;++_)p.push(a[u][_][d]);let g=Of(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function Of(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new en(a,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let d=0,p=u.count;d<p;d++)for(let g=0;g<t;g++){let _=u.getComponent(d,g);o.setComponent(d+h,g,_)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var Bc=(n,e,t)=>{let i=new tt;return i.setAttribute("position",new Ee(n,3)),i.setAttribute("g",new Ee(e,4)),i.setIndex(t),i.computeVertexNormals(),i.toNonIndexed()};function eo(n,e,t,i,s=0,r=44){let a=[],o=[],l=[],c=n.length;return n.forEach(([h,d],p)=>{for(let g=0;g<=r;g++){let _=Math.PI/2+(g/r-.5)*Math.PI*2,m=i?0:.0035*Math.sin(_*7+d*1.3+t)+.0025*Math.sin(_*13-d*2.1);if(a.push(e+Math.cos(_)*(h+m)-s*(d-2.85),d,Math.sin(_)*(h+m)),o.push(d,(g/r-.5)*Math.PI*2*n[0][0],t,i),p<c-1&&g<r){let f=p*(r+1)+g;l.push(f,f+r+1,f+1,f+1,f+r+1,f+r+2)}}}),Bc(a,o,l)}function Ss({L:n,h:e,d:t,x:i=0,y:s=0,z:r=0,up:a=0,seed:o=0,kind:l=0,n:c=1,b:u=.018,flare:h=0,roof:d=0,stand:p=!1}){let g=e/2,_=t/2,m=d?[[_,-g],[_,-g+.05],[0,g],[-_,-g+.05],[-_,-g]]:[[_,-g+u],[_,g-u],[_-u,g],[-_+u,g],[-_,g-u],[-_,-g+u],[-_+u,-g],[_-u,-g]],f=[],x=0,v=(y,S)=>{let E=y*n/2+Math.sign(y)*Math.pow(Math.abs(y),8)*h*S[1]/g,T=S[1]+a*Math.pow(Math.abs(y),2.6);return p?[i+S[1],s+E,r+S[0]]:[i+E,s+T,r+S[0]]};m.forEach((y,S)=>{let E=m[(S+1)%m.length],T=[],L=[],Z=[],M=Math.hypot(E[0]-y[0],E[1]-y[1]);for(let R=0;R<=c;R++){let k=R/c*2-1;if(T.push(...v(k,y),...v(k,E)),L.push(k*n/2,x,o,l,k*n/2,x+M,o,l),R<c){let X=R*2;p?Z.push(X,X+1,X+2,X+1,X+3,X+2):Z.push(X,X+2,X+1,X+1,X+2,X+3)}}x+=M,f.push(Bc(T,L,Z))});for(let y of[-1,1]){let S=[],E=[],T=[];m.forEach(L=>{S.push(...v(y,L)),E.push(L[0],L[1],o,l===3?3:5)});for(let L=1;L<m.length-1;L++)y>0!==p?T.push(0,L+1,L):T.push(0,L,L+1);f.push(Bc(S,E,T))}return f}function kf(){let n=[],e=[];for(let t=0;t<=22;t++){let i=t/22;e.push([.262-.05*i+.008*Math.sin(i*3.14),.2+i*5.2])}for(let t of[-1,1]){let i=t*2.15,s=t*.035;n.push(eo(e,i,t*3.7+9,0,s),eo([[.284,.24],[.29,.27],[.283,.98],[.274,1],[.256,1]],i,t+20,1,s),eo([[.292,.86],[.3,.865],[.3,.905],[.29,.91]],i,t+30,1,s)),n.push(eo([[.5,-.1],[.5,.06],[.47,.15],[.4,.22],[.31,.255],[.2,.26]],t*2.245,t+2,2),eo([[.215,5.3],[.3,5.33],[.315,5.36],[.315,5.41],[.29,5.44],[.1,5.44]],i,t+5,0,s));for(let r of[-1,1])n.push(...Ss({L:.2,h:.075,d:.25,x:t*2.09+r*.31,y:4.735,seed:t*2+r*.7+40,flare:-r*0}),...Ss({L:.17,h:.05,d:.24,x:t*2.09+r*.3,y:4.375,seed:t*3+r+50}))}return n.push(...Ss({L:5.95,h:.3,d:.2,y:4.55,seed:1.3,n:4}),...Ss({L:.72,h:.34,d:.17,y:5.07,seed:4.1,stand:!0})),n.push(...Ss({L:6.5,h:.3,d:.38,y:5.59,up:.3,seed:6.6,n:36,flare:.07,b:.022}),...Ss({L:7,h:.17,d:.5,y:5.83,up:.345,seed:8.2,n:36,flare:.06}),...Ss({L:7.22,h:.2,d:.68,y:6.01,up:.36,seed:11,n:36,flare:.05,kind:3,roof:1})),Qr(n)}function Bf(){let n=t=>new I(t*2.02,4.2-.42*(1-t*t),.2),e=[];for(let t=0;t<3;t++){let i=[];for(let s=0;s<=110;s++){let r=s/55-1,a=r*31+t*2.0944,o=.046*(1.12-.35*Math.abs(r)),l=n(r);i.push(l.add(new I(0,Math.sin(a)*o,Math.cos(a)*o)))}e.push(new ai(new Pi(i),220,.047,7))}return Qr(e)}var Pa=(()=>{let n=new Image,e=new zt(n);return e.colorSpace=Gt,e.generateMipmaps=!0,n.onload=()=>{e.needsUpdate=!0},n.src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAADQCAAAAADdOTuRAAAOm0lEQVR4Xu1beXhURRKvOZKQSUgiSQiQcEREiAorK0YOAVkERAE/8AB1UURARAEVFPHCXeVSObxAREQQURAQZEVX5ZAgq4Qb5EgwQggRyEXIPZlJ+3VVv5n33rz35j0w/+w3vz8g87q7qqu7urq6uhoghBBCCOGvwg+M1a5u/VdR08BSxhgre7j+OIzlDBhbHlFfLFrWEYefEuuLw2ZiwLKvrCcOwwUDdrZz/XBwVUgc3A9a4mA3WbvyG6liWCOTTQhmGcAXPrInLDEwjahKaYysTYJpCSp+lPpy1nSnLA0RHBV0vXn1xMAt6B70WGLg1K4d2dt95vdKRVlz8WsV/z+8VevWqS1aJMTF1BZmbV9zRJ+nTbvIdrQtsNxjx3NycnKqeJWoLsuaUVVWVOSMaqycu41j8y2JBQBPSDrD6vJ3Z2SeErZID9mNrTKI/kOXmCZWWGUAQ60xqGtjmcNGSxzKRusw0JlkAIjJ6KDfqerymlp3rbu21n2xuLgo/7cTuqtPnwEkZ6QGcli/K/dUbmm51/SAGDCAxPVdoWTHzkPnClzxU29Hkuda1pgmbQIRT/VwUDXbKZqRF0y0uiR0J/qVyr3AFtXIaAQQOqZCjcfpwzfFAM6Epk2aNklOTm4aG2WDmrxjG74sNOi0bg/Cmsfba901FZWVTlfKjYuoXnUVczUIoOZd8Iz1mXm72soy2Bh0pALQ5pwVBuyf1mc27XcrHH7WZaA7yUfT191s3K3yQrfHW1vrri0/f2q/blWDwQtfohLcW1FaeL7g3MWyu7oBjPys2vqwqGD7gDF2fsU6Dw3W177iVmWMFVlzLrQRtnRhPwf8jTabcpll+jdfdMOlRi27xusQMIf1JMAkqm1r2KzVVd3c/MuyjvGRriY93yxjrHD79L7RmuSMFdjusDuGLaGG61ikKy4uLkbXk/L89NnKsgAmWgzim7dISUlulhDfKMqcjD4UvT5HbciVDJo/0jSlVUurZOX4ecgfRp1yFVlZXZo4nqBkoBzRyueN2JvC1Sr1Vc/BjOeMpt39695DeacLaqpsERGL+iLDrKmuhjExsbGxMTENGzZ0nR+zIUg/emdpSP7DQ71H5jDG3pY1Timhik/KCdpNHEOd4wqp5YU1T6Tj+ZgV8XFN5QZ8vmxIB9ACdHcxNXRypB5kdQdn93ACtKtFGqOwdAH/c02Yv+Zr1JGCtpY52FqJVfkqUviKCDyAPzaE+8g5thKHUymWORBs927n7fOF4nUkcrLdq0kBfcpqdWkc7l6EzfuL1i2JGhvqp/ag+HTmukvisA+bvy+1jRHUuCrFio9SAKC43yVw6IQES3yukE2cEb6I7rqZZS0dwBWqvdgrmHearhHUBbnXLwJAZJteD06d97lXiCBwaqIDgEaR4ztxAjKNx0XDqpIqJWE/tsZBolhufLXIJscEnqX+HtIjjvjeBhNkFVZeYYIwwf4xtXvX6R8DDXh7geOA7HteH7McnqRWPzgBhvymI0TVj1O4/t8iL677QNIvCdq203Y6mVc4kV7C/eN+fa5NiY+010aRE5V5sqqy4MyZnCxxIl87RN7t/HHBzCnHPdirC+2UAu+mvt6gGobUGqWIq5OCjtNQtHGe21QVDxKhhur26mkqCrbqRpICPaUmtIcYiEOPHy3RiZEhK6CKAhNoxX4YICiaPsZwJvw2FQDeV6uBYhNS43mqvUVm+AU2UEkSQPzDJccXjewgdTSpTMWhKk1fi2ZNwbKszlyBwBabEB8fGxsbGxfXICxdBCRKWSwpX8WujC/Rr54yS9XNAzfpnHlsuG0xdv4quOdo9uliyZbp4xhXUvsmdYXZ2prkXEEVizoAhB01ICvHGgdAnLqy+2otDmFrqWFxR17aU2U9dfE6ACTsUhW/p8EgbB1VKrmRCmfq05ShdCFuqdHLlbWlM4/MVIStGox0c/uLCJnjI1mQ92IeS47jxdULfy2qDI+MjE6MdtSU52f/Uiv6etsCeWzjcHuVCI1ezKcubG7iV7HxtKufWPEo1zuyzPpRTeeIY34p5ivpO14rp7Kq5xRbX4Nbxo/rL51fxpECaOsHwtZjMbnP5S+pXLy2u2nb2mR0jTIaqwSJatpvmLxy7xEtP+aKjpPXdjfoHcAIEtKwTgD85+SSkn1BmloPSFiJvnP9sdZ3ghVvBiO0YD6aZpkBhZoDD5KGsCJBeX0zuIgM6F/TsCJBKVKV7hFMwgqDkjpOVD9yc/k4zdfZ3y+fji6+YowFW41qWBki2AwAr9ajAJDsYTPqkz7AKwPrl34IIYQQQgghhBDC/zE0g4Ip0Vn9usQf+eJ8fQk+y4N+dPkYXQbW8rwCQGFxxthUHQ4JF/ZMjLkc8UTwjDEKfwUg+gJjF+ddRtYgv88lBIQeCXN5WekU4+iiEUTyJGPvatdKpWDVd+aj4Wr8V0igdy39CZUfCojSmsUzRGCXXn0pnrzSLEEVXGeJAcXAtPC2EPHeS+Mgrj8O6F9sJonMwfxLGiSbuNCknB9I8kfZ/HhPiDDuUkToSo2l7MN9LP/pgEhzZ8EA8+6sgrTUK24KXPzHty4VEdsF4rDFmLjmOfl6uv78eA+1reRhln6LVYQkDaMYjDXQDVGpb+Qz8fcDKiILSYK3rEsQfie2edkXIaUIzjyVCT1NlI8ZM9DCAOzZfp+hGSOmU3VlMZ4+/8O6BHijV/eYFJxLly7aC5SkKIQHxy1LkIK3Sj4rF5crBFinWnWj8Lv5AFj/9uKODSfvtG+BiisFtketpxQI1rVWaqRzvcmcMzCuN94RDZLKB4v+n8GrOzkolL3O7AiFdaMbei/amPVSs8Yi16tK3CnIQMF4C+Y0UXate5MgZPtaCHBfYEcfxaK1QSSQ5XgVbPJfSr7T9wI2nCjM3YzPAulQFi4m27s6tUttFOUuz8vek2vA0D76vOgvY9mYBtBJZNt9p2VRKEuhelLXiTso/QKR85YkvRZi5/mqlt8HkCbSGk6rMm7AeWXv0bN0M153DzXIj0mTNmPGnmqVR51y+zbmsNa9R/5r2baTwa7XdqUbDNSgE5K00oChc9Tn2SXbcs1efDHPCwbhzAbTlberO3jdG4PkRTNvsTK3YLXiOlWF6/7nnzRWxvUkMlv2RYGaXYunDLu5bSM7LFEWLDPSX/vL/g7jPWgLZeO6nc8P6rcDvy300ZmirCOS2/QwWHIe93tmcmG7jvUnNu15GnM0KO3En7R1l5JBsOS+9iex/icwne3HHbShlMfChBLSDbw/C7iDjEHejOHB/NYk1NEt4eA8yYrw+iucx8Y5hINBSub38CMlHatc9VDgbbcajm24LPkuOZex6mG8PEI4pJFYOZa4yTI6pQxVU/Hz6bxxBeaOD2KM1d2NRFcjTUqf4vadMbbAP9bfCAnNvAXqg+JS75BSFfLi+aGM4aUsPCzIlU6WDOZ8+kI3McZIxvH9hCrdgM128Kl9B/8k72Kxb073igQP4dCaeCMShiqeI05hw4jSrQDwBv5FW+sRHwNWdg9+6UtfsoJ1X3SuTkr5/Zbafc6vP/AvTLZMoaVIy6Xuaf4plSoeCMrgOayHS7T1hE+Pi57y9PCX8G9M7RZeUQ+RFM/Xm5OM7KFgDGivPRNr7zbzsH8YGGsD8Ar+xklFNWZboZ+oMgIAiJm2o5Q4bjS5okmUfchO7L0op84Y6y0NEa/WjkZoGAhHllVfAyI35aSmBJmMeTb2AhilToTxYwjADPzFCbyLfxVHAFwhclQz7bASP2qn2sf8yMtytqh6LccQgNkSgyaUAoBOpTgvsmHi3ObR3jCj9urSPkNJWN0B5kgMRD4OegaRYmc9DNOIBC3EALQs1uBQumXW4GZoLBhrBvChYNCRfINtRETyvm8Sr4P0TMUdyl3Ru2/hiGvEzspzoHg2B6WOQIRIjhOeu1NsFXMFp056ekpKyOHJfHOgXFD7M1vquI0k71JYDPa9ROh+anXwEfqfcnU1YEPVcP808zaNs28S39cop468Xna2qUTDRntPLfnbXHd1ZfAyZvQ+lY4KtGDPdvVTuZMoi6Oz0cm50xuzr1JyF84pwilzEXf7s6wA4GdkQPmjmH9pHmd3+L20NkQAcVDxkOlWmWhsrnnqAHCS1a2QHpvd7iPv2ap6eiFfoUEcFo5x1/o6wYXP70k/JyKD6lWL+zjUTkkXPskYSmTs0+ASbGLbpIRDtC9u0jwyQNq5jOP3LU/7nBis0WSQLH+fMJExr4gHTsY2F9EooL1iei/PQAqTiTRqFR7yZPgOftCOE5qDNa6nXm0HAAdZuOt1R4D2CJ1zYfhZxpb7FhhuHROQknB703y89NPbKaahDPD43Hj3UoDh+weI3qEVeAPzwMQ5vzsA3/YBivXTjMTMS1llKnA9YCyTTBA9OcRQUASJMFsa4mx9HSklCT7QrmGnEzFFPBLIsmJifg80DQshjhJX9aMrTqKvXGj+k04dGcfheOAr/AV/oMJsn4wjA4ONziwcUnypQi6B7CiVgd/DyQulCMFA3P3mTzpc8ttyEG6uIms4omkzvyMt7QN6KU7XkID0IqkxnZBl6WxtxQBIr3wRiZXM8/uXU3qiLyYyPdlYvVkih7+Koiq06/by16XojTrndxZ98+x95/7O0ilQI+xAELmUVJ6EKiE9DeDve6UncIokPZdGVrYiBiY/zoow6SQ8/JzDqZW54hU86xNHTz4ClfcGLgvMtdVCmhiDx6jwI/IkfIgUJ5j7lW3vCzhBq9K1ZeAvYRhjFHQE6PGp73ED4g4qnqbq3Bh1YEH/ZkRE1MXDsECsQQYB5n6AMmnZq//WUzwj2ao3hjHoDwVG6ToK346Qo9ccAH4hndNNXm/Ok141Qk7xwiVH/MeAgXA/9O/PWuyQvw2UoZd0TmEGrQHE8zzaajThmLZT+7F2+CiRGb1TfwoAIBkDCFopzSaQPjOjlK1Xv3BQoXkWY9XdTFDTQcBrvIDDgqt5eK6Zo3QIIYQQQggy/AkcmS4nhP2kYwAAAABJRU5ErkJggg==",e})(),La=`uniform sampler2D uHono;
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
  vec3 bump(vec3 n,vec3 p,float h,float k){ vec3 a=dFdx(p),b=dFdy(p),r1=cross(b,n),r2=cross(n,a); float d=dot(a,r1); vec3 s=sign(d)*(dFdx(h)*r1+dFdy(h)*r2); return normalize(abs(d)*n-k*s); }`;var Hc=(n,e={},t={})=>vt({uniforms:e,...t,vertexShader:"varying vec3 vN,vW,vP; varying vec2 vUv; void main(){ vP=position; vUv=uv; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vN,vW,vP; varying vec2 vUv;
  vec3 env(vec3 d,float rough){ float m=max(dot(d,uMoon),0.); vec3 c=mix(cMist*.75,cZen*1.6,smoothstep(-.05,.6,d.y)); c=mix(c,cInk*.35,smoothstep(.03,-.25,d.y));
    c+=cGlow*.9*exp(-d.y*d.y*38.)*(.5+.5*m); c+=cMoon*(2.6*pow(m,mix(140.,14.,rough))*(1.-rough*.6)+.4*pow(m,6.)); return c; }
  ${n}`});function Da(n,e,t,i=1,s=0){let r=new Wt(1,1,40,3);r.translate(.5,0,0);let a=new Ge(r,vt({side:ht,uniforms:{uL:{value:n},uH:{value:e},uA:{value:i},uS:{value:s},uC:{value:new He(t)}},vertexShader:`uniform float uL,uH,uA,uS; varying vec3 vW; varying float vB,vT; void main(){ float t=position.x; float g=.55+.6*gust((modelMatrix*vec4(0.,0.,0.,1.)).xz); float ph=t*7.-uTime*4.2+uS;
   float a=uA*t*uL; vec3 p=vec3(t*uL*(.72+.22*g), position.y*uH*(1.-.35*t)-t*t*uL*(.75-.6*g)+a*.16*sin(ph), a*.16*cos(ph*.8+position.y*2.)); vB=cos(ph)*.5+.5; vT=t;
   vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:"uniform vec3 uC; varying vec3 vW; varying float vB,vT; void main(){ vec3 c=uC*(.3+.95*vB)+cMoon*.05*vB; gl_FragColor=vec4(applyMist(c,vW),1.); }"}));return a.frustumCulled=!1,a}var cy=`
  // What polished steel would see: sky ahead, hazy moonlit air behind the viewer, dark field below.
  vec3 world(vec3 d,float r){ vec3 c=mix(cMist*.95,cZen*1.5,smoothstep(0.,.75,d.y));
    float cl=fbm(vec2(atan(d.x,d.z)*2.2,d.y*5.)+3.); c*=mix(1.,.55+.95*cl,1.-r*.7);
    c+=cGlow*(.75-.3*r)*exp(-pow((d.y-.06)*mix(7.,3.,r),2.)); c=mix(c,cInk*.7+cMist*.07,smoothstep(.02+.12*r,-.22-.2*r,d.y));
    float m=max(dot(d,uMoon),0.); return c+cMoon*(3.2*pow(m,mix(220.,10.,r))*(1.-.75*r)+.5*pow(m,5.)); }`,Ia=(n,e={})=>{let t=Hc(n,e,{side:ht});return t.fragmentShader=t.fragmentShader.replace("vec3 env(",cy+`
  vec3 env(`),t};function Hf(){let n=new yt,e=.72,t=(z,N)=>{z.computeVertexNormals?.();let G=new Ge(z,N);return n.add(G),G},i=z=>{let N=-z/e;return-.034*N*N},s=150,r=15,a=[],o=[],l=[],c=[];for(let z of[1,-1]){let N=a.length/3;for(let G=0;G<=s;G++){let q=G/s,oe=-q*e,re=.0158*(1-.2*q),A=q>.945?(q-.945)/.055:0,j=1-Math.pow(A,1.7);for(let W=0;W<=r;W++){let ne=W/r,P=ne*2-1,$=-.3,ee=P,b,w,H,ue=.0037*(1-.28*q)*(A?Math.max(.1,j):1);if(P<$){let ae=(P+1)/($+1);b=ue*(.74+.26*ae),w=-.17,H=1}else{let ae=(P-$)/(1-$);b=ue*Math.max(0,1-ae)*(1+.28*ae),w=.28+.16*ae,H=1}ee=-1+(P+1)*j;let pe=Math.hypot(w,H);if(a.push(i(oe)+ee*re,oe,z*b),l.push(w/pe,0,z*H/pe),o.push(P,q),G<s&&W<r){let ae=N+G*(r+1)+W,be=ae+r+1;z>0?c.push(ae,be,ae+1,ae+1,be,be+1):c.push(ae,ae+1,be,ae+1,be+1,be)}}}}let u=new tt;u.setAttribute("position",new Ee(a,3)),u.setAttribute("uv",new Ee(o,2)),u.setAttribute("normal",new Ee(l,3)),u.setIndex(c),n.add(new Ge(u,Ia(`void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); float u=vUv.x,t=vUv.y,L=t*.72,X=u*.0158;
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
    c*=mix(.45,1.,smoothstep(.0,.035,t)); gl_FragColor=vec4(applyMist(c,vW),1.); }`)));let h=(z,N,G=0,q=1)=>Ia(`uniform vec3 uC; void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); if(dot(n,v)<0.)n=-n; vec3 q=vP*vec3(${q}.); float a=n2(q.xy*900.+q.z*700.),b=n2(q.zx*900.+q.y*500.); n=normalize(n+vec3(a-.5,b-.5,a-b)*${G.toFixed(2)});
    vec3 r=reflect(-v,n); float f=pow(max(1.-max(dot(n,v),0.),0.),4.); vec3 c=(world(r,${N.toFixed(2)})*1.15+cMoon*.5*pow(max(dot(n,normalize(v+uMoon+vec3(-.5,.6,1.2))),0.),${(60-50*N).toFixed(1)})*(1.-${(N*.6).toFixed(2)}))*mix(uC,vec3(1.),f*.5); c+=uC*vec3(1.25,.95,.7)*(.03+.20*pow(max(dot(n,normalize(vec3(-.5,.5,.8))),0.),2.5))*step(.1,uC.r-uC.b); c*=.82+.3*a; gl_FragColor=vec4(applyMist(c,vW),1.); }`,{uC:{value:new He(z)}}),d=h(14199118,.38,.1),p=h(12159548,.5,.22),g=h(5986904,.62,.38),_=h(3421244,.42,.08),m=(z,N,G,q,oe,re=1,A=8e-4)=>{let j=new Li;j.absellipse(0,0,z-A,N-A,0,Math.PI*2);let W=new mr(j,{depth:G-A*2,bevelEnabled:!0,bevelSize:A,bevelThickness:A,bevelSegments:3,curveSegments:40});W.rotateX(-Math.PI/2);let ne=W.attributes.position;if(re!==1)for(let P=0;P<ne.count;P++){let $=1+(re-1)*(ne.getY(P)/G);ne.setX(P,ne.getX(P)*$),ne.setZ(P,ne.getZ(P)*$)}return W.translate(0,q+A,0),t(W,oe)},f=new Li;[[-.0172,-.003],[-.0172,.003],[-.005,.0052],[.0172,.0012],[.0172,-.0012],[-.005,-.0052]].forEach((z,N)=>N?f.lineTo(...z):f.moveTo(...z));let x=new mr(f,{depth:.027,bevelEnabled:!0,bevelSize:6e-4,bevelThickness:6e-4,bevelSegments:2});x.rotateX(-Math.PI/2),x.translate(0,-.0275,0);let v=h(14199118,.36,.04);v.fragmentShader=v.fragmentShader.replace("vec3 r=reflect(-v,n);","float ln=sin((vP.x+vP.y*.7)*2300.); n=normalize(n+vec3(ln,ln*.7,0.)*.16*step(-.0165,vP.y)); vec3 r=reflect(-v,n);"),t(x,v);let y=(z,N=144)=>{let G=[];for(let q=0;q<N;q++){let oe=q/N*Math.PI*2,re=z*(1+.05*Math.cos(4*oe)-.012*Math.cos(8*oe));G.push(new ye(Math.cos(oe)*re,Math.sin(oe)*re*.95))}return G},S=new Li(y(.0392));for(let z of[0,1,2,3]){let N=z*Math.PI/2+Math.PI/4,G=new ts;G.absellipse(Math.cos(N)*.0272,Math.sin(N)*.0258,.0074,.0031,0,Math.PI*2,!0,N+Math.PI/2),S.holes.push(G)}for(let z of[-1,1]){let N=new ts;N.absellipse(z*.0275,0,.0026,.0045,0,Math.PI*2,!0,0),S.holes.push(N)}let E=new mr(S,{depth:.003,bevelEnabled:!0,bevelSize:6e-4,bevelThickness:6e-4,bevelSegments:2,curveSegments:20});E.rotateX(-Math.PI/2),E.translate(0,.003,0),t(E,g);let T=new ai(new Pi(y(.0396,72).map(z=>new I(z.x,.0046,z.y)),!0),220,.0027,12,!0);t(T,g);let L=new ai(new Pi(y(.0362,72).map(z=>new I(z.x,.007,z.y)),!0),180,45e-5,8,!0);t(L,p);let Z=L.clone();Z.translate(0,-.0049,0),t(Z,p),m(.0212,.0122,.0017,7e-4,d),m(.0212,.0122,.0017,.0074,d);let M=.009,R=.252,k=.0168,X=.0112,F=z=>1-.085*Math.sin(Math.PI*Math.min(1,z*1.05));m(.0186,.0124,.0125,M,_),m(.019,.0128,.0016,M+.0112,p);let O=new Yn(1,1,R,72,60,!0),V=O.attributes.position;for(let z=0;z<V.count;z++){let N=V.getY(z)/R+.5,G=F(N);V.setXYZ(z,V.getX(z)*k*G,M+.012+N*R,V.getZ(z)*X*G)}t(O,Ia(`void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); vec2 q=vec2(atan(vP.x/.0168,vP.z/.0112)*.0142,vP.y)*720.; q.x+=.5*mod(floor(q.y),2.); vec2 id=floor(q),f=fract(q)-.5; float h=texture2D(uNoise,(id+.5)/256.).r; float R=.30+.2*h; float d=length(f); float dome=sqrt(max(0.,1.-d*d/(R*R)));
    n=normalize(n+vec3(f.x,f.y,0.)*1.5*step(d,R)); vec3 c=mix(vec3(.10,.09,.075),vec3(.60,.57,.49)*(.8+.3*h),smoothstep(0.,.5,dome)); float dif=.30+.8*max(dot(n,normalize(vec3(-.45,.55,.8))),0.);
    c=c*dif*(cGlow*1.35+.06)+world(reflect(-v,n),.6)*.16*dome; gl_FragColor=vec4(applyMist(c,vW),1.); }`));let K=10,J=R/(2*K),se=2*J,he=Ia(`void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); if(dot(n,v)<0.)n=-n; float e=abs(vUv.y*2.-1.);
    vec2 w=vec2(vUv.x*620.,vUv.y*9.); float rib=sin((w.y+abs(fract(w.x*.5)-.5)*2.)*6.2832)*.5+.5, th=sin(w.x*6.2832+w.y*3.)*.5+.5; n=normalize(n+vec3(th-.5,rib-.5,0.)*.28);
    vec3 base=mix(vec3(.006,.007,.009),vec3(.026,.028,.033),rib*.65+th*.35); float dif=.22+.95*max(dot(n,normalize(vec3(-.45,.55,.8))),0.); float sh=pow(max(dot(n,normalize(v+normalize(vec3(-.6,.7,.5)))),0.),18.);
    vec3 c=base*dif*(cGlow*3.2+.15)+cGlow*sh*.10*(.5+.5*th)+world(reflect(-v,n),.9)*.022; c*=1.-.6*smoothstep(.78,1.,e); gl_FragColor=vec4(applyMist(c,vW),1.); }`);for(let z of[1,-1]){let N=K*64,G=8,q=[],oe=[],re=[];for(let j=0;j<=N;j++){let W=j/N,ne=W*K*Math.PI*2,P=W*R,$=Le=>z*(Le-.4*Math.sin(2*Le)),ee=Math.cos(ne)**2,b=Math.pow(ee,5),H=(Math.round(ne/Math.PI)%2===0?1:-1)*z,ue=J*(.97-.56*Math.pow(ee,1.2)*1.14),pe=.0011+b*(H>0?.0023:6e-4),ae=$(ne),be=.002,we=($(ne+be)-$(ne-be))/(2*be),Pe=R/(K*Math.PI*2),Ue=Math.hypot(k*Math.cos(ae),X*Math.sin(ae)),Ae=Math.hypot(we*Ue,Pe),Q=we*Ue/Ae,_e=Pe/Ae;for(let Le=0;Le<=G;Le++){let ce=Le/G*2-1,xe=ce*ue,Me=ae-_e*xe/Ue*b,Ne=P+xe*(Q*Math.sign(we||1)*b+(1-b)),Ie=pe+.001*(1-ce*ce)*(1+.8*b)-(Math.abs(ce)>.99?.0011+pe*.6:0),ze=F(Math.min(1,Math.max(0,Ne/R)));if(q.push(Math.sin(Me)*(k*ze+Ie),M+.012+Math.min(R,Math.max(0,Ne)),Math.cos(Me)*(X*ze+Ie)),oe.push(W*K/12,Le/G),j<N&&Le<G){let ke=j*(G+1)+Le;re.push(ke,ke+1,ke+G+1,ke+1,ke+G+2,ke+G+1)}}}let A=new tt;A.setAttribute("position",new Ee(q,3)),A.setAttribute("uv",new Ee(oe,2)),A.setIndex(re),t(A,he)}for(let z of[1,-1]){let N=new oi(1,40,24),G=N.attributes.position;for(let q=0;q<G.count;q++){let oe=G.getX(q),re=G.getY(q),A=G.getZ(q),j=1+.16*Math.sin(re*11+oe*4)+.1*Math.sin(oe*13-re*6);G.setXYZ(q,(oe*j+.5*Math.sin(re*2.6))*.003,re*.0165,A*j*.0021)}N.translate(0,M+.012+R*(z>0?.4:.62),z*(X*.93+.0011)),t(N,d)}let Y=M+.012+R;m(.0182,.0124,.0016,Y-.0012,p);let te=new oi(1,56,28,0,Math.PI*2,0,Math.PI/2),ie=te.attributes.position;for(let z=0;z<ie.count;z++){let N=ie.getY(z),G=Math.hypot(ie.getX(z),ie.getZ(z))||1,q=Math.pow(Math.max(0,1-N**3.4),.5)/G;ie.setXYZ(z,ie.getX(z)*q*.018,Y+N*.0118,ie.getZ(z)*q*.0122)}t(te,_);for(let z of[1,-1]){let N=new vr(.0026,8e-4,10,24);N.translate(0,Y+.0052,z*.0119),t(N,p)}let D=Da(.34,.013,10688026,.8,1.3);D.position.set(.004,Y+.004,.0128);let C=Da(.26,.011,9048084,1,4.1);return C.position.set(.004,Y+.002,.0118),n.add(D,C),n.userData.cord=[D,C],n.scale.setScalar(1.72),n}function Ua(){let n=new yt;n.add(new Ge(kf(),vt({uniforms:{uHono:{value:Pa}},vertexShader:"attribute vec4 g; varying vec4 vG; varying vec3 vN,vW,vP; void main(){ vP=position; vG=g; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec4 vG; varying vec3 vN,vW,vP; ${La} void main(){ float h,gl; vec3 a=timber(vG,vP,h,gl),n=normalize(vN),v=normalize(uCam-vW); if(dot(n,v)<0.)n=-n; n=bump(n,vW,h,.012); float rim=pow(max(1.-max(dot(n,v),0.),0.),2.5),sky=.62+.38*n.y;
    vec3 c=a*(.20+.24*sky)+a*cMoon*.10*max(dot(n,uMoon),0.); c=mix(c,vec3(.6,.64,.67)*.55,uSnow*smoothstep(.55,.9,n.y)); c+=cMoon*(.10+.10*gl)*rim; vec3 m=applyMist(c,vW); gl_FragColor=vec4(mix(c,m,.5),1.); }`})));let e=Hc("void main(){ vec3 n=normalize(vN); vec3 c=vec3(.5,.45,.33)*(.34+.3*n.y+.18*n2(vP.xy*vec2(40.,14.)))+cMoon*.05; gl_FragColor=vec4(mix(c,applyMist(c,vW),.55),1.); }"),t=Hc("void main(){ vec3 c=vec3(.5,.47,.4)*.6+cMoon*.06; gl_FragColor=vec4(mix(c,applyMist(c,vW),.55),1.); }",{},{side:ht});n.add(new Ge(Bf(),e));for(let i of[-.6,-.2,.2,.6]){let s=new Li;[[0,0],[.2,0],[.2,-.28],[.32,-.28],[.32,-.56],[.44,-.56],[.44,-.86],[.2,-.86],[.2,-.6],[.1,-.6],[.1,-.32],[0,-.32]].forEach((a,o)=>o?s.lineTo(...a):s.moveTo(...a));let r=new Ge(new Ea(s),t);r.position.set(i*2.02-.1,4.16-.42*(1-i*i),.24),n.add(r)}return n}var to={uLeaf:{value:0},cL1:{value:new He},cL2:{value:new He}};function Vf(){let n=4242,e=()=>(n=n*16807%2147483647)/2147483647,t=new yt,i=[],s=[],r=[],a=[],o=(...y)=>new I(...y),l=(y,S,E,T,L)=>{let Z=L<2?9:L<4?6:4,M=L<2?9:L<4?6:4,R=y.clone(),k=S.clone().normalize(),X=E/Z,F=T,O=i.length/3,V=[];for(let J=0;J<=Z;J++){let se=J/Z,he=T*(1-se*(L?.62:.5))*(L===0&&J===0?1.65:L===0&&J===1?1.15:1),Y=o(0,1,0).cross(k).lengthSq()<.01?o(1,0,0):o(0,1,0).cross(k).normalize(),te=k.clone().cross(Y).normalize();for(let ie=0;ie<M;ie++){let D=ie/M*6.2832,C=Y.clone().multiplyScalar(Math.cos(D)).add(te.clone().multiplyScalar(Math.sin(D))),z=1+(L<2?.16*Math.sin(D*3+J*1.3):0);if(i.push(...R.clone().addScaledVector(C,he*z).toArray()),s.push(...C.toArray()),J<Z){let N=O+J*M+ie,G=O+J*M+(ie+1)%M;r.push(N,N+M,G,G,N+M,G+M)}}(L>=3||L===2&&se>.5)&&a.push([R.clone(),L]),J&&J<=Z&&L<5&&(L?se>.22:se>.48)&&V.push([R.clone(),k.clone(),he,se]),k.add(o((e()-.5)*.42+(L?.02:.05),(e()-.5)*.28+(L>1?-.035:.05),(e()-.5)*.42)).normalize(),R.addScaledVector(k,X)}if(L>=5)return;let K=[0,0,0,0,0,0][L]||(L===0||L===1?5:L===2?4:3);for(let J=0;J<K;J++){let se=V[Math.min(V.length-1,Math.floor((J+.35+e()*.5)/K*V.length))];if(!se)continue;let he=(J/K+e()*.25)*6.2832+L,Y=o(Math.cos(he),L<2?.42+.25*e():.12+.3*e(),Math.sin(he)*.8),te=se[1].clone().multiplyScalar(.5).add(Y.multiplyScalar(L?.85:1.05)).normalize();l(se[0],te,E*(.56+.22*e())*(L?1:.92),se[2]*(.58+.16*e()),L+1)}};l(o(0,-.5,0),o(.16,1,0),3.5,.34,0);let c=new tt;c.setAttribute("position",new Ee(i,3)),c.setAttribute("normal",new Ee(s,3)),c.setIndex(r);let u="float w=gust(vec2(uHillX,-41.)); float hh=max(p.y-1.,0.)/5.; p.x+=hh*hh*(.10+.22*w)+hh*.05*sin(uTime*1.7+p.y*1.8+p.z)*(.3+w); p.y+=hh*.03*sin(uTime*2.1+p.x*2.);",h=vt({vertexShader:`varying vec3 vN,vW,vP; void main(){ vec3 p=position; vP=p; ${u} vN=normalize(mat3(modelMatrix)*normal); vec4 w2=modelMatrix*vec4(p,1.); vW=w2.xyz; gl_Position=projectionMatrix*viewMatrix*w2; }`,fragmentShader:`varying vec3 vN,vW,vP; void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); float b=n2(vec2(atan(n.x,n.z)*5.,vP.y*13.)); vec3 alb=mix(vec3(.045,.034,.030),vec3(.13,.105,.09),b); alb=mix(alb,vec3(.62,.66,.69),max(uFrost*.7,uSnow)*smoothstep(.15,.6,n.y+.35*b)); float rim=min(pow(1.-max(dot(n,v),0.),2.4),.4);
    vec3 c=alb*(cGlow*(.35+.45*max(n.y,0.)+.25*max(-n.x,0.))+cMist*.35)+cMoon*rim*.16; gl_FragColor=vec4(mix(c*uAmb,applyMist(c,vW),.20),1.); }`}),d=new Ge(c,h);d.frustumCulled=!1,t.add(d);let p=document.createElement("canvas");p.width=p.height=256;let g=p.getContext("2d");for(let y=0;y<46;y++){let S=e()*6.28,E=Math.sqrt(e())*96,T=128+Math.cos(S)*E,L=128+Math.sin(S)*E,Z=13+e()*9,M=e()*6,R=150+e()*105|0;for(let k=0;k<5;k++)g.fillStyle=`rgba(${R},${R},${R},.97)`,g.beginPath(),g.ellipse(T+Math.cos(M+k*1.257)*Z*.55,L+Math.sin(M+k*1.257)*Z*.55,Z*.52,Z*.38,M+k*1.257,0,7),g.fill();g.fillStyle="rgba(120,120,120,.9)",g.beginPath(),g.arc(T,L,Z*.16,0,7),g.fill()}let _=new dn(p);_.anisotropy=4;let m=3400,f=new Yt;f.setAttribute("position",new Ee([-.5,-.5,0,.5,-.5,0,-.5,.5,0,.5,.5,0],3)),f.setIndex([0,1,2,1,3,2]);let x=[];for(let y=0;y<m;y++){let S=a[Math.floor(e()*a.length)],E=.26;x.push([S[0].x+(e()-.5)*E*2,S[0].y+(e()-.42)*E*1.6,S[0].z+(e()-.5)*E*2,e()])}x.sort((y,S)=>y[2]-S[2]),f.setAttribute("aO",new wt(new Float32Array(x.flat()),4)),f.instanceCount=m;let v=new Ge(f,vt({side:ht,uniforms:{uT:{value:_},...to},vertexShader:`attribute vec4 aO; uniform float uLeaf; varying vec2 vUv; varying vec3 vW,vO; varying float vR; void main(){ vec3 p=aO.xyz; vO=p; vR=aO.w; ${u} float a=aO.w*6.28+.25*sin(uTime*2.+aO.w*30.); float on=smoothstep(aO.w*.8,aO.w*.8+.2,uLeaf); vec2 q=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy*(.30+.24*fract(aO.w*9.))*on; vUv=position.xy+.5; vec4 w2=modelMatrix*vec4(p,1.); vW=w2.xyz; vec4 vv=viewMatrix*w2; vv.xy+=q*1.0*length(modelMatrix[0].xyz); gl_Position=projectionMatrix*vv; }`,fragmentShader:`uniform sampler2D uT; uniform vec3 cL1,cL2; varying vec2 vUv; varying vec3 vW,vO; varying float vR; void main(){ vec4 t=texture2D(uT,vUv); if(t.a<.42) discard; float up=smoothstep(2.0,6.2,vO.y); float core=clamp(length(vO.xz-vec2(.7,0.))/2.4,0.,1.); vec3 alb=mix(cL1,cL2,vR)*(t.r*t.r*.75+.42);
    float sh=(.30+.70*up)*(.50+.50*core)*(.80+.35*vR); vec3 rd=normalize(vW-uCam); float bk=pow(max(dot(rd,uMoon),0.),6.); vec3 c=alb*(cGlow*.95+cMist*.35)*sh+alb*cMoon*(.22+.9*bk)*(.35+.65*core); c=mix(c,vec3(.6,.64,.67),uSnow*.5*up); gl_FragColor=vec4(mix(c*uAmb,applyMist(c,vW),.34),1.); }`}));return v.frustumCulled=!1,t.add(v),t}function Gf(){let n=new yt,e=new yt;n.add(e);let t=.6,i={uSit:{value:0},uBow:{value:0},uLook:{value:new ye},uBr:{value:0},uUmb:{value:0},uLamp:{value:0},uLampP:{value:new I(.95,.28,.3)}},s=`attribute vec3 aP2,aN2; uniform float uSit,uBow,uBr,uUmb; uniform vec2 uLook; varying vec3 vW,vP,vN; varying vec2 vUv;
   void body(inout vec3 p,inout vec3 n){ float hip=.92-.60*uSit; p.y+=uBr*.010*smoothstep(hip,hip+.5,p.y); float a=uBow*smoothstep(hip-.05,hip+.42,p.y); float q=p.y-hip,c=cos(a),s=sin(a); if(p.y>hip-.05){ p=vec3(p.x,hip+q*c+p.z*s*.9,p.z*c-q*s); n=vec3(n.x,n.y*c+n.z*s,n.z*c-n.y*s); } }
   void turn(inout vec3 p,inout vec3 n){ vec3 o=vec3(0.,1.50-.60*uSit,0.); p-=o; float a=uLook.x,c=cos(a),s=sin(a); p.xz=mat2(c,-s,s,c)*p.xz; n.xz=mat2(c,-s,s,c)*n.xz; a=uLook.y; c=cos(a); s=sin(a); p.yz=mat2(c,-s,s,c)*p.yz; n.yz=mat2(c,-s,s,c)*n.yz; p+=o; }`,r=(D,C={})=>vt({side:ht,uniforms:i,vertexShader:s+`void main(){ vec3 p=mix(position,aP2,uSit),n=normalize(mix(normal,aN2,uSit)); vP=position; vUv=uv; ${C.hat?"turn(p,n);":""} ${C.wind||""} ${C.still?"":"body(p,n);"} vN=normalize(mat3(modelMatrix)*n); vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform float uLamp; uniform vec3 uLampP; varying vec3 vW,vP,vN; varying vec2 vUv; void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); if(dot(n,v)<0.)n=-n; vec3 alb=vec3(.1); float k=1.,glow=0.; ${D}
    float amb=.42+.40*n.y+.22*max(-n.x*.6+n.z*.5,0.); float rim=pow(max(1.-max(dot(n,v),0.),0.),2.6)*max(0.,.35+.65*dot(n,normalize(uMoon+vec3(.5,.5,0.)))); rim=min(rim,.42);
    vec3 tl=uLampP-vW; float ld=length(tl); float lamp=uLamp*max(dot(n,tl/ld)*.75+.25,0.)/(1.+ld*ld*.55);
    vec3 c=alb*k*(cGlow*.95*max(amb,.12)+cMist*.35)+cMoon*(.55*rim)*(.35+alb*2.2)+alb*k*cMoon*glow; vec3 l=alb*k*vec3(1.,.46,.14)*lamp*5.; gl_FragColor=vec4(mix(c*uAmb,applyMist(c,vW),.20)+l,1.); }`}),a=(D,C)=>{let z=new Ge(D,C);return z.frustumCulled=!1,e.add(z),z},o=(D,C)=>(D.setAttribute("aP2",C.attributes.position),D.setAttribute("aN2",C.attributes.normal),D),l=(D,C)=>{let z=D.clone();return C?C(z):z.translate(0,-t,0),o(D,z)},c=(D,C,z)=>{let N=[],G=[],q=[];for(let re=0;re<=C;re++)for(let A=0;A<=D;A++)if(N.push(...z(A/D,re/C)),G.push(A/D,re/C),A<D&&re<C){let j=re*(D+1)+A;q.push(j,j+D+1,j+1,j+1,j+D+1,j+D+2)}let oe=new tt;return oe.setAttribute("position",new Ee(N,3)),oe.setAttribute("uv",new Ee(G,2)),oe.setIndex(q),oe.computeVertexNormals(),oe},u=Math.PI*2,h=c(72,16,(D,C)=>{let z=D*u,N=.6*C,G=1+.018*Math.sin(z*3+1)+.012*Math.sin(z*7);return[Math.cos(z)*N*G,.3*(1-Math.pow(C,1.18))-.028*C*C*(1+.6*Math.sin(z*2+.6)),Math.sin(z)*N*G]});h.rotateZ(.05),h.rotateX(-.1),h.translate(0,1.6,-.02),a(l(h),r("float a=vUv.x*64.,q=vUv.y*15.; float wv=sin(a*3.1416)*.5+.5, rg=smoothstep(.0,.25,fract(q))*smoothstep(1.,.75,fract(q)); float over=step(.5,fract(floor(a)*.5+floor(q)*.5)); alb=mix(vec3(.23,.17,.095),vec3(.60,.47,.28),wv*.55+rg*.45)*(.72+.35*over)*(.8+.4*n2(vec2(a*2.,q*2.))); alb*=mix(1.,.55,smoothstep(.93,1.,vUv.y)); alb=mix(alb,vec3(.62,.66,.69),uSnow*.7*smoothstep(.2,.6,n.y)); k=gl_FrontFacing?1.:.28;",{hat:1})),a(l(new oi(.125,20,14).translate(0,1.57,-.01)),r("alb=vec3(.035,.032,.034);",{hat:1}));let d=D=>(C,z)=>{let N=C*u,G=Math.pow(z,.62),q=D?.17*z*z:0,oe=.115+.215*Math.min(1,z*5.5)**.6+.115*z+q*1.2,re=.1+.12*Math.min(1,z*5)**.6+.13*z+q,A=.03*G*Math.sin(N*11+z*2+Math.sin(N*4))+.006*G*Math.sin(N*23+3*z),j=1.5-.075*Math.min(1,z*6)-z*(.8+.06*Math.sin(N*3+.7)+.035*Math.sin(N*7));return[Math.cos(N)*(oe+A),D?Math.max(.035+.02*Math.sin(N*11),j-t):j,Math.sin(N)*(re+A)]};a(o(c(132,40,d(0)),c(132,40,d(1))),r("float th=sin(vUv.x*900.)*sin(vP.y*520.); alb=mix(vec3(.050,.060,.074),vec3(.094,.104,.118),n2(vec2(vUv.x*26.,vP.y*7.)))*(1.+.16*th); alb=mix(alb,vec3(.24,.20,.15),smoothstep(.86,.99,vUv.y)*.35*n2(vec2(vUv.x*40.,vP.y*18.))); alb=mix(alb,vec3(.30,.035,.03),smoothstep(.955,.965,vUv.y)*.7); alb=mix(alb,vec3(.5,.54,.58),uSnow*.45*smoothstep(.35,.0,vUv.y)); float fold=sin(vUv.x*6.2832*11.+vUv.y*2.+sin(vUv.x*25.)); k=mix(1.,.55+.55*(fold*.5+.5),smoothstep(.08,.5,vUv.y))*(gl_FrontFacing?1.:.4);",{wind:"float g=gust((modelMatrix*vec4(0.,0.,0.,1.)).xz)*(1.+.5*uRain); float f=uv.y*uv.y*mix(1.,.28,uSit); float sd=.35+.65*smoothstep(-.5,.5,position.x); float wv=sin(uTime*2.7+position.y*5.-position.x*4.); p.x+=f*sd*(.16+.34*g+.07*wv*(.4+g)); p.y+=f*sd*(.06+.16*g)*(.6+.4*wv); p.z+=f*.06*sin(uTime*2.1+position.x*7.)*(.4+g);"})),a(l(new vr(.135,.045,12,36).rotateX(Math.PI/2).translate(0,1.475,-.005)),r("alb=vec3(.30,.030,.028)*(.6+.6*n2(vP.xy*60.));"));let p=r("float pl=abs(fract(vUv.x*9.)-.5)*2.; alb=mix(vec3(.030,.032,.038),vec3(.088,.088,.094),smoothstep(.1,.8,pl))*(.85+.3*n2(vP.xy*40.)); alb=mix(alb,vec3(.20,.16,.11),smoothstep(.80,1.,vUv.y)*.5);",{still:1,wind:"float g=gust((modelMatrix*vec4(0.,0.,0.,1.)).xz); p.x+=uv.y*uv.y*(.03+.07*g)*(.7+.3*sin(uTime*3.3+position.y*8.))*(1.-uSit);"});for(let D of[-1,1]){let C=(G,q)=>{let oe=G*u,re=.125+.075*q,A=.014*q*Math.sin(oe*9);return[D*(.085+.105*q)+Math.cos(oe)*(re+A),.88-.76*q+.015*Math.sin(oe*3),-.02+D*.05*q+Math.sin(oe)*(re*.9+A)]},z=(G,q)=>{let oe=G*u,re=q*Math.PI/2,A=Math.sin(re),j=.01*q*Math.sin(oe*9);return[D*.22+Math.cos(oe)*(A*.3+j),.015+.25*Math.pow(Math.max(0,Math.cos(re)),.75),-.16+Math.sin(oe)*(A*.24+j)]};a(o(c(54,18,C),c(54,18,z)),p);let N=new wa(.047,.15,6,14).rotateX(Math.PI/2).scale(1,.7,1).translate(D*.195,.045,-.03+D*.05);a(l(N,G=>{G.scale(.3,.3,.3),G.translate(-D*.02,.02,-.18)}),r("alb=mix(vec3(.16,.13,.085),vec3(.05),step(.5,fract(vP.z*26.)))*.9;",{still:1}))}let g=D=>new Pi(D.map(C=>new I(...C))),_=g([[.16,.99,-.3],[0,.975,-.05],[-.24,.93,.16],[-.5,.845,.35],[-.76,.735,.5]]),m=g([[-.3,1.24,.1],[-.345,1,.14],[-.4,.68,.19],[-.465,.35,.24],[-.54,.02,.3]]),f=r("float s=vUv.x; alb=s<.26?mix(vec3(.02),vec3(.40,.37,.31),step(.62,abs(fract(s*34.)-.5)*2.*abs(sin(vUv.y*6.2832)))):vec3(.055,.012,.012); k=1.15; if(s>.965||abs(s-.275)<.012)alb=vec3(.48,.34,.12); ");a(o(new ai(_,80,.0215,14),new ai(m,80,.0215,14)),f);let x=D=>new Yn(.062,.062,.011,30).applyQuaternion(new pt().setFromUnitVectors(new I(0,1,0),D.getTangentAt(.27))).translate(...D.getPointAt(.27).toArray());a(o(x(_),x(m)),r("alb=vec3(.16,.14,.11);"));let v="uniform float uDr; vec3 umb(vec3 q){ float up=smoothstep(0.,.45,uUmb); float a=mix(-.62,-.085,up),c=cos(a),s=sin(a); q.xy=mat2(c,-s,s,c)*q.xy; a=mix(.5,-.27,up); c=cos(a); s=sin(a); q.yz=mat2(c,s,-s,c)*q.yz; return q+vec3(mix(.50,mix(.70,.30,smoothstep(.55,1.,uUmb)),up),mix(.62,1.21,up)-.60*uSit+uBr*.01,mix(-.10,-.12,up)); }",y="alb*=1.-.25*uRain; ",S=c(144,22,(D,C)=>[D,C,0]);l(S,()=>{});let E=vt({side:ht,uniforms:i,vertexShader:s+v.replace("uniform float uDr; ","")+`void main(){ float a=uv.x*6.2832,v=uv.y; float op=smoothstep(.50,1.,uUmb); op+=.10*sin(op*3.1416)*op; float th=mix(.075,1.30,op); float rib=abs(sin(a*9.)); float R=.86*v; float sag=(1.-rib)*.0; float r=R*sin(th)*(1.-.035*v*(1.-rib)*op),y=-R*cos(th)-.05*v*v*op-.018*(1.-rib)*v*op; r*=1.+(1.-op)*.35*(1.-rib)*v; float fl=.006*v*v*sin(uTime*9.+a*5.)*op*(.5+uRain);
     vec3 q=vec3(cos(a)*r,1.16+y+fl,sin(a)*r); vec3 n=normalize(vec3(cos(a)*cos(th),sin(th)+.12,sin(a)*cos(th))); n=normalize(n+vec3(-sin(a),0.,cos(a))*cos(a*9.)*sin(a*9.)*.5); vP=q; vUv=uv; vec3 p=umb(q); vN=normalize(mat3(modelMatrix)*n); vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform float uLamp; uniform vec3 uLampP; varying vec3 vW,vP,vN; varying vec2 vUv; void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); bool und=dot(n,v)<0.; if(und)n=-n; float rb=abs(fract(vUv.x*18.)-.5)*2.; vec3 red=vec3(.50,.040,.030)*(.82+.3*n2(vec2(vUv.x*70.,vUv.y*12.))),cr=vec3(.74,.66,.50); float band=smoothstep(.50,.52,vUv.y)*smoothstep(.70,.68,vUv.y); vec3 alb=mix(red,cr,band); alb=mix(alb,vec3(.07,.035,.03),smoothstep(.11,.09,vUv.y)); alb=mix(alb,alb*.42,smoothstep(.86,.98,rb)); alb=mix(alb,vec3(.16,.03,.025),smoothstep(.965,.975,vUv.y)); alb=mix(alb,vec3(.66,.70,.73),uSnow*.8*smoothstep(.25,.7,n.y)*(und?0.:1.)*(.6+.5*n2(vUv*vec2(30.,9.))));
     float amb=.5+.45*n.y; float sp=pow(max(dot(reflect(-v,n),normalize(vec3(-.3,.8,.2))),0.),24.)*uRain; vec3 c=alb*(cGlow*(und?.42:1.0)*amb+cMist*.3)+alb*cMoon*(und?.42:.20)+cGlow*sp*.5; vec3 tl=uLampP-vW; float ld=length(tl); vec3 l=und?alb*vec3(1.,.46,.14)*uLamp*3.2/(1.+ld*ld*.6):vec3(0.); gl_FragColor=vec4(mix(c*uAmb,applyMist(c,vW),.20)+l,1.); }`}),T=a(S,E),L=c(10,14,(D,C)=>[Math.cos(D*u)*.0125,-.2+C*1.4,Math.sin(D*u)*.0125]);l(L,()=>{});let Z=a(L,r("alb=mix(vec3(.30,.21,.10),vec3(.46,.35,.19),step(.12,fract(vP.y*7.)));",{still:1,wind:"p=umb(position);"}));Z.material.vertexShader=Z.material.vertexShader.replace("void main(){",v.replace("uniform float uDr; ","")+" void main(){");let M=g([[.2,1.39,0],[.37,1.25,0],[.42,1.17,-.07],[.315,1.23,-.12]]),R=new ai(M,24,.062,14),k=a(l(R),r("alb=mix(vec3(.060,.070,.084),vec3(.10,.11,.124),n2(vP.xy*30.)); if(vUv.x>.86)alb=vec3(.34,.22,.15);",{wind:"p=mix(vec3(.16,1.25-.60*uSit,0.),p,smoothstep(0.,.45,uUmb)); p.x+=.38*(1.-smoothstep(.55,1.,uUmb))*smoothstep(.35,1.,uv.x)*smoothstep(0.,.45,uUmb);"})),X=new Yt;X.setAttribute("position",new Ee([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),X.setIndex([0,1,2,1,3,2]),X.setAttribute("aO",new wt(new Float32Array([...Array(26)].flatMap((D,C)=>[(C+.5)/26,C*.618%1])),2)),X.instanceCount=26;let F=new Ge(X,vt({transparent:!0,depthWrite:!1,uniforms:i,vertexShader:`attribute vec2 aO; uniform float uSit,uUmb,uBr; varying float vA; varying vec2 vQ; ${v.replace("uniform float uDr; ","")} void main(){ float a=aO.x*6.2832,f=fract(uTime*(.9+.5*aO.y)+aO.y*7.); vec3 q=vec3(cos(a)*.815,1.16-.28,sin(a)*.815); vec3 p=umb(q); p.y-=f*f*1.9; p.y=max(p.y,.02); vec4 w=viewMatrix*modelMatrix*vec4(p,1.); w.xy+=vec2(position.x*.010,position.y*.13*(.3+f)); vA=uRain*smoothstep(.9,1.,uUmb)*smoothstep(0.,.08,f)*(1.-f*.7); vQ=position.xy; gl_Position=projectionMatrix*w; }`,fragmentShader:"varying float vA; varying vec2 vQ; void main(){ float a=vA*(1.-vQ.x*vQ.x)*.55; if(a<.01)discard; gl_FragColor=vec4((cGlow+cMoon*.2)*mix(vec3(1.),uAmb,.3),a); }"}));F.frustumCulled=!1,F.renderOrder=4,e.add(F);let O=[.78,0,.1],V=c(28,14,(D,C)=>{let z=D*u,N=.105+.035*Math.sin(C*Math.PI)+.006*Math.cos(C*44);return[O[0]+Math.cos(z)*N,.07+C*.36,O[2]+Math.sin(z)*N]});l(V,()=>{});let K=r("float rb=.5+.5*cos(vUv.y*44.); alb=mix(vec3(.62,.54,.40),vec3(.40,.32,.22),rb*.5);",{still:1});K.fragmentShader=K.fragmentShader.replace(/ gl_FragColor=vec4\(mix/," float fk=.90+.07*sin(uTime*9.1)+.05*sin(uTime*23.7+1.); float hot=exp(-pow((vUv.y-.36)*2.3,2.)); l=vec3(1.,.47,.13)*(1.1+2.5*hot)*uLamp*fk*(.82+.18*(1.-rb)); gl_FragColor=vec4(mix"),a(V,K).userData.lamp=1;for(let[D,C,z]of[[.05,.04,.095],[.445,.035,.088]]){let N=new Yn(z,z*1.05,C,24).translate(O[0],D,O[2]);a(l(N,()=>{}),r("alb=vec3(.055,.035,.028);",{still:1})).userData.lamp=1}let J=new vr(.085,.009,8,24,Math.PI).translate(O[0],.46,O[2]);a(l(J,()=>{}),r("alb=vec3(.07,.045,.03);",{still:1})).userData.lamp=1;let se=new Ge(new Wt(1,1),vt({transparent:!0,depthWrite:!1,blending:fn,uniforms:i,vertexShader:`varying vec2 vQ; void main(){ vQ=position.xy*2.; vec4 w=viewMatrix*modelMatrix*vec4(${O[0].toFixed(2)},.26,${O[2].toFixed(2)}+.02,1.); w.xy+=position.xy*vec2(4.6,3.6); w.z+=.25; gl_Position=projectionMatrix*w; }`,fragmentShader:"uniform float uLamp; varying vec2 vQ; void main(){ float d=length(vQ); float fk=.90+.07*sin(uTime*9.1)+.05*sin(uTime*23.7+1.); float a=(exp(-d*d*9.)*.34+exp(-d*d*2.6)*.11)*smoothstep(1.,.5,d)*uLamp*fk; gl_FragColor=vec4(vec3(1.,.44,.13)*a,1.); }"}));se.frustumCulled=!1,se.renderOrder=6,se.userData.lamp=1,e.add(se),e.rotation.y=.38,e.scale.setScalar(1.62);let he=Da(1.75,.17,12064795,.9,7.7),Y=Da(1.35,.12,9245206,1,2.2);n.add(he,Y);let te={sit:0,umb:0,bow:0,bowT:9,lookX:0,lookY:0,gx:0,gy:0,next:14,t:0},ie=D=>D*D*D*(D*(D*6-15)+10);return n.userData={K:i,S:te,bow(){te.bowT>2.8&&(te.bowT=0)},update(D,C){te.t+=D;let z=(P,$,ee)=>P<$?Math.min($,P+D/ee):Math.max($,P-D/ee);te.sit=z(te.sit,C.away?1:0,C.away?3:2.2),te.umb=z(te.umb,C.wet?1:0,2.4),te.bowT+=D;let N=te.bowT<2.8?Math.sin(Math.PI*Math.min(1,te.bowT/2.8))**1.4*.82:0;te.t>te.next&&(te.gx=(Math.random()-.5)*.9,te.gy=(Math.random()-.6)*.18,te.next=te.t+7+Math.random()*12,setTimeout(()=>{te.gx=te.gy=0},2600));let G=1-Math.exp(-D*2.4),q=C.near?C.lx:te.gx,oe=C.near?C.ly:te.gy;te.lookX+=(q-te.lookX)*G,te.lookY+=((C.away?.16:0)+oe-te.lookY)*G;let re=ie(te.sit);i.uSit.value=re,i.uBow.value=N+.46*Math.sin(Math.PI*te.sit)**1.3+.05*re,i.uLook.value.set(te.lookX,te.lookY),i.uBr.value=Math.sin(te.t*(C.away?1.05:1.5)),i.uUmb.value=te.umb,i.uLamp.value+=(C.lamp-i.uLamp.value)*(1-Math.exp(-D*1.2));let A=te.umb>.004;T.visible=Z.visible=k.visible=F.visible=A,n.updateMatrixWorld(),e.localToWorld(i.uLampP.value.set(...O).setY(.3));let j=(.92-t*re)*1.62,W=(1.475-t*re)*1.62-j,ne=i.uBow.value;for(let[P,$,ee,b]of[[he,.1,-.05,0],[Y,.08,.06,-.04]])P.position.set($,j+W*Math.cos(ne)+b,ee-W*Math.sin(ne))}},n}var nn=(n,e,t)=>new I(n,e,t),Vc=Math.PI,Kn=(n,e,t)=>Math.min(t,Math.max(e,n)),Ts={io:n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,out:n=>1-Math.pow(1-n,3),hard:n=>1-Math.pow(1-n,6),in:n=>n*n*n,lin:n=>n},uy=1.238,hy=.5,fy=(n,e=0,t=0)=>new pt().setFromEuler(new ri(t,e,n,"YXZ"));function dy(n,e){let t=Hf(),i=[],s=new Set;return t.traverse(r=>{if(!r.isMesh)return;let a=r.material;if(s.has(a)){i.push([r,a,/varying vec3 vN,vW,vP/.test(a.fragmentShader)]);return}s.add(a);let o=/varying vec3 vN,vW,vP/.test(a.fragmentShader);Object.assign(a.uniforms,{uTint:{value:new He(...n)},uPiece:{value:0},uCutY:{value:-.4},uFade:{value:0}}),a.fragmentShader=`uniform vec3 uTint; uniform float uPiece,uCutY,uFade;
`+a.fragmentShader.replace(" vec4 q_=gl_FragColor;",`${o?" if(uPiece*(vP.y-uCutY)<0.) discard;":""} if(uFade>0.&&n2(gl_FragCoord.xy*.31)<uFade) discard; gl_FragColor.rgb*=uTint; vec4 q_=gl_FragColor;`),!o&&e&&a.uniforms.uC&&a.uniforms.uC.value.set(e),i.push([r,a,o])}),{k:t,mats:i,set(r,a){i.forEach(([,o])=>o.uniforms[r].value=a)}}}var Wf=(n,e,t,i,s)=>{let r=1-s;return n.clone().multiplyScalar(r*r*r).addScaledVector(e,3*r*r*s).addScaledVector(t,3*r*s*s).addScaledVector(i,s*s*s)},py={dusk:{hit:[[2,.8],[2.33,1],[2.71,1],[3.12,.85]],cut:4.21,end:6.85},day:{hit:[[2.08,.9],[2.6,.85],[3,.9]],cut:3.79,end:7.05}};function qf(n,e,t,i){let r=new yt,a=dy([1,1,1]);r.add(a.k),r.position.copy(t.p),r.quaternion.copy(t.q),n.add(r);let o=new yt;n.add(o);let l=180,c=new Yt;c.setAttribute("position",new Ee([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),c.setIndex([0,1,2,1,3,2]);let u=new Float32Array(l*3),h=new Float32Array(l*3),d=new Float32Array(l),p=new Float32Array(l);c.setAttribute("aP",new wt(u,3)),c.setAttribute("aV",new wt(h,3)),c.setAttribute("aL",new wt(d,1)),c.instanceCount=l;let g={uSz:{value:1}},_=new Ge(c,vt({uniforms:g,transparent:!0,depthWrite:!1,blending:fn,vertexShader:`attribute vec3 aP,aV; attribute float aL; uniform float uSz; varying float vL; varying vec2 vQ; void main(){ vL=aL; vQ=position.xy; vec4 v=viewMatrix*vec4(aP,1.); vec3 vv=mat3(viewMatrix)*aV; vec2 d=normalize(vv.xy+vec2(1e-4)); float L=(.015+.03*length(aV))*aL*uSz; float w=.0055*uSz*step(.001,aL);
      v.xy+=d*position.y*L*-1.+vec2(-d.y,d.x)*position.x*w; gl_Position=projectionMatrix*v; }`,fragmentShader:"varying float vL; varying vec2 vQ; void main(){ float a=(1.-vQ.x*vQ.x)*vL*(.4+.6*(1.-vQ.y)); gl_FragColor=vec4(vec3(1.,.78,.45)*a*2.6,1.); }"}));_.frustumCulled=!1,_.renderOrder=10,o.add(_);let m=0;function f(ce,xe,Me){for(let Ne=0;Ne<xe;Ne++){let Ie=m++%l,ze=Math.random()*Vc*2,ke=(Math.random()-.5)*1.2,qe=(1+Math.random()*2.6)*Me;u.set(ce.toArray(),Ie*3),h.set([Math.cos(ze)*Math.cos(ke)*qe,Math.sin(ze)*Math.cos(ke)*qe+.8,Math.sin(ke)*qe*.6],Ie*3),p[Ie]=.25+Math.random()*.35,d[Ie]=1}}let x=!0,v=t.p,y=-1,S=0,E=0,T=-1,L=0,Z=-1,M=nn(0,0,0),R=nn(),k=nn(),X=fy(-.4,.6,.2),F=new Qe,O=new Qe,V=new Qe,K=null,J=null,se={},he="cut",Y=null,te=0,ie=!1,D=document.createElement("video");D.muted=!0,D.playsInline=!0,D.preload="auto",Object.assign(D.style,{position:"fixed",left:"0",top:"0",width:"64px",height:"40px",opacity:"0",pointerEvents:"none"}),queueMicrotask(()=>{let ce=document.getElementById("scene");ce?ce.after(D):document.body.prepend(D)});let C={},z=null;function N(ce){let xe=new Image;xe.onload=()=>{C[ce]=xe},xe.src="fight-"+ce+".jpg"}for(let ce of["dusk","day"])fetch("fight-"+ce+".mp4").then(xe=>xe.ok?xe.blob():null).then(xe=>{xe&&xe.size>1e4&&(se[ce]=URL.createObjectURL(xe),N(ce))}).catch(()=>{});let G=0,q=0,oe=0,re=ce=>ce+.4*ce*(1-ce),A=0,j=!1,W=!1,ne=0,P=0,$=0,ee=0,b=0,w=0,H=-1,ue=nn();function pe(ce){ue.set(i.ron.position.x-.7,i.ron.position.y+2,i.ron.position.z+.4),ve.uBlast.value[w++%4].set(ue.x,ue.z,ve.uTime.value,.62*ce),ve.uBlastOn.value=1,ee=Math.max(ee,1.15*ce),ve.cSpark.value.setRGB(1,.62,.3),$=Math.max($,.13*ce),E=Math.max(E,.03*ce),g.uSz.value=5,f(ue,ce>1?90:30,ce>1?2.4:1.5)}function ae(ce){let xe=py[z],Me=D.currentTime;if(te>0&&!ie){for(;A<xe.hit.length&&Me>=xe.hit[A][0];)pe(xe.hit[A++][1]);!j&&Me>=xe.cut&&(j=!0,pe(1.9),ve.cSpark.value.setRGB(1,.9,.82),$=.75,E=.075,b=1,H=0,S=.13,Z=y,L=3,D.pause()),!W&&Me>=xe.end&&(W=!0)}be(ce)}function be(ce){let xe=(Ie,ze,ke)=>Ie+(ze-Ie)*(1-Math.exp(-ce*ke)),Me=y<0?0:j?H<2.6?-.45:0:y>.25?1:0;ne=xe(ne,Me,j?2.4:2.2),ve.uCalm.value=Math.abs(ne)<.002?0:ne,P=xe(P,y>=0&&!j&&y>.25?1:0,j?1.6:1.7),$=$<.004?0:$*Math.exp(-ce*5.5),ee=ee<.004?0:ee*Math.exp(-ce*7),b=b<.01?0:b*Math.exp(-ce*6),ve.uSpark.value.set(ue.x,ue.y,ue.z,ee),H>=0&&(H+=ce,H>7&&(H=-1,ve.uBlastOn.value=0));let Ne=b*7;for(let Ie of["home","song"]){let ze=document.getElementById(Ie);ze&&(ze.style.translate=b?`${(Math.sin(b*31)*Ne).toFixed(1)}px ${(Math.cos(b*23)*Ne*.6).toFixed(1)}px`:"")}}let we=()=>{G++,!ie&&D.requestVideoFrameCallback&&D.requestVideoFrameCallback(we)};D.addEventListener("playing",()=>{D.requestVideoFrameCallback?D.requestVideoFrameCallback(we):setTimeout(()=>{G=2},120)}),D.addEventListener("ended",()=>{ie=!0,window.__fightClear=!1});function Pe(){let ce=innerWidth,xe=innerHeight,Me=.4;F.set(ce*.56,xe*.46,Math.cos(Me),Math.sin(Me)),V.w=ce*1.75}let Ue=()=>["home","song"].map(ce=>document.getElementById(ce)).filter(ce=>ce&&getComputedStyle(ce).display!=="none");function Ae(ce){let xe=F.x,Me=F.y,Ne=F.z,Ie=F.w,ze=-Ie,ke=Ne,qe=V.w,B=xe+ze*qe,Se=Me+ke*qe,Te=[];for(let Fe=0;Fe<=48;Fe++){let lt=-1.3+2.6*Fe/48,xt=-ze*Math.cos(lt)+Ne*Math.sin(lt),Ut=-ke*Math.cos(lt)+Ie*Math.sin(lt);Te.push([B+xt*qe,Se+Ut*qe,xt,Ut])}return"polygon("+(ce<0?Te.map(Fe=>[Fe[0],Fe[1]]).concat(Te.slice().reverse().map(Fe=>[Fe[0]+Fe[2]*6e3,Fe[1]+Fe[3]*6e3])):Te.map(Fe=>[Fe[0],Fe[1]]).concat([[B,Se]])).map(Fe=>Fe[0].toFixed(0)+"px "+Fe[1].toFixed(0)+"px").join(",")+")"}function Q(ce){let xe=Ue();if(ce<=0){K&&(K.forEach(qe=>qe.remove()),K=J=null,xe.forEach(qe=>{qe.style.clipPath="",qe.style.translate=""}));return}K||(J=xe.map(qe=>qe.getBoundingClientRect()),K=xe.map(qe=>{let B=qe.cloneNode(!0);return B.style.pointerEvents="none",B.setAttribute("aria-hidden","true"),qe.after(B),B}));let Me=-F.w,Ne=F.z,Ie=(Me+F.z*.45)*ce,ze=(Ne+F.w*.45)*ce,ke=qe=>qe.getBoundingClientRect();xe.forEach((qe,B)=>{let Se=J[B];qe.style.clipPath=Ae(-1).replace(/(-?\d+)px (-?\d+)px/g,(Be,Fe,lt)=>+Fe-Se.left+"px "+(+lt-Se.top)+"px"),qe.style.translate=(-Ie).toFixed(1)+"px "+(-ze).toFixed(1)+"px";let Te=K[B];Te.style.clipPath=Ae(1).replace(/(-?\d+)px (-?\d+)px/g,(Be,Fe,lt)=>+Fe-Se.left+"px "+(+lt-Se.top)+"px"),Te.style.translate=Ie.toFixed(1)+"px "+ze.toFixed(1)+"px"})}function _e(ce,xe){ve.uShock.value.set(ce.x,ce.z,ve.uTime.value,xe)}let Le={vid:D,texReady:!1,get ronA(){return he==="film"&&y>=0?re(1-q):1},get hideRonin(){return he==="film"&&y>=0&&q>=1},get plate(){return C[z]||null},get filmOn(){return he==="film"&&y>=0},get filmA(){return he==="film"&&y>=0?te:0},get active(){return y>=0},get dim(){return P},get flash(){return $},get age(){return H},from:ue,get struck(){return j},get hits(){return A},ready:!0,camOff:M,get impact(){return L},zoom:0,look:R,L:F,S:O,C:V,start(){return y>=0?!1:(z=ve.uDay.value>.02?"day":"dusk",Y=C[z]&&se[z]||null,he=Y?"film":"cut",ie=!1,te=0,G=0,q=0,oe=0,A=0,j=!1,W=!1,ve.uBlast.value.forEach(ce=>ce.w=0),window.__fightClear=!!Y,Y&&(D.src=Y,D.currentTime=0),y=0,T=-1,Pe(),O.set(0,0,0,0),V.x=V.y=V.z=0,!0)},tick(ce){if(y<0)return H>=0||ne||P>.001?be(ce):ve.uCalm.value=Math.max(0,ve.uCalm.value-ce*.8),1;if(S>0)return S-=ce,L=Z>=0?he==="film"?3:S>.07?1:2:0,0;if(L=0,Z=-1,he==="film"&&y>=1.35&&y<4.55){x=!1;let Ie=i.ron.userData.S,ze=Ie.umb<.02&&Ie.sit<.02||oe>3;if(q<=0&&!ie&&(oe+=ce)>7&&(ie=!0,window.__fightClear=!1),ze&&D.paused&&!ie&&!W&&D.play().catch(()=>{ie=!0,window.__fightClear=!1}),W?(q=Math.max(0,q-ce/.45),q<=0&&(ie=!0,window.__fightClear=!1)):ie?q=0:G>=2&&Le.texReady&&(q=Math.min(1,q+ce/.45)),te=re(q),ae(ce),E*=Math.exp(-ce*9),M.set((Math.random()-.5)*E,(Math.random()-.5)*E,0),ie&&te<=0)D.pause(),y=4.55,T=4.55-.001;else return T=y,1}y+=ce;let xe=i.ron;if(xe.updateMatrixWorld(!0),xe.localToWorld(k.set(.42,1.45,.3)),y<.35)x=!0,r.position.copy(v).add(nn(0,.1*Ts.io(y/.35),0)),r.quaternion.copy(t.q);else if(y<1.35){let Ie=(y-.35)/1,ze=Ts.io(Ie),ke=v.clone().lerp(k,.2).add(nn(0,3.2,0)),qe=v.clone().lerp(k,.75).add(nn(0,6.5,0));r.position.copy(Wf(v,ke,qe,k,ze)),r.quaternion.copy(t.q).slerp(X,Ts.io(Ie)).multiply(new pt().setFromAxisAngle(nn(0,0,1),-Vc*4*(1-Math.pow(1-Ie,1.6))*(1-Ie))),r.scale.setScalar(1+.3*ze)}else if(y<4.55)x=!1;else if(y<5.65){x=!0;let Ie=(y-4.55)/1.1,ze=Ts.io(Ie),ke=k.clone().lerp(v,.25).add(nn(0,7,0)),qe=k.clone().lerp(v,.8).add(nn(0,2.6,0));r.position.copy(Wf(k,ke,qe,v,ze)),r.quaternion.copy(X).slerp(t.q,Ts.io(Kn(Ie*1.15-.1,0,1))).multiply(new pt().setFromAxisAngle(nn(0,0,1),Vc*4*(1-Math.pow(1-Ie,1.6))*(1-Ie))),r.scale.setScalar(1.3-.3*ze)}else{let Ie=y-5.65;r.position.copy(v).add(nn(0,-.07*Math.exp(-Ie*5)*Math.cos(Ie*11),0)),r.quaternion.copy(t.q),r.scale.setScalar(1)}he==="film"?be(ce):ve.uCalm.value=y<6.2-1.2?Kn((y-.8)/.8,0,1):Math.max(0,1-(y-(6.2-1.2))*1.2),V.x=Kn((y-1.45)/.6,0,1)*(1-Kn((y-2.25)/.25,0,1)),V.y=Kn((y-2.12)/.16,0,1),V.z=Kn((y-3.95)/.5,0,1);let Me=V.y,Ne=Ts.out(Kn((y-2.42)/.4,0,1))*(1-Ts.in(Kn((y-4.25)/.25,0,1)));O.set(y<2.12?0:Math.max(.3,1-(y-2.3)*.8)*(1-Kn((y-4.45)/.4,0,1))+(y>4.42&&y<4.56?1.2:0),Ne*22,Kn((y-2.42)/1.6,0,1)*(y<4.5?1:0),Me),he==="film"?(V.x=V.y=V.z=0,O.set(0,0,0,0)):Q(Ne*22);for(let[Ie,ze]of[[1.35,"arrive"],[2.05,"glint"],[2.2,"cut"],[4.5,"release"],[5.65,"home"]])T<Ie&&y>=Ie&&!(he==="film"&&(ze==="glint"||ze==="cut"))&&(ze==="arrive"&&(g.uSz.value=3,f(k,14,1.2)),ze==="glint"&&(g.uSz.value=5,f(k.clone().add(nn(0,.4,0)),24,.6)),ze==="cut"&&(Z=y,L=1,S=.15,E=.022,_e(xe.position,1.8),g.uSz.value=6,f(k,40,2.2)),ze==="release"&&(g.uSz.value=3,f(k,14,1)),ze==="home"&&(g.uSz.value=1,f(v.clone().add(nn(0,-.02,0)),18,.7),_e(nn(v.x,0,v.z),.7),he==="film"&&xe.userData.bow()));return T=y,y>=6.2&&(y=-1,Q(0),O.set(0,0,0,0),V.x=V.y=V.z=0,x=!0,r.position.copy(v),r.quaternion.copy(t.q),r.scale.setScalar(1),he!=="film"&&(ve.uCalm.value=0)),E*=Math.exp(-ce*9),M.set((Math.random()-.5)*E,(Math.random()-.5)*E,0),1},world(ce){let xe=g.uSz.value;for(let Me=0;Me<l;Me++)d[Me]<=0||(u[Me*3]+=h[Me*3]*ce,u[Me*3+1]+=h[Me*3+1]*ce,u[Me*3+2]+=h[Me*3+2]*ce,h[Me*3+1]-=6.5*xe*.5*ce,h[Me*3]*=.985,d[Me]=Math.max(0,d[Me]-ce/p[Me]));c.attributes.aP.needsUpdate=c.attributes.aV.needsUpdate=c.attributes.aL.needsUpdate=!0},hit(ce,xe,Me,Ne){r.updateMatrixWorld(!0);let Ie=nn(0,hy,0).applyMatrix4(r.matrixWorld).project(e),ze=nn(0,-uy*.92,0).applyMatrix4(r.matrixWorld).project(e),ke=[(Ie.x+1)/2*Me,(1-Ie.y)/2*Ne],qe=[(ze.x+1)/2*Me,(1-ze.y)/2*Ne],B=qe[0]-ke[0],Se=qe[1]-ke[1],Te=Math.max(1,B*B+Se*Se),Be=Kn(((ce-ke[0])*B+(xe-ke[1])*Se)/Te,0,1);return Math.hypot(ce-ke[0]-B*Be,xe-ke[1]-Se*Be)<Math.max(22,Ne*.025)},me:r,get shown(){return x},seek(ce){y<0&&Le.start(),y=Math.max(0,ce-1/60),T=y-.001,S=0,Le.tick(1/60)}};return Le}var Fa=document.createElement("canvas");Fa.width=1280;Fa.height=512;var no=new dn(Fa);no.anisotropy=8;function Xf(n){let e=Fa.getContext("2d");e.clearRect(0,0,1280,512),e.fillStyle="#fff",e.textAlign="center",e.textBaseline="alphabetic",e.font="200px Yuji";let t=e.measureText(n).width,i=Math.min(560,200*1180/t);e.font=i+"px Yuji";let s=e.measureText(n);e.fillText(n,640,256+(s.actualBoundingBoxAscent-s.actualBoundingBoxDescent)/2),no.needsUpdate=!0}var Ii=new es(new Uint8Array(4),1,1);Ii.needsUpdate=!0;async function Yf(){let n=u=>new Promise((h,d)=>{let p=new Image;p.onload=()=>h(p),p.onerror=()=>d(new Error("missing "+u)),p.src=u}),[e,t]=await Promise.all([n("peaks.webp"),n("outline.webp")]),i=e.width,s=e.height,r=document.createElement("canvas");r.width=i,r.height=s;let a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(e,0,0);let o=a.getImageData(0,0,i,s).data;a.drawImage(t,0,0);let l=a.getImageData(0,0,i,s).data,c=new Uint8Array(i*s*4);for(let u=0;u<s;u++)for(let h=0;h<i;h++){let d=(u*i+h)*4,p=((s-1-u)*i+h)*4;c[p]=o[d],c[p+1]=o[d+1],c[p+2]=o[d+2],c[p+3]=l[d]}Ii.image={data:c,width:i,height:s},Ii.magFilter=At,Ii.minFilter=Si,Ii.generateMipmaps=!0,Ii.anisotropy=4,Ii.dispose(),Ii.needsUpdate=!0}function Zf(){let n=new Ge(new oi(300,48,32),vt({side:ln,depthWrite:!1,depthTest:!1,uniforms:{uClk:{value:no},uMt:{value:Ii},uKOnly:{value:0}},vertexShader:"varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 vD; uniform sampler2D uClk,uMt; uniform float uZoom,uKOnly;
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
  }`}));return n.renderOrder=-10,n.frustumCulled=!1,n}var $f={Projects:16757575,Career:16739166,Education:11967743,Skills:9226495,Knowledge:9433308,Learning:8316578,Life:16769162,Me:16777215,People:16777215,AIOS:16777215,Daily:11187391,History:11187391},Gc=`uniform sampler2D uClk; uniform float uZoom; uniform vec3 uCam;
  float behind(vec3 s){ vec3 d=normalize(uCam+s*(300.-dot(uCam,s))); vec2 q=(d.xy/max(-d.z,.001)-vec2(.115,.315))/vec2(.66,.264)+.5;
    if(d.z>=0.||q.x<0.||q.x>1.||q.y<0.||q.y>1.)return 0.;
    return smoothstep(.06,.45,textureLod(uClk,q,3.).a)*(1.-smoothstep(.05,.5,uZoom)); }`,Kf=240,Ot=n=>document.querySelector(n),Di=n=>n.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function jf(n,e,t){let i=[],s=new Map,r=[],a=[],o=[],l=[],c=0,u=-1,h=[],d=null,p=0,g=new yt;g.renderOrder=2,n.add(g);let _={transparent:!0,depthWrite:!1,blending:tn,blendEquation:bi,blendSrc:xs,blendDst:Rt,blendSrcAlpha:bs,blendDstAlpha:Rt},m={uVis:{value:0},uT:{value:0},uPx:{value:devicePixelRatio||1},uOn:{value:0},uClk:{value:no},uZoom:ve.uZoom,uCam:ve.uCam},f=new nt({..._,uniforms:m,vertexShader:Gc+`attribute float size,seed,hot,big; attribute vec3 color; varying vec3 vC; varying float vA,vB;
      uniform float uVis,uT,uPx,uOn;
      void main(){ vC=color; vB=big; float tw=.78+.22*sin(uT*(.7+seed*1.9)+seed*40.)*(1.-.4*big);
        vA=uVis*tw*mix(1.,.3+.9*hot,uOn)*(1.-.93*behind(normalize(position))*(1.-hot)); gl_PointSize=size*(1.+hot*.5)*uPx; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec3 vC; varying float vA,vB;
      void main(){ vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); if(r>1.)discard; float e=1.-r;
        float core=exp(-r*mix(26.,120.,vB)),halo=exp(-r*mix(4.,11.,vB))*.34*e; vec2 q=abs(p); float ray=vB*(exp(-q.y*38.-q.x*3.6)+exp(-q.x*38.-q.y*3.6))*.55*e;
        gl_FragColor=vec4(mix(vC,vec3(1.),core*.75)*(core*2.6+halo*1.3+ray*1.2),min(1.,vA*(core*1.5+halo+ray))); }`}),x=new nt({..._,uniforms:m,vertexShader:`attribute vec3 color; attribute float a,t,k; varying vec3 vC,vD; varying float vA,vT,vK; uniform float uVis;
      void main(){ vC=color; vD=position; vA=a*uVis; vT=t; vK=k; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:Gc+`uniform float uT; varying vec3 vC,vD; varying float vA,vT,vK; void main(){ float f=fract(uT*.045+vK)*5.,d=vT-f,g=exp(-d*d*(d<0.?26.:260.))*step(f,1.4);
      float ends=smoothstep(0.,.1,vT)*smoothstep(1.,.9,vT); gl_FragColor=vec4(mix(vC,vec3(1.),g*.7),min(1.,vA*(.35+.65*ends)*(1.+g*2.6))*(1.-.96*behind(normalize(vD)))); }`}),v=new nt({..._,uniforms:{...m,uNoise:ve.uNoise},side:ht,vertexShader:"attribute vec3 color; attribute float k; varying vec2 vU; varying vec3 vC,vD; varying float vK; void main(){ vU=uv*2.-1.; vC=color; vK=k; vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Gc+`uniform float uVis,uT; uniform sampler2D uNoise; varying vec2 vU; varying vec3 vC,vD; varying float vK;
      float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return texture2D(uNoise,(i+f+.5)/256.).r; } float fb(vec2 p){ return .5*n2(p)+.25*n2(p*2.1+7.)+.125*n2(p*4.3+3.)+.07*n2(p*8.7+9.); }
      void main(){ vec2 p=vU+.35*(vec2(fb(vU*1.7+vK*19.),fb(vU*1.7+vK*31.+5.))-.47); float r=dot(p,p),m=fb(vU*2.6+vK*50.+uT*.012); float a=smoothstep(1.,.0,r)*smoothstep(.3,.72,m)*uVis*.075; gl_FragColor=vec4(mix(vC,vec3(.62,.76,.95),.5)*(.6+m),a*(1.-.7*behind(normalize(vD)))); }`}),y=new nt({..._,side:ht,uniforms:{...m,uM:{value:-1}},vertexShader:"varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform float uM,uVis; varying vec2 vU; void main(){ float h=uM*1.45,d=h-vU.x,a=step(0.,d)*exp(-d*7.)*exp(-pow((vU.y-.5)*9.,2.)*(1.+d*4.))*smoothstep(0.,.1,uM)*smoothstep(1.,.6,uM); gl_FragColor=vec4(vec3(.86,.94,1.)*(1.+2.*exp(-d*60.)),a*uVis); }"}),S=new Ge(new Wt(1,1),y);S.frustumCulled=!1,S.renderOrder=5,S.visible=!1;let E=0,T=14,L=null,Z=null,M=[];function R(C,z){let N=new Map;C.forEach((P,$)=>{let ee=P.f||"Home";(N.get(ee)||N.set(ee,[]).get(ee)).push($)});let G=[...N].filter(([,P])=>P.length<3);if(G.length>1){let P=G.flatMap(([$,ee])=>(N.delete($),ee));N.set("Me",(N.get("Me")||[]).concat(P))}let q=[...N].sort((P,$)=>$[1].length-P[1].length).map(([P,$],ee)=>({f:P,v:$,r:.13+.062*Math.sqrt($.length),x:Math.cos(ee*2.4)*(.3+.2*ee),y:Math.sin(ee*2.4)*.3}));for(let P=0;P<500;P++)q.forEach(($,ee)=>{$.x*=.996,$.y*=.985,q.forEach((b,w)=>{if(w<=ee)return;let H=b.x-$.x,ue=(b.y-$.y)*1.25,pe=Math.hypot(H,ue)+1e-4,ae=($.r+b.r)*1.04-pe;if(ae>0){let be=ae*.5/pe;$.x-=H*be,b.x+=H*be,$.y-=ue*be*.8,b.y+=ue*be*.8}}),$.y=Math.max(-.62+$.r,Math.min(.62-$.r,$.y))});let oe=new Float32Array(C.length),re=new Float32Array(C.length);M=[],q.forEach((P,$)=>{let ee=P.v.length,b=[],w=[];P.v.sort((Ae,Q)=>z[Q]-z[Ae]),P.v.forEach((Ae,Q)=>{let _e=Q*2.39996+$,Le=Math.sqrt((Q+.3)/ee);b.push(Math.cos(_e)*Le),w.push(Math.sin(_e)*Le)});let H=new Map(P.v.map((Ae,Q)=>[Ae,Q])),ue=r.filter(([Ae,Q])=>H.has(Ae)&&H.has(Q)).map(([Ae,Q])=>[H.get(Ae),H.get(Q)]),pe=1.55/Math.sqrt(ee);for(let Ae=0;Ae<260;Ae++){let Q=.06*(1-Ae/260),_e=new Float32Array(ee),Le=new Float32Array(ee);for(let ce=0;ce<ee;ce++){_e[ce]-=b[ce]*.25,Le[ce]-=w[ce]*.25;for(let xe=ce+1;xe<ee;xe++){let Me=b[ce]-b[xe],Ne=w[ce]-w[xe],Ie=Math.hypot(Me,Ne)+.001,ze=Math.min(3,(pe/Ie)**3)*.5;_e[ce]+=Me/Ie*ze,Le[ce]+=Ne/Ie*ze,_e[xe]-=Me/Ie*ze,Le[xe]-=Ne/Ie*ze}}for(let[ce,xe]of ue){let Me=b[xe]-b[ce],Ne=w[xe]-w[ce],Ie=Math.hypot(Me,Ne)+.001,ze=(Ie-pe)*.3;_e[ce]+=Me/Ie*ze,Le[ce]+=Ne/Ie*ze,_e[xe]-=Me/Ie*ze,Le[xe]-=Ne/Ie*ze}for(let ce=0;ce<ee;ce++){let xe=Math.hypot(_e[ce],Le[ce])||1,Me=Math.min(xe*.2,Q)/xe;b[ce]+=_e[ce]*Me,w[ce]+=Le[ce]*Me}}let ae=Math.max(...b.map((Ae,Q)=>Math.hypot(Ae,w[Q])),.001)*1.06;P.v.forEach((Ae,Q)=>{b[Q]/=ae,w[Q]/=ae,oe[Ae]=P.x+b[Q]*P.r,re[Ae]=P.y+w[Q]*P.r});let be=new Set(ue.map(([Ae,Q])=>Ae<Q?Ae+","+Q:Q+","+Ae)),we=Array(ee).fill(1e9),Pe=Array(ee).fill(-1),Ue=Array(ee).fill(!1);we[0]=0;for(let Ae=0;Ae<ee;Ae++){let Q=-1;for(let _e=0;_e<ee;_e++)!Ue[_e]&&(Q<0||we[_e]<we[Q])&&(Q=_e);Ue[Q]=!0,Pe[Q]>=0&&M.push([P.v[Pe[Q]],P.v[Q]]);for(let _e=0;_e<ee;_e++)if(!Ue[_e]){let Le=Math.hypot(b[_e]-b[Q],w[_e]-w[Q])*(be.has(Q<_e?Q+","+_e:_e+","+Q)?.55:1);Le<we[_e]&&(we[_e]=Le,Pe[_e]=Q)}}});let A=Math.max(...q.map(P=>Math.abs(P.x)+P.r)),j=Math.max(...q.map(P=>Math.abs(P.y)+P.r)),W=.47*Math.min(1.5,Math.max(1,innerWidth/innerHeight/1.54)),ne=(P,$)=>{let ee=-.255+W+P/A*W,b=.35+$/j*.15;return new I(Math.sin(ee)*Math.cos(b),Math.sin(b),-Math.cos(ee)*Math.cos(b)).multiplyScalar(Kf)};return{pos:C.map((P,$)=>ne(oe[$],re[$])),areas:q.map((P,$)=>({f:P.f,n:P.v.length,k:$*.618%1,q:[[-1,-1],[1,-1],[1,1],[-1,1]].map(([ee,b])=>ne(P.x+ee*P.r*1.55,P.y+b*P.r*1.55)),p:ne(P.x,P.y)}))}}let k=null;function X(C){k=C,u=-1,c=0,g.clear(),s=new Map(C.map((Q,_e)=>[Q.t.toLowerCase(),_e])),r=[];let z=new Set;C.forEach((Q,_e)=>Q.l.forEach(Le=>{let ce=s.get(Le.toLowerCase());if(ce==null||ce===_e)return;let xe=_e<ce?_e+","+ce:ce+","+_e;z.has(xe)||(z.add(xe),r.push([_e,ce]))}));let N=new Array(C.length).fill(0);r.forEach(([Q,_e])=>{N[Q]++,N[_e]++});let{pos:G,areas:q}=R(C,N);i=C.map((Q,_e)=>({...Q,p:G[_e],deg:N[_e],c:new He($f[Q.f]??14673646)}));let oe=new tt,re=i.length,A=new Set(q.flatMap(Q=>i.map((_e,Le)=>[_e,Le]).filter(([_e])=>(_e.f||"Home")===Q.f).sort((_e,Le)=>Le[0].deg-_e[0].deg).slice(0,Q.n>14?2:1).map(_e=>_e[1]))),j=i.map((Q,_e)=>A.has(_e)?1:0);oe.setAttribute("big",new Ee(j,1)),oe.setAttribute("position",new Ee(i.flatMap(Q=>Q.p.toArray()),3)),oe.setAttribute("color",new Ee(i.flatMap(Q=>Q.c.toArray()),3)),oe.setAttribute("size",new Ee(i.map((Q,_e)=>j[_e]?34+Math.min(18,Q.deg):9+Math.min(7,Math.sqrt(Q.deg)*1.9)),1)),oe.setAttribute("seed",new Ee(i.map((Q,_e)=>_e*.618%1),1)),oe.setAttribute("hot",new Ee(new Float32Array(re),1)),L=new Ci(oe,f),L.frustumCulled=!1;let W=new Set(M.map(([Q,_e])=>Q<_e?Q+","+_e:_e+","+Q)),ne=r.filter(([Q,_e])=>!W.has(Q+","+_e));a=M.concat(ne),o=a.map((Q,_e)=>_e<M.length?.4:0);let P=new Set(r.map(Q=>Q.join()));l=a.map(([Q,_e])=>P.has(Q<_e?Q+","+_e:_e+","+Q));let $=new tt,ee=[],b=[],w=[],H=[],ue=[];a.forEach(([Q,_e],Le)=>{ee.push(...i[Q].p.toArray(),...i[_e].p.toArray());let ce=i[Q].c.clone().lerp(i[_e].c,.5).lerp(new He(14674674),.35);b.push(...ce.toArray(),...ce.toArray()),w.push(o[Le],o[Le]),H.push(0,1);let xe=Le*.618%1;ue.push(xe,xe)});let pe=(Q,_e,Le)=>$.setAttribute(Q,new Ee(_e,Le));pe("position",ee,3),pe("color",b,3),pe("a",w,1),pe("t",H,1),pe("k",ue,1),Z=new pr($,x),Z.frustumCulled=!1;let ae=new tt,be=[],we=[],Pe=[],Ue=[];q.forEach(Q=>{let _e=new He($f[Q.f]??14673646);for(let Le of[0,1,2,0,2,3])be.push(...Q.q[Le].toArray()),we.push(...[[0,0],[1,0],[1,1],[0,1]][Le]),Pe.push(..._e.toArray()),Ue.push(Q.k)}),ae.setAttribute("position",new Ee(be,3)),ae.setAttribute("uv",new Ee(we,2)),ae.setAttribute("color",new Ee(Pe,3)),ae.setAttribute("k",new Ee(Ue,1));let Ae=new Ge(ae,v);Ae.frustumCulled=!1,Ae.renderOrder=4,L.renderOrder=Z.renderOrder=5,g.add(Ae,Z,L,S)}function F(C){if(C===u||!L)return;u=C;let z=L.geometry.attributes.hot,N=Z.geometry.attributes.a;z.array.fill(0);for(let q=0;q<o.length;q++)N.array[q*2]=N.array[q*2+1]=C<0?o[q]:o[q]*.3;c=C<0?0:1,C>=0&&(z.array[C]=1,a.forEach(([q,oe],re)=>{l[re]&&(q===C||oe===C)&&(N.array[re*2]=N.array[re*2+1]=.95,z.array[q===C?oe:q]=.75)})),z.needsUpdate=N.needsUpdate=!0;let G=Ot("#star");C<0?G.classList.remove("on"):(G.textContent=i[C].t,G.classList.add("on"))}let O=new I;function V(C,z){if(p<.3||!i.length||document.body.classList.contains("open")||document.body.classList.contains("leaf"))return-1;let N=-1,G=225;for(let q=0;q<i.length;q++){if(O.copy(i[q].p).add(g.position).project(e),O.z>1)continue;let oe=(O.x+1)/2*innerWidth,re=(1-O.y)/2*innerHeight,A=(oe-C)**2+(re-z)**2;A<G&&(G=A,N=q)}if(N>=0){O.copy(i[N].p).add(g.position).project(e);let q=Ot("#star");q.style.left=(O.x+1)/2*innerWidth+"px",q.style.top=(1-O.y)/2*innerHeight+"px"}return N}function K(C){C=C.replace(/^---\n[\s\S]*?\n---\n/,"");let z=[],N=C.split(`
`),G=null,q=null,oe=!1,re=j=>Di(j).replace(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|([^\]]+))?\]\]/g,(W,ne,P)=>`<a class="wl${s.has(ne.toLowerCase())?"":" miss"}" data-t="${Di(ne)}">${Di(P||ne)}</a>`).replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g,'<a class="ext" data-u="$2">$1</a>').replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>").replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\{([^}]+)\}/g,"<mark>{$1}</mark>"),A=()=>{G&&(z.push(`</${G}>`),G=null),q&&(z.push("</table>"),q=null)};for(let j of N){let W=j.trimEnd();if(W.startsWith("```")){A(),oe=!oe,z.push(oe?"<pre>":"</pre>");continue}if(oe){z.push(Di(W));continue}let ne;if(ne=W.match(/^(#{1,3})\s+(.*)/))A(),z.push(`<h${ne[1].length}>${re(ne[2])}</h${ne[1].length}>`);else if(/^\|.*\|$/.test(W)){if(/^\|[\s:-]+\|/.test(W)&&!/[a-z0-9]/i.test(W))continue;q||(G&&(z.push(`</${G}>`),G=null),z.push("<table>"),q=1),z.push("<tr>"+W.slice(1,-1).split("|").map(P=>`<td>${re(P.trim())}</td>`).join("")+"</tr>")}else if((ne=W.match(/^\s*[-*]\s+(.*)/))||(ne=W.match(/^\s*\d+\.\s+(.*)/))){let P=/^\s*\d+\./.test(W)?"ol":"ul";q&&(z.push("</table>"),q=null),G!==P&&(G&&z.push(`</${G}>`),z.push(`<${P}>`),G=P),z.push(`<li>${re(ne[1])}</li>`)}else/^>\s?/.test(W)?(A(),z.push(`<blockquote>${re(W.replace(/^>\s?/,""))}</blockquote>`)):W.trim()?(A(),z.push(`<p>${re(W)}</p>`)):A()}return A(),z.join("")}function J(C){document.body.classList.toggle("leaf",C),C?(F(-1),d||se()):d=null}function se(){d=null,Ot("#lt").textContent="Notes",Ot("#lobs").hidden=!0;let C=Ot("#lfind").value.trim().toLowerCase(),z=C?i.filter(N=>N.t.toLowerCase().includes(C)||N.f.toLowerCase().includes(C)):[...i].sort((N,G)=>G.deg-N.deg).slice(0,40);Ot("#lbody").innerHTML=(h.length&&!C?`<h3>Today's 3</h3><ol>${h.map(N=>`<li>${K(N).replace(/^<p>|<\/p>$/g,"")}</li>`).join("")}</ol>`:"")+`<h3>${C?"Found":"Most linked"}</h3><ul class="idx">${z.map(N=>`<li><a class="wl" data-t="${Di(N.t)}">${Di(N.t)}</a><span>${Di(N.f||"Home")}</span></li>`).join("")||"<li>No note by that name.</li>"}</ul>`,Ot("#lfind").parentElement.hidden=!1}function he(C){t({type:"note",title:C}),document.body.classList.add("leaf"),F(-1)}function Y(C){if(!C.text){Ot("#lbody").innerHTML=`<p>Couldn't open \u201C${Di(C.title)}\u201D.</p>`;return}d=C.title,Ot("#lt").textContent=C.title,Ot("#lobs").hidden=!1,Ot("#lfind").parentElement.hidden=!0,Ot("#lbody").innerHTML=K(C.text.replace(/^(---\n[\s\S]*?\n---\n)?\s*#\s+[^\n]*\n/,"")),Ot("#lbody").scrollTop=0}let te=innerWidth/innerHeight,ie=0;addEventListener("resize",()=>{clearTimeout(ie),ie=setTimeout(()=>{let C=innerWidth/innerHeight;Math.abs(C-te)>.15&&k&&(te=C,X(k))},400)}),Ot("#lbody").addEventListener("click",C=>{let z=C.target.closest("a");z&&(z.dataset.t?he(z.dataset.t):z.dataset.u&&t({type:"url",url:z.dataset.u}))}),Ot("#lclose").onclick=()=>J(!1),Ot("#lback").onclick=()=>{d?se():J(!1)},Ot("#lobs").onclick=()=>d&&t({type:"obsidian",title:d}),Ot("#lfind").oninput=se,Ot("#lcap").addEventListener("keydown",C=>{if(C.key==="Enter"&&!C.shiftKey){C.preventDefault();let z=C.target.value.trim();z&&(t({type:"capture",text:z}),C.target.value="",C.target.placeholder="Saved to today\u2019s note \u2713",setTimeout(()=>C.target.placeholder="Jot a note \u2014 Enter saves it to today",2400))}}),addEventListener("keydown",C=>{C.key==="Escape"&&document.body.classList.contains("leaf")&&(C.stopPropagation(),J(!1))},!0);function D(C){h=C||[];let z=Ot("#today3");z.innerHTML=h.length?h.map(N=>`<li><span>${Di(N.replace(/\[\[([^\]|]+)(\|[^\]]+)?\]\]/g,"$1").replace(/\*\*/g,""))}</span></li>`).join(""):""}return{group:g,get count(){return i.length},receive(C){if(C.type==="vault"){C.notes=C.notes.filter(N=>N.f!=="Daily"&&N.f!=="History");let z=JSON.stringify(C.notes.map(N=>[N.t,N.l.length]));z!==this._k&&(this._k=z,X(C.notes)),D(C.today),!d&&document.body.classList.contains("leaf")&&se()}else C.type==="noteText"&&Y(C)},tick(C,z,N){g.position.copy(e.position);let G=N?0:.16+.84*(1-Math.min(1,ve.uDay.value*1.6));if(p+=(G-p)*Math.min(1,C*2),m.uVis.value=p,m.uT.value=z,m.uOn.value+=(c-m.uOn.value)*Math.min(1,C*6),E+=C,E>T&&p>.6){E=0,T=18+Math.random()*40;let q=-.35+Math.random()*.8,oe=.42+Math.random()*.12,re=new I(Math.sin(q)*Math.cos(oe),Math.sin(oe),-Math.cos(q)*Math.cos(oe));S.position.copy(re).multiplyScalar(Kf),S.lookAt(e.position.clone().sub(g.position)),S.rotateZ(-.35-Math.random()*.5+(Math.random()<.4?Math.PI+.8:0)),S.scale.set(62,5,1),S.visible=!0}S.visible&&(y.uniforms.uM.value=E/.95,E>.95&&(S.visible=!1)),g.visible=p>.01},move(C,z){let N=V(C,z);return F(N),N>=0},click(C,z){let N=V(C,z);return N<0?!1:(he(i[N].t),!0)},panel:J,open:he}}function Jf(){let n=new Wt(220,84,150,90);n.rotateX(-Math.PI/2),n.translate(0,0,-34);let e=new Ge(n,vt({vertexShader:"varying vec3 vW; void main(){ vec3 p=position; p.x+=floor(uCam.x/2.)*2.; p.y=terrain(p.xz)-.02; vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:`varying vec3 vW; void main(){ float n=fbm(vW.xz*1.3); float g=gust(vW.xz); float d=length(vW-uCam);
    vec3 c=cMist*(.05+.1*n)+cGlow*(.05+.3*g)*smoothstep(10.,36.,d)*(.5+.6*n); gl_FragColor=vec4(applyMist(c,vW),1.); }`}));return e.frustumCulled=!1,e}function Wc(n,e,t,i,s,r,a,o,l,c){let u=$n(c),h=new Yt,d=[],p=[];for(let f=0;f<=l;f++){let x=f/l;if(d.push(-1,x,0,1,x,0),f<l){let v=f*2;p.push(v,v+1,v+2,v+1,v+3,v+2)}}h.setAttribute("position",new Ee(d,3)),h.setIndex(p);let g=new Float32Array(n*4),_=new Float32Array(n*4);for(let f=0;f<n;f++)g.set([u()*e,t+(i-t)*Math.pow(u(),s),r+(a-r)*Math.pow(u(),1.5),u()*6.283],f*4),_.set([u(),u(),u(),o*(.6+.7*u())],f*4);h.setAttribute("aO",new wt(g,4)),h.setAttribute("aQ",new wt(_,4)),h.instanceCount=n;let m=new Ge(h,vt({side:ht,uniforms:{uW:{value:e}},vertexShader:`attribute vec4 aO,aQ; uniform float uW; varying vec3 vW; varying vec3 vI; varying float vS;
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
    gl_FragColor=vec4(applyMist(c,vW),1.); }`}));return m.frustumCulled=!1,m}function my(){let n=document.createElement("canvas");n.width=256,n.height=512;let e=n.getContext("2d"),t=$n(99);e.lineCap="round";let i=r=>[70+70*r*r,505-455*r];for(let r=0;r<19;r++){let a=.12+.82*r/19,[o,l]=i(a),c=r%2?1:-1,u=(150-70*a)*(.8+.4*t());for(let h=0;h<34;h++){let d=h/34,p=o+c*18*Math.sin(d*2.2)+d*u*.5,g=l-u*.86*d+d*d*u*.42;for(let _=0;_<5;_++){let m=-1.15+t()*1.7,f=9+t()*17;e.strokeStyle=`rgba(255,255,255,${.22+.4*t()})`,e.lineWidth=.7+t()*1.1,e.beginPath(),e.moveTo(p,g),e.lineTo(p+Math.cos(m)*f,g+Math.sin(m)*f),e.stroke()}}}let s=new dn(n);return s.anisotropy=4,s}function Qf(n,e,t,i,s,r){let a=$n(r),o=new Yt,l=[],c=[],u=7;for(let m=0;m<=u;m++)if(l.push(-.5,m/u,0,.5,m/u,0),m<u){let f=m*2;c.push(f,f+1,f+2,f+1,f+3,f+2)}o.setAttribute("position",new Ee(l,3)),o.setIndex(c);let h=new Float32Array(n*4),d=new Float32Array(n*2),p=[];for(let m=0;m<n;m++)p.push([a()*e,t+(i-t)*Math.pow(a(),s),.95+.75*a(),a()*6.28]);p.sort((m,f)=>m[1]-f[1]),p.forEach((m,f)=>{h.set(m,f*4),d.set([a(),a()],f*2)}),o.setAttribute("aO",new wt(h,4)),o.setAttribute("aQ",new wt(d,2)),o.instanceCount=n;let g=m=>{let f=new Ge(o,vt({side:ht,transparent:!m,depthWrite:m,uniforms:{uW:{value:e},uT:{value:m?null:my()}},vertexShader:`attribute vec4 aO; attribute vec2 aQ; uniform float uW; varying vec2 vUv; varying vec3 vW; varying float vG;
  void main(){ float x=mod(aO.x-uCam.x+uW*.5,uW)-uW*.5+uCam.x; vec2 b=vec2(x,aO.y); float g=gust(b); float H=aO.z*mix(1.,.66,uLow)*mix(.8,1.1,n2(b*.4));
    ${m?"float t=position.y*.74; float w=.007;":"float t=.62+position.y*.6; float w=.25*(.75+.6*aQ.x);"}
    float a=(.16+.62*g+.13*sin(uTime*2.3+aO.w*.6+b.x*.5)*(.4+g))*t*(1.+t*.35); vec3 p=vec3(b.x+H*t*sin(a),terrain(b)+H*t*cos(a),b.y);
    p.x+=position.x*w*cos(a); p.y-=position.x*w*sin(a); vec2 pd=b-uPtr.xy; float pk=uPtr.z*exp(-dot(pd,pd)/.9); p.xz+=normalize(pd+vec2(.0001))*pk*H*t*.8; p.y-=pk*H*t*t*.3; vec2 sd=b-uShock.xy; float st=uTime-uShock.z,sl=length(sd); float sk=uShock.w*step(0.,st)*exp(-st*1.5)*exp(-pow((sl-st*3.4)/.45,2.)); p.xz+=sd/max(sl,.001)*sk*H*t; p.y-=sk*H*t*t*.4; vUv=vec2(position.x+.5,position.y); vW=p; vG=g;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`uniform sampler2D uT; varying vec2 vUv; varying vec3 vW; varying float vG;
  void main(){ vec3 rd=normalize(vW-uCam); float back=pow(max(dot(rd,uMoon),0.),5.);
    ${m?"vec3 c=cInk+vec3(.06,.05,.03); float al=1.;":`float al=texture2D(uT,vUv).a; if(al<.03) discard;
    float sh=texture2D(uT,vUv+vec2(.05,.035)).a; vec3 c=mix(vec3(.10,.095,.085),vec3(.36,.345,.31),vUv.y*.6+.4*vG)*(1.-.62*sh)+cMoon*back*(.95-.8*al*sh)*(.4+.55*vG); c=mix(c,vec3(.50,.54,.56)*(1.-.5*sh),max(uFrost,uSnow)*.55); al*=smoothstep(1.1,2.4,length(vW-uCam));`}
    gl_FragColor=vec4(applyMist(c,vW),al); }`}));return f.frustumCulled=!1,f.renderOrder=m?0:3,f},_=new yt;return _.add(g(!0),g(!1)),_}function vy(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d"),t=$n(321);e.lineCap="round",e.lineJoin="round";let i=256,s=338,r=(l,c,u,h,d)=>{let p=[];for(let g=0;g<=22;g++){let _=g/22,m=l+u*_*_*1.9,f=c*_;p.push([g?p[g-1][0]+Math.cos(m)*c/22:i+Math.cos(l)*9,g?p[g-1][1]+Math.sin(m)*c/22:s+Math.sin(l)*7])}for(let g=1;g<p.length;g++){let _=g/p.length,m=h*Math.sin(Math.PI*Math.min(1,.16+_*.84))*(1+.22*Math.sin(_*21+l*9)),f=d*(.55+.6*Math.sin(_*2.6));e.strokeStyle=`rgb(${Math.min(255,120+135*f)|0},${8+46*f*f|0},${14+38*f*f|0})`,e.lineWidth=Math.max(1.2,m),e.beginPath(),e.moveTo(...p[g-1]),e.lineTo(...p[g]),e.stroke()}e.strokeStyle=`rgba(255,${120*d|0},${96*d|0},.45)`,e.lineWidth=1,e.beginPath(),p.forEach((g,_)=>_?e.lineTo(g[0]-1,g[1]-1.2):e.moveTo(...g)),e.stroke()},a=l=>{let c=172+t()*50,u=l<-Math.PI/2?-1:1,h=i+Math.cos(l)*c*1.05,d=s+Math.sin(l)*c*.86-18,p=i+Math.cos(l)*c*.95,g=s+Math.sin(l)*c*.25+12;e.strokeStyle="rgba(196,26,34,.92)",e.lineWidth=2.5,e.beginPath(),e.moveTo(i,s),e.quadraticCurveTo(p,g,h,d),e.stroke(),e.fillStyle="#5b1416",e.beginPath(),e.ellipse(h,d,5.4,2.3,l+.9*u,0,7),e.fill(),e.fillStyle="rgba(240,190,90,.8)",e.fillRect(h-1,d-1,2,2)};e.strokeStyle="#31402a",e.lineWidth=8,e.beginPath(),e.moveTo(i,s),e.lineTo(i+3,512),e.stroke(),e.strokeStyle="rgba(130,150,96,.6)",e.lineWidth=2,e.beginPath(),e.moveTo(i-2,s),e.lineTo(i+1,512),e.stroke();for(let l=0;l<17;l++)a(-Math.PI*(.04+.92*(l+t()*.5)/17));for(let l=0;l<2;l++)for(let c=0;c<19;c++){let u=(c+.5+(t()-.5)*.6)/19,h=-Math.PI*(.02+.96*u),d=u<.5?1:-1;r(h,(l?118:142)*(.82+.32*t()),d*(l?.62:.78)*(.7+.7*t())*(.55+.9*Math.abs(u-.5)*1.4),l?7.2:6,l?.6+.5*t():.25+.4*t())}let o=new dn(n);return o.anisotropy=8,o}function ed(n,e,t){let i=$n(t),s=new Yt;s.setAttribute("position",new Ee([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0],3)),s.setIndex([0,1,2,1,3,2]);let r=[],a=[];for(let l=0;l<16;l++)a.push([i()*e,4-13*Math.pow(i(),1.2)]);for(let l=0;l<n;l++){let c=a[l%16],u=i()*6.28,h=Math.sqrt(i())*1.5;r.push([c[0]+Math.cos(u)*h*1.5,Math.min(4.2,c[1]+Math.sin(u)*h*.8),.62+.3*i(),i()*6.28])}r.sort((l,c)=>l[1]-c[1]),s.setAttribute("aO",new wt(new Float32Array(r.flat()),4)),s.instanceCount=n;let o=new Ge(s,vt({side:ht,transparent:!0,depthWrite:!1,uniforms:{uW:{value:e},uT:{value:vy()}},vertexShader:`attribute vec4 aO; uniform float uW; varying vec2 vUv; varying vec3 vW;
  void main(){ float x=mod(aO.x-uCam.x+uW*.5,uW)-uW*.5+uCam.x; vec2 b=vec2(x,aO.y); float g=gust(b); vec3 p=vec3(b.x+g*.24+.035*sin(uTime*3.+aO.w)*(.4+g),terrain(b)+aO.z,b.y);
   p.xy+=vec2(position.x*(fract(aO.w*7.)>.5?1.:-1.),position.y-.34)*(.36+.1*fract(aO.w*3.)); vUv=position.xy+vec2(.5,0.); vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`uniform sampler2D uT; varying vec2 vUv; varying vec3 vW; void main(){ vec4 t=texture2D(uT,vUv); if(t.a<.05) discard;
   vec3 c=pow(t.rgb,vec3(2.2)); c*=mix(vec3(.80,.86,.9),vec3(1.12,1.0,.92),fract(vW.x*1.37+vW.z*.71)); float bk=pow(max(dot(normalize(vW-uCam),uMoon),0.),4.); c*=.16+.42*vUv.y*vUv.y+.5*bk*vUv.y; gl_FragColor=vec4(applyMist(c,vW),t.a); }`}));return o.frustumCulled=!1,o.renderOrder=2,o}var _r={uPet:{value:0},uMuch:{value:1},cA:{value:new He},cB:{value:new He}};function td(n){let e=document.createElement("canvas");e.width=256,e.height=128;let t=e.getContext("2d");t.fillStyle="#fff",t.save(),t.translate(64,70),t.beginPath();for(let o=0;o<7;o++){let l=-Math.PI/2+(o-3)*.74,c=[34,46,56,62,56,46,34][o];t.moveTo(0,0),t.quadraticCurveTo(Math.cos(l-.3)*c*.6,Math.sin(l-.3)*c*.6,Math.cos(l)*c,Math.sin(l)*c),t.quadraticCurveTo(Math.cos(l+.3)*c*.6,Math.sin(l+.3)*c*.6,0,0)}t.fill(),t.fillRect(-1.5,0,3,44),t.restore(),t.translate(192,64),t.beginPath(),t.moveTo(0,50),t.bezierCurveTo(-46,22,-44,-34,-12,-50),t.lineTo(0,-36),t.lineTo(12,-50),t.bezierCurveTo(44,-34,46,22,0,50),t.fill();let i=$n(5),s=new Yt;s.setAttribute("position",new Ee([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),s.setIndex([0,1,2,1,3,2]);let r=new Float32Array(n*4);for(let o=0;o<n*4;o++)r[o]=i();s.setAttribute("aO",new wt(r,4)),s.instanceCount=n;let a=new Ge(s,vt({side:ht,transparent:!0,depthWrite:!1,uniforms:{uT:{value:new dn(e)},..._r},vertexShader:`attribute vec4 aO; uniform float uPet,uMuch; varying vec2 vUv; varying vec3 vW; varying float vL,vR;
  void main(){ float sp=mix(1.5,.95,uPet)+aO.w*mix(2.1,1.3,uPet); float W=18.; float t=uTime*sp+aO.x*W; vec3 o; o.x=mod(t-uCam.x,W)-W*.5+uCam.x; o.z=uCam.z-1.9-aO.y*13.;
    o.y=.5+aO.z*3.8+.45*sin(t*.7+aO.y*20.)+.15*sin(t*1.9); float a=t*1.7+aO.z*9.,b=t*1.1+aO.x*9.;
    vec3 p=position*(.028+.024*aO.w)*mix(1.,.62,uPet)*step(fract(aO.x*7.31+aO.z*3.7),uMuch); p.xy=mat2(cos(a),-sin(a),sin(a),cos(a))*p.xy; vec3 q=vec3(p.x,p.y*cos(b),p.y*sin(b));
    vL=abs(cos(b)); vR=aO.w; vUv=vec2((position.x*.5+.5+step(.5,uPet))*.5,position.y*.5+.5); vW=o+q; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,fragmentShader:`uniform sampler2D uT; uniform vec3 cA,cB; varying vec2 vUv; varying vec3 vW; varying float vL,vR; void main(){ float a=texture2D(uT,vUv).a; if(a<.1) discard;
    vec3 rd=normalize(vW-uCam); vec3 c=mix(cA,cB,vR)*(.45+.6*vL)*(1.+1.4*pow(max(dot(rd,uMoon),0.),8.)); gl_FragColor=vec4(applyMist(c,vW),a); }`}));return a.frustumCulled=!1,a.renderOrder=5,a}function nd(n=210){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d");t.fillStyle="#fff",t.translate(32,32),t.beginPath(),t.moveTo(0,28),t.bezierCurveTo(-26,12,-24,-20,-6,-28),t.lineTo(0,-20),t.lineTo(6,-28),t.bezierCurveTo(24,-20,26,12,0,28),t.fill();let i=$n(83),s=new Yt;s.setAttribute("position",new Ee([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),s.setIndex([0,1,2,1,3,2]);let r=new Float32Array(n*4),a=new Float32Array(n*4);for(let l=0;l<n*4;l++)r[l]=i(),a[l]=i();s.setAttribute("aO",new wt(r,4)),s.setAttribute("aQ",new wt(a,4)),s.instanceCount=n;let o=new Ge(s,vt({side:ht,transparent:!0,depthWrite:!1,uniforms:{uT:{value:new dn(e)},uAge:{value:-1},uFrom:{value:new I}},vertexShader:`attribute vec4 aO,aQ; uniform float uAge; uniform vec3 uFrom; varying vec2 vUv; varying vec3 vW; varying float vL,vA;
  void main(){ float t=max(uAge-aQ.x*.55,0.); float e=1.-exp(-t*(.85+.7*aQ.y));
    vec3 a=uFrom+vec3((aO.x-.5)*2.2,(aO.y-.3)*2.4,0.), b=vec3(uCam.x+(aO.x-.5)*13.-2.2,.6+aO.y*3.6,uCam.z-3.-aO.z*aO.z*12.);
    vec3 o=mix(a,b,e); o.y+=1.5*sin(3.1416*e)*(.4+aQ.z); o.x+=1.15*t*e+.35*sin(t*2.1+aO.w*20.)*e; o.y+=.22*sin(t*2.7+aO.x*17.)*e-.22*t*e;
    float k=t*(3.2+3.*aQ.z)+aO.w*9.,l=t*2.3+aQ.w*9.; vec3 p=position*(.022+.024*aQ.w)*(1.+2.6*(1.-e)); p.xy=mat2(cos(k),-sin(k),sin(k),cos(k))*p.xy;
    vL=abs(cos(l)); vA=step(0.,uAge)*smoothstep(0.,.25,t)*smoothstep(5.6,3.6,t); vUv=position.xy*.5+.5; vW=o+vec3(p.x,p.y*cos(l),p.y*sin(l)); gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,fragmentShader:`uniform sampler2D uT; varying vec2 vUv; varying vec3 vW; varying float vL,vA; void main(){ float a=texture2D(uT,vUv).a*vA; if(a<.03) discard;
    vec3 c=mix(vec3(.10,.003,.005),vec3(.30,.014,.016),vL)*(1.+.9*pow(max(dot(normalize(vW-uCam),uMoon),0.),6.)); gl_FragColor=vec4(applyMist(c,vW),a); }`}));return o.frustumCulled=!1,o.renderOrder=6,o.visible=!1,o}function id(n=90){let e=$n(61),t=new Yt;t.setAttribute("position",new Ee([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),t.setIndex([0,1,2,1,3,2]);let i=new Float32Array(n*4);for(let r=0;r<n*4;r++)i[r]=e();t.setAttribute("aO",new wt(i,4)),t.instanceCount=n;let s=new Ge(t,vt({transparent:!0,depthWrite:!1,blending:fn,uniforms:{uAmt:{value:0}},vertexShader:`attribute vec4 aO; uniform float uAmt; varying vec2 vQ; varying float vB; void main(){ float t=uTime*(.16+.16*aO.w)+aO.x*40.; vec3 p; p.x=mod(aO.x*24.+1.3*sin(t)+.6*sin(t*2.3+aO.y*9.)-uCam.x,24.)-12.+uCam.x; p.z=uCam.z-2.4-aO.y*aO.y*17.+.8*cos(t*.8); p.y=terrain(p.xz)+.55+aO.z*1.25+.28*sin(t*1.7+aO.z*8.);
    float ph=fract(uTime*(.13+.09*aO.z)+aO.w); vB=smoothstep(0.,.10,ph)*smoothstep(.46,.12,ph)*uAmt; float s=.018+.10*vB; vQ=position.xy; vec4 v=viewMatrix*vec4(p,1.); v.xy+=position.xy*s; gl_Position=projectionMatrix*v; }`,fragmentShader:"varying vec2 vQ; varying float vB; void main(){ float d=length(vQ); if(d>1.) discard; float a=exp(-d*d*42.)*3.2+exp(-d*d*7.)*.26*(1.-d); gl_FragColor=vec4(vec3(.78,1.,.28)*a*vB,1.); }"}));return s.frustumCulled=!1,s.renderOrder=8,s}function sd(n=11){let e=new Yt,t=[],i=[],s=[],r=u=>{let h=t.length/3;[[0,.1,-.02],[0,-.16,0],[.3,.13,0],[.3,-.1,0],[.66,.05,0],[.66,-.09,0],[1,-.16,0]].forEach(d=>{t.push(d[0]*u,0,d[1]),i.push(d[0])}),[[0,1,2],[1,3,2],[2,3,4],[3,5,4],[4,5,6]].forEach(d=>s.push(...d.map(p=>h+p)))};r(1),r(-1);let a=t.length/3;[[0,0,.46],[-.045,0,.16],[.045,0,.16],[-.06,0,-.12],[.06,0,-.12],[-.07,0,-.36],[.07,0,-.36]].forEach(u=>{t.push(...u),i.push(0)}),[[0,1,2],[1,3,2],[2,3,4],[3,5,4],[4,5,6]].forEach(u=>s.push(...u.map(h=>a+h))),e.setAttribute("position",new Ee(t,3)),e.setAttribute("aX",new Ee(i,1)),e.setIndex(s);let o=$n(17),l=new Float32Array(n*4);for(let u=0;u<n;u++){let h=Math.ceil(u/2),d=u%2?1:-1;l.set([-h*1.5+(o()-.5)*.6,(o()-.5)*.7-h*.1,d*h*1.15+(o()-.5)*.5,o()],u*4)}e.setAttribute("aO",new wt(l,4)),e.instanceCount=n;let c=new Ge(e,vt({side:ht,uniforms:{uAt:{value:new I},uDir:{value:1},uSz:{value:1}},vertexShader:`attribute float aX; attribute vec4 aO; uniform vec3 uAt; uniform float uDir,uSz; varying vec3 vW; void main(){ float t=uTime*(6.4+aO.w*.9)+aO.w*20.; float gl=smoothstep(.25,.55,sin(uTime*.45+aO.w*9.+aO.x*.3)); float f=sin(t)*mix(.62,.06,gl)+.10; float f2=sin(t-.9)*mix(.75,.05,gl);
    vec3 p=position; float s=sign(p.x); p.y+=aX*f+max(aX-.3,0.)*f2*.8; p.x=s*abs(p.x)*(1.-.18*abs(f)); p.y+=-.10*sin(t)*(1.-gl);
    vec3 q=vec3(p.z*uDir,p.y,p.x); q.y+=.28*q.z; vec3 o=aO.xyz; o.x*=uDir; o.y+=.25*sin(uTime*.8+aO.w*12.); vec3 w=uAt+o+q*uSz; vW=w; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:"varying vec3 vW; void main(){ vec3 c=cInk*.7; vec3 m=applyMist(c,vW); gl_FragColor=vec4(mix(c*uAmb,m,.42),1.); }"}));return c.frustumCulled=!1,c.visible=!1,c}function rd(){let n=new yt;return[-5,-11,-19,-30].forEach((e,t)=>{let i=new Wt(130,4.5+t*1.6),s=new Ge(i,vt({transparent:!0,depthWrite:!1,uniforms:{uZ:{value:e},uA:{value:[.26,.36,.46,.5][t]}},vertexShader:"uniform float uZ; varying vec2 vUv; varying vec3 vW; void main(){ vUv=uv; vec3 p=vec3(position.x+uCam.x,position.y+1.1+terrain(vec2(uCam.x,uZ)),uZ); vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:`uniform float uA,uZ; varying vec2 vUv; varying vec3 vW; void main(){ float n=fbm(vec2(vW.x*.13-uTime*.1+uZ,vW.y*.5+uTime*.02)); float a=smoothstep(.36,.75,n)*smoothstep(0.,.35,vUv.y)*smoothstep(1.,.45,vUv.y)*uA;
   gl_FragColor=vec4(mistCol(normalize(vW-uCam))*1.12,a); }`}));s.frustumCulled=!1,s.renderOrder=1,n.add(s)}),n}function od(n=7){let t=new Yt,i=[],s=[];for(let a=0;a<=220;a++)if(i.push(a/220,-1,0,a/220,1,0),a<220){let o=a*2;s.push(o,o+1,o+2,o+1,o+3,o+2)}t.setAttribute("position",new Ee(i,3)),t.setIndex(s),t.setAttribute("aI",new wt(new Float32Array([...Array(n).keys()]),1)),t.instanceCount=n;let r=new Ge(t,vt({side:ht,transparent:!0,depthWrite:!1,vertexShader:`attribute float aI; varying float vA,vS; float hh(float q){ return fract(sin(q*91.7)*4758.5); }
  vec3 path(float u,vec4 r,float L){ float curl=step(.4,r.w)*(.24+.16*r.x); float f=6.2832*smoothstep(.44,.58,u); return vec3(u*L*.82+curl*sin(f), .34*sin(u*5.+r.x*6.28)+.13*sin(u*11.+r.y*9.)+curl*(1.-cos(f)), .5*sin(u*3.+r.z*6.)); }
  void main(){ float P=4.6+hh(aI)*2.4, q=uTime/P+hh(aI+7.), c=floor(q), h=fract(q)*1.55; vec4 r=vec4(hh(aI+c*3.1),hh(aI+c*5.3+1.),hh(aI+c*7.7+2.),hh(aI+c*2.9+4.));
    float u=position.x,L=7.+4.*r.y; vec3 o=vec3(uCam.x-8.5+r.x*8.,.95+r.y*2.1,uCam.z-5.4-r.z*6.);
    vec3 a=path(u,r,L),b=path(u+.003,r,L); vec2 t=normalize(b.xy-a.xy); float tail=smoothstep(h-.52,h-.06,u)*smoothstep(h,h-.03,u)*smoothstep(0.,.12,u)*smoothstep(1.,.85,u);
    vec3 p=o+a; p.xy+=vec2(-t.y,t.x)*position.y*(.003+.013*tail); vA=tail*tail*(.42+.3*r.w); vS=position.y; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:"varying float vA,vS; void main(){ float a=vA*pow(max(1.-vS*vS,0.),1.5); if(a<.004) discard; gl_FragColor=vec4(mix(cGlow,cMoon,.7)*.95,a); }"}));return r.frustumCulled=!1,r.renderOrder=6,r}function ad(n=3400){let e=$n(77),t=new Yt;t.setAttribute("position",new Ee([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),t.setIndex([0,1,2,1,3,2]);let i=new Float32Array(n*4);for(let r=0;r<n*4;r++)i[r]=e();t.setAttribute("aO",new wt(i,4)),t.instanceCount=n;let s=new Ge(t,vt({side:ht,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 aO; varying float vA; varying vec2 vQ; void main(){ float amt=max(uRain,uSnow), s=step(uRain,uSnow); float on=step(aO.w,amt);
    float sp=mix(9.+3.*aO.x,.75+.5*aO.x,s); vec3 b; float fy=fract(aO.y-uTime*sp/7.); b.y=fy*7.-.4; float drift=mix(.22,.9,s)*(1.-fy)*7.;
    b.x=mod(aO.x*37.+drift+s*.5*sin(uTime*.9+aO.z*30.)-uCam.x,18.)-9.+uCam.x; b.z=uCam.z-.9-aO.z*aO.z*15.;
    vec2 q=mix(vec2(.0016+.0026*aO.z,.30+.30*aO.w),vec2(.022+.02*aO.x),s); vec3 p=b+vec3(position.x*q.x+(1.-s)*position.y*q.y*-.22, (position.y-s*.5)*q.y*(1.+s), 0.);
    vQ=vec2(position.x,position.y*2.-1.); vA=on*mix(.22+.36*aO.z,.85,s)*smoothstep(0.,.8,b.y-terrain(b.xz)); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:"varying float vA; varying vec2 vQ; void main(){ float s=step(uRain,uSnow); float a=vA*mix(max(1.-abs(vQ.x),0.)*smoothstep(1.,.2,abs(vQ.y)),smoothstep(1.,.2,length(vQ)),s); if(a<.004) discard; gl_FragColor=vec4(cGlow*1.15+cMoon*.12+s*.22,a); }"}));return s.frustumCulled=!1,s.renderOrder=7,s}var qc={Action:["#8f1216","#f1e6cf"],Adventure:["#1f4a3a","#f1e6cf"],Creative:["#e9dfc8","#17181a"],Puzzle:["#4a2350","#f3e3c6"],Racing:["#c46a12","#1a1410"],Sandbox:["#16384a","#f1e6cf"],Social:["#1a1817","#d8a650"],Sports:["#2b5f86","#f6eedb"],Strategy:["#5a3a1c","#f1e0bd"],Other:["#3c4448","#f1e6cf"]},za=13,ld=2.95,gy=.35,xy=n=>new Promise(e=>{if(!n)return e(null);let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src=n});async function yy(n,e){let s=document.createElement("canvas");s.width=512,s.height=1536;let r=s.getContext("2d"),[a,o]=n.add?qc.Creative:qc[n.genre]||qc.Other;r.fillStyle=a,r.fillRect(0,0,512,1536);let l=e*77+9,c=()=>(l=l*16807%2147483647)/2147483647;r.globalAlpha=.06;for(let p=0;p<900;p++)r.fillStyle=c()>.5?"#000":"#fff",c()>.5?r.fillRect(0,c()*1536,512,1):r.fillRect(c()*512,0,1,1536);r.globalAlpha=1,r.fillStyle=o,r.globalAlpha=.92,r.fillRect(0,1386,512,12),r.fillRect(0,1414,512,5),n.add||(r.globalAlpha=.95,r.font="76px Yuji",r.textAlign="center",r.textBaseline="middle",r.fillText(n.genre,512/2,62)),r.beginPath(),r.arc(512/2,300,176,0,7),r.lineWidth=13,r.strokeStyle=o,r.setLineDash([]),r.stroke(),r.globalAlpha=1;let u=n.add?null:await xy(n.icon);u?r.drawImage(u,512/2-128,172,256,256):(r.fillStyle=o,r.font="230px Yuji",r.textAlign="center",r.textBaseline="middle",r.fillText(n.add?"+":n.name[0],512/2,308)),r.save(),r.translate(512/2,540),r.rotate(Math.PI/2),r.fillStyle=o,r.textAlign="left",r.textBaseline="middle";let h=216;do r.font=h+"px Yuji",h-=6;while(r.measureText(n.name).width>830&&h>50);r.fillText(n.name,0,0),r.restore();let d=new dn(s);return d.colorSpace=Ht,d.anisotropy=8,d}async function cd(n){let e=new yt;for(let t=0;t<n.length;t++){let i=new yt,s=n[t].x,r=gy-t%2*.55,a=pn(s,r);i.position.set(s-.62,a,r),i.rotation.z=(t%3-1)*.018;let o=vt({vertexShader:"varying vec3 vN,vW; void main(){ vN=mat3(modelMatrix)*normal; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:"varying vec3 vN,vW; void main(){ float l=.25+.75*max(dot(normalize(vN),normalize(vec3(-.5,.3,.6))),0.); gl_FragColor=vec4(applyMist(vec3(.13,.09,.055)*l+cMoon*.03,vW),1.); }"}),l=new Ge(new Yn(.022,.03,3.75,10),o);l.position.y=1.8;let c=new Ge(new Yn(.015,.015,1.16,8),o);c.rotation.z=Math.PI/2,c.position.set(.54,3.56,0);let u={uT:{value:await yy(n[t],t)},uS:{value:t*2.7},uHot:{value:0}},h=new Wt(1.02,2.95,26,44);h.translate(.54,-1.475,0);let d=new Ge(h,vt({uniforms:u,side:ht,vertexShader:`uniform float uS; varying vec2 vUv; varying vec3 vW,vN;
      vec3 f(vec2 q){ float s=q.x, d=-q.y/2.95; float g=.35+.65*gust((modelMatrix*vec4(0.,0.,0.,1.)).xz); float a=d*(.3+.7*s)*g;
        float z=.17*a*sin(s*3.6-d*4.4-uTime*3.1+uS)+.06*a*sin(s*8.-d*9.-uTime*5.3+uS*2.)-.22*a*d; return vec3(q.x+.2*a*d*d,q.y+.1*a*d*s,z); }
      void main(){ vUv=uv; vec3 p=f(position.xy),dx=f(position.xy+vec2(.02,0.))-p,dy=f(position.xy+vec2(0.,.02))-p; vN=normalize(mat3(modelMatrix)*cross(dx,dy)); p.y+=3.54; vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform sampler2D uT; uniform float uHot; varying vec2 vUv; varying vec3 vW,vN;
      void main(){ vec3 t=texture2D(uT,vUv).rgb; vec3 n=normalize(vN); if(n.z<0.)n=-n; float l=.2+.9*pow(max(dot(n,normalize(vec3(-.55,.25,.8))),0.),1.6);
        vec3 c=t*l*mix(.58,1.12,uHot)*vec3(1.,.97,.92)+t*cMoon*.1; gl_FragColor=vec4(applyMist(c,vW),1.); }`}));d.frustumCulled=!1,i.add(l,c,d);let p=new Ge(new Wt(1.2,3.2),new hr({visible:!1}));p.position.set(.54,2.05,.1),p.userData.k=t,i.add(p),i.userData={u,hit:p,target:0},e.add(i)}return e}function ud(n,e,t,i){let s=t*7919+13,r=()=>(s=s*16807%2147483647)/2147483647,a=(c,u)=>c+r()*(u-c),o="",l=(c,u,h,d,p)=>{let g=Math.max(6,(u-c)/14|0),_=[],m=[];for(let f=0;f<=g;f++){let x=f/g,v=d*(1-.85*x**5)*(x<.06?.7+5*x:1),y=(r()-.5)*d*.35,S=Math.sin(x*2.6)*-e*.035;_.push([c+(u-c)*x,h+S-v/2+y]),m.unshift([c+(u-c)*x,h+S+v/2+y*.5])}o+=`<path opacity="${p.toFixed(2)}" d="M${_.concat(m).map(f=>f.map(x=>x.toFixed(1))).join("L")}Z"/>`};for(let c=0;c<15;c++){let u=c/14,h=Math.abs(u-.5)<.27;l(n*a(0,h?.02:.08),n*(h?a(.9,.99):a(.6,.97)),e*(.17+.66*u),e*(h?a(.13,.2):a(.04,.11)),h?a(.9,1):a(.3,.75))}for(let c=0;c<9;c++)l(n*a(.7,.88),n*a(.93,1),e*a(.2,.8),a(.8,2.4),a(.4,.8));return`<svg width="${n}" height="${e}" viewBox="0 0 ${n} ${e}" fill="${i}">${o}</svg>`}var pd=n=>new He(n),hd=pd(9428208),fd=pd(15986402),dd=20261225,mn=()=>(dd=dd*16807%2147483647)/2147483647,md=()=>{for(;;){let n=new I(mn()*2-1,mn()*2-1,mn()*2-1);if(n.lengthSq()<1)return n}},_y=()=>md().normalize().multiplyScalar(9+mn()*9),Xc=329741,As=2100;function vd(){let n=new Mn,e=new Vt(38,1,.1,80),t=new yt;n.add(t);let i=[],s=new Map,r=.25,a=v=>[v.x,v.y,v.z].map(y=>Math.floor(y/r)).join();for(;i.length<As;){let v=md().normalize(),y=mn()<.74,S=v.x<0?-1:1,E=1+.085*Math.sin(v.y*11+3*Math.sin(v.z*7))+.06*Math.sin(v.z*15+v.x*9),T=(y?.93+mn()*.09:Math.cbrt(mn())*.88)*E,L=new I(v.x*1.12,v.y*.98,v.z*1.22).multiplyScalar(T*1.42);L.x+=S*.09,L.y<-.7&&L.multiplyScalar(.93);let Z={p:L,f:_y(),k:mn(),s:y?.55+mn()*.75:.4+mn()*.5,c:hd.clone().lerp(fd,mn()*.6).multiplyScalar(y?.95:.6)};mn()<.03&&(Z.s=2.1,Z.c=fd.clone()),Z.n=i.length,i.push(Z);let M=a(L);(s.get(M)||s.set(M,[]).get(M)).push(Z)}let o=[];for(let v of i){let[y,S,E]=a(v.p).split(",").map(Number),T=[];for(let L=-1;L<2;L++)for(let Z=-1;Z<2;Z++)for(let M=-1;M<2;M++)for(let R of s.get([y+L,S+Z,E+M].join())||[]){let k=R.p.distanceTo(v.p);R!==v&&k<r&&T.push([k,R])}T.sort((L,Z)=>L[0]-Z[0]).slice(0,4).forEach(([,L])=>{(L.k>v.k||mn()<.4)&&(o.push([v,L]),mn()<.06&&mn())})}let l={uG:{value:0},uB:{value:0},uHot:{value:new I(1,.17,.06)},uPx:{value:1},uGlow:{value:0},uAsp:{value:1},uTi:{value:0},uWay:{value:0}},c=new en(new Float32Array(As*3),3),u=`uniform float uG,uB,uPx,uTi,uWay; attribute vec3 from; attribute float seed; varying float vG,vH,vM;
    vec3 place(){ float s=seed; vec3 p=position+vec3(sin(s*31.),cos(s*47.),sin(s*23.))*.035,n=normalize(p); vH=0.; vM=1.;
      if(uWay>1.5){ float k=clamp(uB*1.5-seed*.5,0.,1.),m=k*k*k*(k*(k*6.-15.)+10.),g=smoothstep(0.,.55,k),a=(g-m)*5.2+.6*g*(1.-m),c=cos(a),d=sin(a); vM=m; vec3 q=mix(from,p,m); float R=length(q.xy); q.z=mix(q.z,p.z*m+sin(R*1.6-uTi*2.)*.35,g*(1.-m)*.8); q.xy=mat2(c,d,-d,c)*q.xy; q+=vec3(sin(uTi*1.3+seed*40.),cos(uTi*1.1+seed*55.),sin(uTi*.9+seed*21.))*.16*(1.-m); vG=smoothstep(.35,1.,k); vH=(1.-vG)*.9; return q; }
      if(uWay>.5){ float F=uB*4.6,d=length(p)+.55*fract(seed*9.1)+.25*sin(atan(p.y,p.x)*5.),e=F-d; vG=1.; vH=e<0.?-1.:exp(-e*2.6)*(1.-smoothstep(.75,1.,uB)); return p*(1.+.05*max(vH,0.)); }
      if(uB<=0.){ vG=0.; float k=clamp((uG*1.25-s*.25)/.62,0.,1.),m=k*k*(3.-2.*k),e=clamp((uG-.42-.10*fract(s*5.3))/.48,0.,1.); e*=e*e; float a=s*151.+uG*2.6+e*7.,R=(1.55+1.5*pow(fract(s*9.7),1.6))*(1.-e); vec3 o=vec3(cos(a)*R,sin(a)*R,sin(a*2.+s*20.)*.5*(1.-e)),q=mix(from,o,m); q.xy+=vec2(sin(uTi*3.+s*40.),cos(uTi*2.6+s*55.))*.14*k*(1.-k); return q+n*.05*e; }
      float b=uB,rest=1.-smoothstep(.7,1.,b); vG=smoothstep(0.,.92,b); float f=exp(-b*6.5)*cos(b*9.5)*rest,fly=pow(b,.55)*pow(1.-b,2.6)*pow(fract(s*17.),5.)*15.; return p*(1.-f)+n*fly; }`,h={transparent:!0,depthWrite:!1,depthTest:!1,blending:fn,uniforms:l},d=new tt,p=(v,y,S,E)=>v.setAttribute(y,new Ee(E,S));p(d,"position",3,i.flatMap(v=>v.p.toArray())),p(d,"color",3,i.flatMap(v=>v.c.toArray())),p(d,"size",1,i.map(v=>v.s)),p(d,"seed",1,i.map(v=>v.k)),d.setAttribute("from",c);let g=new Ci(d,new nt({...h,vertexShader:u+`attribute vec3 color; attribute float size; uniform vec3 uHot; varying vec3 vC; varying float vA; void main(){ vec3 p=place(); float tw=.72+.28*sin(seed*60.),fresh=uWay>.5?step(-.5,vH):uB>0.?1.:smoothstep(0.,.10,uG*1.25-seed*.25),hot=uWay>.5?max(vH,0.):1.-smoothstep(.25,.9,vG); vC=mix(color,uWay>.5?mix(uHot,vec3(1.),uWay<1.5?hot*.8:.25):mix(uHot,vec3(1.,.93,.84),uB>0.?exp(-uB*9.):uG*uG*.6),hot);
      vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_PointSize=min(120.,size*(1.+hot*(1.3+1.6*fract(seed*13.)))*uPx*58./-m.z); vA=(tw+hot*1.3)*fresh*mix(1.,smoothstep(-26.,-9.,m.z),vG); }`,fragmentShader:"varying vec3 vC; varying float vA; void main(){ vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); if(r>1.)discard; float core=exp(-r*20.),halo=exp(-r*4.)*(1.-r); gl_FragColor=vec4(vC*(core*2.2+halo*.55),vA); }"})),_=d.clone();for(let v of["position","seed"])_.setAttribute(v,d.attributes[v]);_.setAttribute("from",c),_.setIndex(o.flatMap(([v,y])=>[v.n,y.n]));let m=new pr(_,new nt({...h,vertexShader:u+"varying float vA; void main(){ vec4 m=modelViewMatrix*vec4(place(),1.); gl_Position=projectionMatrix*m; float q=uB-.16-.42*fract(seed*5.7); vA=(uWay>1.5?smoothstep(.90,1.,vM)*.15*smoothstep(.55,.95,uB)+smoothstep(.94,1.,vM)*.4*exp(-pow((uB-.80-.1*fract(seed*5.7))*14.,2.))*(1.-smoothstep(.88,1.,uB)):uWay>.5?step(-.5,vH)*(.15+.85*max(vH,0.)):.15*smoothstep(0.,.2,q)+.75*exp(-q*q*260.)*step(.001,uB))*smoothstep(-26.,-9.,m.z); }",fragmentShader:`varying float vA; void main(){ gl_FragColor=vec4(${hd.toArray().map(v=>v.toFixed(5)).join()},vA); }`})),f=new Ge(new Wt(9,7.4),new nt({...h,vertexShader:"varying vec2 v; void main(){ v=uv*2.-1.; vec4 m=modelViewMatrix*vec4(0.,0.,0.,1.); m.xy+=position.xy; gl_Position=projectionMatrix*m; }",fragmentShader:"uniform float uGlow; varying vec2 v; void main(){ float r=length(v); vec3 c=mix(vec3(.10,.34,.44),vec3(.42,.30,.16),exp(-r*r*14.)); gl_FragColor=vec4(c,exp(-r*r*5.5)*.62*smoothstep(1.,.7,r)*uGlow); }"}));f.renderOrder=-1;for(let v of[f,g,m])v.frustumCulled=!1,t.add(v);function x(v,y,S,E,T=0){e.aspect=l.uAsp.value=v/y,e.fov=v/y>1.2?38:60,e.position.set(0,0,(v/y>2?11.4:12.6)-T),e.lookAt(0,.05,0),e.updateProjectionMatrix(),e.updateMatrixWorld(),l.uPx.value=S*y/956,t.rotation.set(.06,E,0),t.updateMatrixWorld()}return{scene:n,cam:e,mind:t,U:l,from:c,frame:x}}var My=n=>Math.min(1,Math.max(0,n)),wy=(n,e,t)=>{let i=My((t-n)/(e-n));return i*i*(3-2*i)};function Na(n,e){let t=new Nt(4,4,{samples:4,depthBuffer:!1}),i=new He,s={t:{value:t.texture},uBk:{value:0},uG:{value:0},uB:{value:0},uAs:{value:1},uHot:{value:e}},r=new Cn(new nt({uniforms:s,transparent:!0,depthTest:!1,depthWrite:!1,blending:tn,blendSrc:Rt,blendDst:Ai,vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`uniform sampler2D t; uniform float uBk,uG,uB,uAs; uniform vec3 uHot; varying vec2 v; float hh(float x){ return fract(sin(x*127.1)*43758.5453); } float n1(float x){ float i=floor(x),f=fract(x); return mix(hh(i),hh(i+1.),f*f*(3.-2.*f)); }
    void main(){ vec2 p=(v*2.-1.)*vec2(uAs,1.)-vec2(0.,-.012); float r=length(p),a=atan(p.y,p.x),end=1.-smoothstep(.55,1.,uB); vec3 c=texture2D(t,v).rgb,o=vec3(0.);
      if(uB<=0.){ float g=pow(uG,4.),dim=1.-smoothstep(.965,1.,uG)*.75; o=(mix(uHot,vec3(1.,.93,.84),g)*(exp(-r*mix(9.,26.,g))*.9*g+exp(-r*r*mix(900.,5000.,uG))*2.2*smoothstep(.35,.9,uG)))*dim; o+=vec3(1.,.9,.8)*exp(-abs(p.y)*340.)*exp(-abs(p.x)*5.)*g*dim*.9; }
      else { float R=2.7*pow(uB,.62),w=mix(.035,.22,uB),d=(r-R)/w,ring=exp(-d*d)*(d>0.?1.:1.)+.35*exp(-max(-d,0.)*.9)*step(d,0.)*step(uB,.6); float sp=.45+1.1*n1(a*7.+4.)*n1(a*19.+9.); 
        o+=mix(vec3(1.,.95,.88),vec3(.30,.72,.85),smoothstep(.0,.35,uB))*ring*sp*exp(-uB*6.5)*1.15; // the front
        o+=vec3(1.,.96,.9)*(exp(-uB*26.)*.75+exp(-uB*7.)*exp(-r*mix(2.2,7.,uB))*1.5); // the light of it
        float ray=pow(n1(a*11.+1.7),5.)+.7*pow(n1(a*31.+8.),7.); o+=mix(vec3(1.,.86,.7),vec3(.56,.86,.94),smoothstep(0.,.3,uB))*ray*exp(-r*1.5)*smoothstep(0.,.12,r)*exp(-uB*8.)*2.2; 
        // where the front passes, the picture splits a little into its colours
        vec2 q=normalize(p+1e-4)*.012*exp(-d*d*.5)*end/vec2(uAs,1.); c=vec3(texture2D(t,v+q).r,c.g,texture2D(t,v-q).b); }
      gl_FragColor=vec4(c+o*end+uBk*vec3(${[16,8,0].map(u=>((Xc>>u&255)/255).toFixed(5)).join()}),uBk); }`}));function a(u,h,d,{g:p,b:g,back:_,t:m,seats:f}){let x=u.getPixelRatio(),v=Math.round(h*x),y=Math.round(d*x);(t.width!==v||t.height!==y)&&t.setSize(v,y);let S=Math.pow(1-g,3);n.frame(h,d,x,g>0?-2.6*S:0,5.2*Math.pow(1-g,2.4)),g<=0&&f&&f();let E=n.U;E.uG.value=p,E.uB.value=g,E.uTi.value=m,E.uGlow.value=wy(.05,.6,g),E.uHot.value.copy(e),s.uBk.value=_,s.uG.value=p,s.uB.value=g,s.uAs.value=h/d;let T=u.autoClear,L=u.getClearAlpha();u.getClearColor(i),u.setClearColor(0,0),u.setRenderTarget(t),u.clear(),u.render(n.scene,n.cam),u.setClearColor(i,L),u.setRenderTarget(null),u.autoClear=!1,r.render(u),u.autoClear=T}let o={t:{value:t.texture},uBk:{value:0},uA:{value:1},uAt:{value:new I(0,0,1)},uCh:{value:0}},l=new Cn(new nt({uniforms:o,transparent:!0,depthTest:!1,depthWrite:!1,blending:tn,blendSrc:Rt,blendDst:Ai,vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`uniform sampler2D t; uniform float uBk,uA,uCh; uniform vec3 uAt; varying vec2 v; vec3 g(vec2 p){ return p.x<0.||p.y<0.||p.x>1.||p.y>1.?vec3(0.):texture2D(t,p).rgb; } void main(){ vec2 p=uAt.z==1.&&uAt.x==0.&&uAt.y==0.?v:(v-.5-uAt.xy)/uAt.z+.5; vec3 c=g(p); if(uCh>0.){ vec2 q=(p-.5)*uCh; c=vec3(g(p+q).r,c.g,g(p-q).b); } gl_FragColor=vec4(c*uA+uBk*vec3(${[16,8,0].map(u=>((Xc>>u&255)/255).toFixed(5)).join()}),uBk); }`}));function c(u,h,d,{way:p,b:g,back:_,t:m,a:f=1,glow:x=1,spin:v=0,near:y=0,at:S=null,split:E=0,tint:T=e}){let L=u.getPixelRatio(),Z=Math.round(h*L),M=Math.round(d*L);(t.width!==Z||t.height!==M)&&t.setSize(Z,M),n.frame(h,d,L,v,y);let R=n.U;R.uWay.value=p,R.uG.value=1,R.uB.value=g,R.uTi.value=m,R.uGlow.value=x,R.uHot.value.copy(T),o.uBk.value=_,o.uA.value=f,o.uCh.value=E,S?o.uAt.value.set(S.x,S.y,S.k):o.uAt.value.set(0,0,1);let k=u.autoClear,X=u.getClearAlpha();u.getClearColor(i),u.setClearColor(0,0),u.setRenderTarget(t),u.clear(),u.render(n.scene,n.cam),u.setClearColor(i,X),u.setRenderTarget(null),u.autoClear=!1,l.render(u),u.autoClear=k,R.uWay.value=0}return{render:a,arrive:c}}var Xe={cuts:[.08,.28,.385,.465,.53,.58,.62],ink:.68,hold:.7,fall:.8,out:2.72,draw:1.78,form:2.8,burst:2.88,arrive:3.78,fade:2.78},Oa=19,xd=6.5,by=5.5+(Oa-1)*xd+9,ns=n=>Math.min(1,Math.max(0,n)),Rs=(n,e,t)=>{let i=ns((t-n)/(e-n));return i*i*(3-2*i)},yd=n=>{let e=ns((n-Xe.hold)/(Xe.out-Xe.hold));return by*(.13*e+.87*Math.pow(e,2.25))},Ba=Array.from({length:Oa},(n,e)=>{let t=Xe.hold,i=Xe.out;for(let s=0;s<24;s++){let r=(t+i)/2;yd(r)<5.5+e*xd?t=r:i=r}return t}),Ey=329741,Yc=`float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
  float fb(vec2 p){ return .5*n(p)+.25*n(p*2.03+7.)+.125*n(p*4.1+13.)+.0625*n(p*8.3+29.); }`,ka=1,gt=()=>(ka=ka*16807%2147483647)/2147483647;function gd(n){return[[-.1,.02,21],[.35,.1,-38],[-.45,-.15,64],[.1,-.35,6],[-.2,.42,-17],[.75,-.1,78],[.05,.05,-62]].map(([t,i,s],r)=>{let a=(s+(gt()-.5)*10)*Math.PI/180;return{x:t*n+(gt()-.5)*.12,y:i+(gt()-.5)*.1,a,dir:r%2?-1:1,w:r===0?1:.55+gt()*.35,t:Xe.cuts[r],slip:(r===0?.085:.03+gt()*.025)*(r%2?-1:1)}})}function Sy(n,e,t){let i=-Math.sin(e.a),s=Math.cos(e.a),r=[],a=o=>(o[0]-e.x)*i+(o[1]-e.y)*s;for(let{p:o,s:l}of n){let c=[],u=[];o.forEach((h,d)=>{let p=o[(d+1)%o.length],g=a(h),_=a(p);if((g>=0?c:u).push(h),g*_<0){let m=g/(g-_),f=[h[0]+(p[0]-h[0])*m,h[1]+(p[1]-h[1])*m];c.push(f),u.push(f)}}),[c,u].forEach((h,d)=>{if(h.length>2){let p=[...l];p[t]=d?-1:1,r.push({p:h,s:p})}})}return r}function _d({mind:n}){let e,t,i=!1,s=null,r=null,a=null,o=null;function l(){e||(t=document.createElement("canvas"),t.id="gate",document.body.append(t),e=new ys({canvas:t,antialias:!0,powerPreference:"high-performance"}),e.setClearColor(Ey,1),e.autoClear=!1,s=u(),r=Na(n,new I(1,.3,.08)),a=new Nt(4,4,{type:Tn,samples:4}),o=h())}let c={uT:{value:0},uMap:{value:null},uAsp:{value:1},uFall:{value:0},uInk:{value:0},uPx:{value:1},uShk:{value:new Qe},uC:{value:Array.from({length:7},()=>new Qe)},uD:{value:Array.from({length:7},()=>new Qe)}};function u(){let k=new Mn,X=new Vt(58,1,.1,170),F={uT:c.uT,uZ:{value:0},uPx:c.uPx,uDawn:{value:0},uLit:{value:0},uHono:{value:Pa}},O=`uniform float uZ,uT,uDawn,uLit; ${Yc}
      float lit(float k){ float a=uLit-k*13.; return smoothstep(0.,1.5,a)*(1.35+3.2*exp(-max(a,0.)*.10)); } // the lanterns catch one after another, running ahead of you, and flare as they do
      vec3 light(vec3 c,vec3 w,vec3 nn){ // a lantern hangs every second gate, on alternate sides
        float k=floor(-w.z/13.+.5); vec3 s=vec3(mod(k,2.)<.5?-1.75:1.75,2.9,-k*13.+.9),v=s-w; float d2=dot(v,v),fl=(.86+.14*sin(uT*9.+k*4.))*lit(k); float lam=.35+.65*max(dot(nn,normalize(v)),0.);
        vec3 e=vec3(0.,2.6,-140.)-w; float back=pow(max(dot(nn,normalize(e)),0.),1.)*.5;
        return c*(vec3(.26,.33,.44)+vec3(1.9,.92,.42)*fl*lam*3.9/(1.+d2*.42)+vec3(.55,.85,1.)*back*(.5+uDawn)); }
      vec3 shine(vec3 w,vec3 nn,float gl){ vec3 e=normalize(cameraPosition-w),a=vec3(0.); float k0=floor(-w.z/13.+.5); for(int i=0;i<2;i++){ float k=k0+float(i)*sign(-w.z/13.+.5-k0-.5); vec3 v=vec3(mod(k,2.)<.5?-1.75:1.75,2.9,-k*13.+.9)-w; float d2=dot(v,v); a+=lit(k)*vec3(1.,.62,.32)*pow(max(dot(nn,normalize(normalize(v)+e)),0.),12.+70.*gl)*gl*2.6/(1.+d2*.3); }
        return a+vec3(.35,.62,.8)*pow(max(1.-dot(nn,e),0.),4.)*gl*(.10+.5*uDawn); }
      vec3 fog(vec3 c,vec3 w){ float d=uZ-w.z,f=1.-exp(-pow(max(d,0.)*.0165,1.35)); vec3 m=mix(vec3(.03,.05,.072),mix(vec3(.16,.26,.31),vec3(.62,.24,.10),uDawn),smoothstep(40.,110.,d)*exp(-pow((w.y-2.6)*.2,2.)-pow(w.x*.22,2.))*(.55+uDawn*.6)); return mix(c,m,f); }`,V=(N,G={})=>new nt({uniforms:F,side:ht,...G,vertexShader:"varying vec3 vP,vW,vN; void main(){ vP=position; vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vP,vW,vN; ${O} void main(){ vec3 nn=normalize(vN)*(gl_FrontFacing?1.:-1.); ${N} }`}),K=Ua(),J=Oa,se=new ft,he=K.children[0].geometry,Y=Qr(K.children.slice(1).map(N=>{N.updateMatrix();let G=(N.geometry.index?N.geometry.toNonIndexed():N.geometry.clone()).applyMatrix4(N.matrix);for(let q of Object.keys(G.attributes))q!=="position"&&q!=="normal"&&G.deleteAttribute(q);return G})),te=(N,G,q,oe)=>{let re=new dr(N,G,q);for(let A=0;A<q;A++)re.setMatrixAt(A,oe(A));return re.frustumCulled=!1,k.add(re),re},ie=N=>se.makeScale(1+.02*Math.sin(N*5),1+.03*Math.sin(N*3.1),1.15).setPosition(.06*Math.sin(N*2.3),0,-N*6.5),D=new nt({uniforms:F,vertexShader:"attribute vec4 g; varying vec4 vG; varying vec3 vP,vW,vN; varying float vI; void main(){ vP=position; vG=vec4(g.xy,g.z+instanceMatrix[3].z*.37,g.w); vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec4 vG; varying vec3 vP,vW,vN; ${O} ${La} void main(){ float b,gl; vec3 c=timber(vG,vP,b,gl),nn=normalize(vN); nn=bump(nn,vW,b,.016*smoothstep(38.,6.,uZ-vW.z));
        float under=mix(.45,1.,smoothstep(0.,.5,abs(vP.y-5.36)+step(5.4,vP.y))); c*=mix(1.,under,step(4.9,vP.y)); vec3 o=light(c*1.05,vW,nn); float m=max(o.r,max(o.g,o.b))+1e-4,t=1.-exp(-m*1.5); o*=t/m; o=mix(o,vec3(dot(o,vec3(.4,.45,.15))),.10)+o.r*o.r*vec3(.0,.10,.035); gl_FragColor=vec4(fog(o*.94+shine(vW,nn,gl)*.8,vW),1.); }`});te(he,D,J,ie),te(Y,V("vec3 c=mix(vec3(.72,.62,.42),vec3(.80,.78,.72),step(.225,vP.z)); c*=.62+.55*fb(vP.xy*vec2(26.,9.)); gl_FragColor=vec4(fog(light(c,vW,nn),vW),1.);"),4,N=>ie(N*5+2));let C=new oi(.24,40,48);{let N=C.attributes.position;for(let G=0;G<N.count;G++){let q=N.getY(G)/.24,oe=Math.abs(q)>.86?.52/Math.max(Math.sqrt(1-q*q),.02):1+.022*Math.cos(q*62);N.setXYZ(G,N.getX(G)*Math.min(oe,1.4),N.getY(G)*1.4,N.getZ(G)*Math.min(oe,1.4))}C.computeVertexNormals()}return te(C,V("float y=vP.y/.336,k=floor(-vW.z/13.+.5),rib=.86+.14*cos(y*62.),face=abs(dot(nn,normalize(cameraPosition-vW))),fib=fb(vec2(atan(vP.x,vP.z)*9.,vP.y*60.)),fl=(.92+.08*sin(uT*9.+k*4.))*(.05+min(lit(k),2.4)); float core=exp(-pow((y+.18)*1.5,2.))*pow(face,1.3); vec3 c=mix(vec3(.92,.33,.09),vec3(1.7,1.12,.56),core)*rib*(.82+.36*fib)*fl; c=mix(c,vec3(.05,.035,.03)*(.6+face),step(.865,abs(y))); gl_FragColor=vec4(fog(c,vW),1.);"),Math.ceil(Oa/2),N=>se.identity().setPosition(N%2?1.75:-1.75,2.9,-N*13+.9)),te(new Wt(30,190,1,1).rotateX(-Math.PI/2),V(`vec2 q=vW.xz*vec2(.95,.7); q.x+=.5*mod(floor(q.y),2.); vec2 f=abs(fract(q)-.5); float seam=smoothstep(.5,.44,max(f.x,f.y)),st=h(floor(q)),path=smoothstep(1.95,1.75,abs(vW.x)+.18*n(vW.xz*3.));
      vec3 stone=vec3(.25,.27,.3)*(.55+.6*st)*(.35+.65*seam)*(.7+.6*fb(vW.xz*6.)),grass=vec3(.028,.045,.04)*(.4+1.2*fb(vW.xz*vec2(5.,2.)));
      float k=floor(-vW.z/13.+.5); vec3 s=vec3(mod(k,2.)<.5?-1.75:1.75,0.,-k*13.+.9); float wet=exp(-pow((vW.x-s.x)*1.3,2.)-pow((vW.z-s.z)*.22,2.))*(.35+.65*fb(vW.xz*vec2(9.,2.)));
      vec3 c=light(mix(grass,stone,path),vW,vec3(0.,1.,0.))+vec3(1.,.42,.15)*wet*path*.5*lit(k); gl_FragColor=vec4(fog(c,vW),1.);`),1,()=>se.identity().setPosition(0,0,-75)),te(new Yn(.32,.48,22,9),V("vec3 c=vec3(.05,.055,.06)*(.5+fb(vP.xy*vec2(9.,.6))); gl_FragColor=vec4(fog(light(c,vW,nn),vW),1.);"),90,N=>se.identity().setPosition((N%2?1:-1)*(4.4+gt()*9),10.5,-gt()*165+4)),((N,G,q,oe)=>{let re=new tt,A=[],j=[];for(let ne=0;ne<N;ne++)A.push(...G(ne)),j.push(gt());re.setAttribute("position",new Ee(A,3)),re.setAttribute("k",new Ee(j,1));let W=new Ci(re,new nt({uniforms:F,transparent:!0,depthWrite:!1,blending:fn,vertexShader:`attribute float k; uniform float uT,uPx,uDawn; varying float vK,vA; void main(){ vK=k; vec3 q=position; ${oe} }`,fragmentShader:`uniform float uT; varying float vK,vA; void main(){ vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); if(r>1.)discard; ${q} }`}));W.frustumCulled=!1,k.add(W)})(260,()=>[(gt()-.5)*8,gt()*5.5,-gt()*118],"float a=vK*20.+uT*5.; vec2 e=mat2(cos(a),-sin(a),sin(a),cos(a))*p; if(abs(e.y)>.42*(1.-e.x*e.x))discard; gl_FragColor=vec4(.85,.12,.08,vA*.8);","q.y-=mod(uT*.7+k*5.,5.)-2.5; q.x+=sin(uT*1.6+k*30.)*.5; vec4 m=viewMatrix*vec4(q,1.); gl_Position=projectionMatrix*m; gl_PointSize=min(26.,uPx*62./-m.z); vA=smoothstep(.4,2.,-m.z)*exp(m.z*.03);"),{scene:k,cam:X,V:F}}function h(){return new Cn(new nt({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},uV:{value:0},uT:c.uT,uAsp:c.uAsp,uDk:{value:0},uHit:{value:0}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`uniform sampler2D t; uniform float uV,uT,uAsp,uDk,uHit; varying vec2 v; ${Yc} void main(){ vec2 p=v-.5; float r=length(p*vec2(uAsp,1.)),j=h(gl_FragCoord.xy+fract(uT)*91.),am=uV*.34*smoothstep(.02,.75,r)+uHit*.16; vec3 c=vec3(0.),ws=vec3(0.);
      for(int i=0;i<14;i++){ float x=(float(i)+j)/14.; vec3 w=vec3(1.5-x*1.1,1.,.45+x*1.1); c+=min(texture2D(t,.5+p*(1.-am*x)).rgb,vec3(3.))*w; ws+=w; } c/=ws;
      float a=atan(p.y,p.x*uAsp)*46.,ln=pow(n(vec2(a,uT*17.)),7.)*pow(n(vec2(a*.31+9.,log(r+.02)*3.+uT*(7.+16.*uV))),2.); c+=vec3(1.,.62,.34)*ln*smoothstep(.12,.8,r)*uV*1.6;
      c*=1.-(.30+.35*uV)*smoothstep(.35,1.15,r); c=c*(1.+.35*uHit); gl_FragColor=vec4(c*(1.-uDk),1.); }`}))}function d(k,X){let O=X.reduce(Sy,[{p:[[-k*1.16,-1.16],[k*1.16,-1.16],[k*1.16,1.16],[-k*1.16,1.16]],s:[0,0,0,0,0,0,0]}]),V=[],K=[],J=[],se=[],he=[],Y=(C,z,N,G,q,oe)=>{for(let re=1;re<C.length-1;re++)for(let A of[C[0],C[re],C[re+1]])V.push(A[0],A[1],0),K.push(z,N),J.push(...G),se.push(q[0],q[1],q[2],q[3]),he.push(q[4],q[5],q[6],oe)};for(let{p:C,s:z}of O)Y(C,C.reduce((N,G)=>N+G[0],0)/C.length,C.reduce((N,G)=>N+G[1],0)/C.length,[gt(),gt(),gt()],z,0);for(let C=0;C<230;C++){let z=X[C%7],N=(gt()*2-1)*(k+.3),G=z.x+Math.cos(z.a)*N+(gt()-.5)*.1,q=z.y+Math.sin(z.a)*N+(gt()-.5)*.1,oe=.012+Math.pow(gt(),3)*.06,re=gt()*6;Math.abs(G)>k||Math.abs(q)>1||Y([0,2.1+gt(),4.2+gt()].map(A=>[G+Math.cos(re+A)*oe*(.6+gt()),q+Math.sin(re+A)*oe*(.6+gt())]),G,q,[gt(),gt(),gt()],[0,0,0,0,0,0,0],1)}let te=new tt,ie=(C,z,N)=>te.setAttribute(C,new Ee(z,N));ie("position",V,3),ie("c",K,2),ie("k",J,3),ie("sa",se,4),ie("sb",he,4);let D=new Ge(te,new nt({uniforms:c,side:ht,depthTest:!0,vertexShader:`attribute vec2 c; attribute vec3 k; attribute vec4 sa,sb; uniform float uFall,uAsp,uT; uniform vec4 uShk,uC[7],uD[7]; varying vec2 vU,vP; varying float vL,vF,vS;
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
          gl_FragColor=vec4(c,1.); }`}));return D.frustumCulled=!1,D}let p="uniform vec4 uShk; vec2 shk(vec2 q){ float a=uShk.z; return mat2(cos(a),sin(a),-sin(a),cos(a))*q*uShk.w+uShk.xy; }";function g(k,X){let F=[],O=[],V=[];X.forEach((N,G)=>{let q=k*.95+.5,oe=.2*N.w,re=Math.cos(N.a),A=Math.sin(N.a);for(let[j,W]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])F.push(N.x+re*q*j-A*oe*W,N.y+A*q*j+re*oe*W,0),O.push(j*N.dir,W),V.push(N.t,G*7.7,q/oe,N.w)});let K=new tt;K.setAttribute("position",new Ee(F,3)),K.setAttribute("a",new Ee(O,2)),K.setAttribute("b",new Ee(V,4));let J={uniforms:c,transparent:!0,depthTest:!1,depthWrite:!1,side:ht,blending:fn},se=new Ge(K,new nt({...J,vertexShader:`attribute vec2 a; attribute vec4 b; uniform float uAsp; varying vec2 vA; varying vec4 vB; ${p} void main(){ vA=a; vB=b; vec2 q=shk(position.xy); gl_Position=vec4(q.x/uAsp,q.y,0.,1.); }`,fragmentShader:`uniform float uT,uFall; varying vec2 vA; varying vec4 vB; ${Yc} void main(){ float t=uT-vB.x; if(t<0.||t>.24)discard; float x=vA.x*.5+.5,head=t/.05,tr=head-x; if(tr<0.)discard; float y=vA.y+.12*sin(x*3.1416)-.06;
        float lens=pow(max(sin(3.1416*pow(clamp(x,0.,1.),.8)),0.),.8)*mix(smoothstep(0.,.55,tr),1.,smoothstep(1.,1.6,head)),die=exp(-max(t-.04,0.)*19.),thin=.25+.75*die; float hair=fb(vec2(x*vB.z*.05+vB.y,y*34.)),core=exp(-pow(abs(y)/max(lens*.058*thin,.003),1.5)),halo=exp(-abs(y)*11./max(lens,.05))*.55,tip=exp(-tr*tr*260.)*exp(-y*y*900.)*step(head,1.2)*1.6;
        float brs=smoothstep(.52,.62,hair)*exp(-abs(y)*5.)*lens*step(y*(mod(vB.y,2.)<1.?1.:-1.),.12); vec3 c=vec3(1.,.97,.92)*(core*2.+tip)+vec3(1.,.10,.05)*(halo+brs*.9); gl_FragColor=vec4(c*die,1.); }`})),he=322,Y=[],te=[],ie=[];for(let N=0;N<he;N++){let G=X[N%7],q=gt()*2-1,oe=k*.95+.5,re=Math.cos(G.a),A=Math.sin(G.a),j=G.dir*(.5+gt()*2.4),W=(gt()-.5)*1.5;Y.push(G.x+re*oe*q,G.y+A*oe*q,0),te.push(re*j-A*W,A*j+re*W),ie.push(G.t+.05*(q*G.dir*.5+.5),gt())}let D=new tt;D.setAttribute("position",new Ee(Y,3)),D.setAttribute("v",new Ee(te,2)),D.setAttribute("z",new Ee(ie,2));let C=new Ci(D,new nt({...J,vertexShader:`attribute vec2 v,z; uniform float uT,uAsp,uPx; varying float vA,vH; ${p} void main(){ float t=uT-z.x,l=.16+.4*z.y; vA=t<0.||t>l?0.:1.-t/l; vH=vA; vec2 q=position.xy+v*(1.-exp(-t*7.))*.17; q.y-=t*t*1.1; q=shk(q); gl_Position=vec4(q.x/uAsp,q.y,0.,1.); gl_PointSize=vA<=0.?0.:uPx*(3.+9.*z.y*z.y*z.y+4.*vA); }`,fragmentShader:"varying float vA,vH; void main(){ if(vA<=0.)discard; vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); gl_FragColor=vec4(mix(vec3(1.,.22,.06),vec3(1.,.9,.75),vH*vH)*(exp(-r*7.)*1.7)*vA,1.); }"}));se.frustumCulled=C.frustumCulled=!1,se.renderOrder=5,C.renderOrder=6;let z=new yt;return z.add(se,C),z}function _(k){k.forEach((X,F)=>{c.uC.value[F].set(X.x,X.y,Math.cos(X.a),Math.sin(X.a)),c.uD.value[F].set(0,0,X.t,X.slip)})}function m(){let k=n.from.array,X=n.scene.children[0].children[1].geometry.attributes.seed.array,F=c.uAsp.value;for(let O=0;O<X.length;O++){let V=X[O]*977.3%1,K=X[O]*6283.1%6.2832,J=2.2+3.4*Math.sqrt(V);k[O*3]=Math.cos(K)*J*Math.max(1,F*.75),k[O*3+1]=Math.sin(K)*J,k[O*3+2]=3*(V-.5)}n.from.needsUpdate=!0}function f(){if(l(),x(),i)return;ka=7;let k=gd(c.uAsp.value);_(k);let X=new Mn;X.add(d(c.uAsp.value,k),g(c.uAsp.value,k)),c.uMap.value=null,e.compile(X,new Fn),y=X;let F=v;v={front:X,flat:new Fn,home:!0};for(let O of[.4,1.2,2.5,3.2])L(O),Z();v=F,e.clear()}function x(){let k=Math.min(devicePixelRatio||1,innerWidth>2e3?1:1.4);e.setPixelRatio(k),e.setSize(innerWidth,innerHeight,!1),a.setSize(Math.round(innerWidth*k),Math.round(innerHeight*k)),c.uAsp.value=innerWidth/innerHeight,c.uPx.value=k*innerHeight/956,s.cam.aspect=c.uAsp.value,s.cam.updateProjectionMatrix()}let v=null,y=null,S=[];function E(k,X,F=!0){if(i)return;i=!0,l(),x(),ka=(Math.random()*1e9|0)+1,t.className="on",c.uT.value=0,c.uFall.value=0,c.uInk.value=0;let O=gd(c.uAsp.value),V=new Mn,K=new Fn;_(O),V.add(d(c.uAsp.value,O),g(c.uAsp.value,O));let J=new zt(k);J.colorSpace=Gt,J.minFilter=At,J.generateMipmaps=!1,J.wrapS=J.wrapT=Gr,J.needsUpdate=!0,c.uMap.value=J,v={front:V,flat:K,tex:J,done:X,home:F,told:!1}}let T=()=>v.home?Xe.arrive:Xe.fade;function L(k){if(!v)return;c.uT.value=k;let{V:X,cam:F}=s,O=ns((k-Xe.hold)/(Xe.out-Xe.hold)),V=Math.max(0,k-Xe.fall);c.uFall.value=V;let K=k-Xe.cuts[0];c.uInk.value=k>=Xe.fall+.012?0:k>=Xe.ink+.08?3:k>=Xe.ink+.04?2:k>=Xe.ink?1:K>=.035&&K<.07?2:0;let J=0,se=0,he=0,Y=1;Xe.cuts.forEach((q,oe)=>{let re=k-q-.02;if(re<0)return;let A=Math.exp(-re*17)*(oe?.55:1),j=oe*2.4+1;J+=Math.cos(j)*A*.03*Math.cos(re*60),se+=Math.sin(j)*A*.03*Math.cos(re*60),he+=(oe%2?-1:1)*A*.014*Math.cos(re*48),Y+=A*.035}),Y+=.03*ns(k/Xe.fall),c.uShk.value.set(J,se,he,Y);let te=yd(k),ie=Math.pow(O,1.15),D=1-Rs(.1,.75,O),C=(k-Xe.hold)*13,z=Math.exp(-V*9)*(V>0?1:0),N=Rs(.72,1,O);F.position.set(.13*Math.sin(C*.5)*D,2.02+.075*Math.abs(Math.sin(C*.5))*D+.45*Rs(.2,.9,O),5.5-te),F.up.set(0,1,0),F.lookAt(0,F.position.y+.35*(1-N),F.position.z-30),F.rotation.z+=.03*Math.sin(C*.5)*D+.1*Math.sin(O*5.6)*(1-N)*Rs(.15,.6,O),F.rotation.x+=Math.sin(k*83)*.012*z+.0035*ie*Math.sin(k*71)*(1-N),F.rotation.y+=Math.cos(k*67)*.012*z,F.fov=60+44*ie-10*z,F.updateProjectionMatrix(),X.uZ.value=F.position.z,X.uDawn.value=Rs(.35,.95,O),X.uLit.value=4+34*ns((k-Xe.fall)/.4)+150*Math.pow(ns((k-Xe.fall-.1)/1.1),1.6);let G=o.material.uniforms;G.uV.value=ie,G.uHit.value=z,G.uDk.value=v.home?0:Rs(Xe.fade-.34,Xe.fade-.06,k)}function Z(){if(!v)return;let k=c.uT.value;e.setRenderTarget(null),e.clear(),k>=Xe.fall-.02&&k<Xe.out+.1&&(e.setRenderTarget(a),e.clear(),e.render(s.scene,s.cam),e.setRenderTarget(null),o.material.uniforms.t.value=a.texture,o.render(e)),e.clearDepth(),k<Xe.fall+1&&e.render(v.front,v.flat),v.home&&k>=Xe.draw&&r.render(e,innerWidth,innerHeight,{g:ns((k-Xe.draw)/(Xe.form-Xe.draw)),b:ns((k-Xe.burst)/(Xe.arrive-.04-Xe.burst)),back:Rs(Xe.out-.2,Xe.out,k),t:k,seats:m})}function M(k,X,F){E(k,X,F);let O=0;S.length=0;let V=K=>{if(!v)return;O=O||K,S.push(K);let J=(K-O)/1e3;L(Math.min(J,T())),Z(),!(J>=T()&&(v.told||(v.told=!0,v.done()),J>T()+.1))&&requestAnimationFrame(V)};requestAnimationFrame(V)}function R(){v&&(v.front.traverse(k=>{k.geometry?.dispose(),k.material?.dispose()}),v.tex.dispose(),v=null,i=!1,t.className="")}return{play:M,start:E,seek:L,draw:Z,clear:R,prepare:f,get busy(){return i},pace(){let k=S.slice(1).map((F,O)=>[F-S[O],(S[O]-S[0])/1e3]),X=k.map(F=>F[0]).sort((F,O)=>F-O);return X.length?`${X.length} frames, middle ${X[X.length>>1].toFixed(1)}ms, slowest ${k.sort((F,O)=>O[0]-F[0]).slice(0,5).map(([F,O])=>`${F.toFixed(0)}ms at ${O.toFixed(2)}s`).join(", ")}`:"none"}}}var ge={still:.34,close:1.26,blade:1.56,hit:1.84,wide:1.84,shut:2.5,rise:2.3,form:3.42,burst:3.5,arrive:4.4},Ln=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Pn=(n,e,t)=>{let i=Ln((t-n)/(e-n));return i*i*(3-2*i)},li=(n,e,t)=>n+(e-n)*t,Ty=`float hh(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  float nn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y); }
  float ff(vec2 p){ return .5*nn(p)+.25*nn(p*2.03+7.)+.125*nn(p*4.1+13.)+.0625*nn(p*8.3+29.); }`;function Md({scene:n,cam:e,renderer:t,ron:i,kat:s,lil:r,stars:a}){let o=-1,l=null,c=!1,u=!1,h=0,d=new I,p=new I,g=new I,_=new I,m=new I,f=11,x=()=>(f=f*16807%2147483647)/2147483647,v={t:{value:null},uT:{value:0},uPx:{value:new ye},uC:{value:new I},uF:{value:new I},uR:{value:new I},uU:{value:new I},uRon:{value:new I},uM:{value:new I},uDrain:{value:0},uWave:{value:-1},uSky:{value:0},uFig:{value:0},uGl:{value:new Qe},uOut:{value:0},uZb:{value:new Qe},uEm:{value:0},uAs:{value:1},uRg:{value:new ye},uSl:{value:new Qe},uSp:{value:new ye}},y=new Cn(new nt({uniforms:v,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`uniform sampler2D t; uniform float uT,uDrain,uWave,uSky,uFig,uOut,uAs; uniform vec2 uPx; uniform vec3 uC,uF,uR,uU,uRon,uM; uniform vec4 uGl,uZb,uSl; uniform vec2 uRg,uSp; uniform float uEm; varying vec2 v; ${Ty}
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
      c*=1.-uOut; if(uEm>0.){ float gp,mr=.1465*(1.-uEm*.93),md=moonAt(rd,mr,gp),m=smoothstep(mr+.0035,mr-.0035,md)*gp+.5*uEm*exp(-max(md-mr,0.)*13.); c+=mix(vec3(.58,.013,.010),vec3(1.4,.62,.36),pow(uEm,1.6))*m*uOut*(1.-smoothstep(.72,.95,uEm)); } gl_FragColor=vec4(c,s.a); }`})),S=new ba(1,1);{let A=S.attributes.position;for(let j=0;j<A.count;j++){let W=A.getX(j),ne=A.getY(j),P=A.getZ(j),$=.62+.5*Math.abs(Math.sin(W*3.1+ne*5.3)*Math.cos(P*4.7-W*2.2));A.setXYZ(j,W*$*1.25,ne*$*.72,P*$)}}S.computeVertexNormals();let E=120,T=new dr(S,vt({side:ht,vertexShader:"varying vec3 vN,vW; void main(){ vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:"varying vec3 vN,vW; void main(){ vec3 n=normalize(vN); float l=max(dot(n,normalize(uMoon+vec3(.2,.5,0.))),0.); gl_FragColor=vec4(vec3(.016,.020,.025)+vec3(.55,.62,.66)*pow(l,2.2)*.5*(.6+.8*n2(vW.xy*9.)),1.); }"}),E);T.frustumCulled=!1,T.visible=!1,n.add(T);let L=Array.from({length:E},(A,j)=>{let W=x()*6.283,ne=1.3+Math.pow(x(),.7)*11;return{x:Math.cos(W)*ne,z:Math.sin(W)*ne,s:(.03+Math.pow(x(),3.2)*.3)*(ne>3?1:.55),v:.35+x()*.9,d:x()*.75,r:[x()*6,x()*6,x()*6],w:(x()-.5)*1.8}}),Z=new ft,M=new pt,R=new ri,k=vd(),X=r.geometry.attributes.aO.array,F=X.length/4,O=r.material.uniforms.uW.value,V=new ft,K=Array.from({length:As},()=>[x()*6.283,x()*.2]),J=Na(k,new I(1,.17,.06));function se(){V.copy(k.mind.matrixWorld).invert();let A=k.from.array,j=k.cam.matrixWorld.elements,W=Math.tan(k.cam.fov*Math.PI/360),ne=k.cam.position.z;for(let P=0;P<As;P++){let $=P*7%F,ee=X[$*4],b=X[$*4+1],w=((ee-e.position.x+O*.5)%O+O)%O-O*.5+e.position.x;_.set(w+Math.cos(K[P][0])*K[P][1],pn(w,b)+X[$*4+2]-.05+Math.sin(K[P][0])*K[P][1]*.6,b);let H=Ln((e.position.z-b)*.45+2.2,2.2,7);_.project(e),m.set(_.x*W*k.cam.aspect*H,_.y*W*H,-H).applyMatrix4(k.cam.matrixWorld).applyMatrix4(V),_.z>1&&m.set(0,-30,0),A[P*3]=m.x,A[P*3+1]=m.y,A[P*3+2]=m.z}k.from.needsUpdate=!0}let he=new I,Y=1.35;function te(){if(o<0)return;v.uRon.value.copy(i.position),v.uM.value.copy(ve.uMoon.value);let A=e.aspect<1;if(o>=ge.still&&o<ge.close||o>=ge.blade&&o<ge.hit){let j=Math.min(1.5,(o-ge.still)/(ge.close-ge.still)),W=li(A?7.8:6.9,A?6.3:5.1,j)+9*Math.exp(-(o-ge.still)*13);if(he.copy(i.position),he.y+=1.42*Y,e.position.copy(he).addScaledVector(ve.uMoon.value,-W),e.position.x+=li(-1.25,-.75,j)*(A?.3:1),e.position.y=Math.max(e.position.y,pn(e.position.x,e.position.z)+.55),_.copy(he),_.x+=A?0:li(-1.05,-.6,j),_.y+=li(.42,.32,j)+(A?.5:0),e.up.set(0,1,0),e.lookAt(_),e.rotation.z+=li(-.05,0,j),o>=ge.blade){let ne=Math.exp(-(o-ge.blade)*9)*.03;e.rotation.x+=Math.sin(o*131)*ne,e.rotation.y+=Math.cos(o*97)*ne}e.fov=40,e.updateProjectionMatrix(),ve.uZoom.value=1}else if(o>=ge.close&&o<ge.blade){let j=(o-ge.close)/(ge.blade-ge.close);s.updateMatrixWorld(),_.set(0,li(-.1,-.16,j),0).applyMatrix4(s.matrixWorld),m.set(.52,-.1,.62).applyMatrix4(s.matrixWorld).sub(_).normalize(),e.position.copy(_).addScaledVector(m,li(.62,.52,j)),e.lookAt(_),e.rotation.z+=.55,e.fov=A?52:34,e.updateProjectionMatrix(),ve.uZoom.value=1}else if(o<ge.still){let j=Math.pow(Ln((o-.1)/(ge.still-.1)),2.6);_.copy(i.position),_.y+=1.5,m.copy(_).sub(e.position);let W=A?49:45;e.rotation.y+=(Math.atan2(-m.x,-m.z)-e.rotation.y)*j,e.rotation.x+=(Math.atan2(m.y,Math.hypot(m.x,m.z))-e.rotation.x)*j,e.fov=li(W,13,j),e.updateProjectionMatrix(),ve.uZoom.value=Pn(0,.22,o)}else{let j=Pn(ge.wide,ge.form,o);e.position.y+=.16*j,ve.uZoom.value=1;let W=Pn(ge.shut-.15,ge.form-.25,o);W>0&&(m.copy(ve.uMoon.value),e.rotation.y+=(Math.atan2(-m.x,-m.z)-e.rotation.y)*W,e.rotation.x+=(Math.atan2(m.y,Math.hypot(m.x,m.z))-e.rotation.x)*W);let ne=A?49:45;e.fov=ne+16*Math.exp(-Math.max(o-ge.wide,0)*7)-17*Math.pow(Ln((o-ge.shut)/(ge.form-ge.shut)),2.2),e.updateProjectionMatrix();let P=.034*Math.exp(-Math.max(o-ge.wide,0)*4.5)+.006*Math.pow(Ln((o-ge.rise)/(ge.form-ge.rise)),3);e.rotation.x+=Math.sin(o*71)*P,e.rotation.y+=Math.cos(o*57)*P}}let ie=[];function D(A){o<0||(!u&&o<ge.arrive&&ie.push(performance.now()),u||(o=Math.min(ge.arrive,o+A)),C(),o>=ge.arrive&&!c&&(c=!0,l?.()))}function C(){ve.uCalm.value=o<ge.still?Pn(0,.22,o):o<ge.close?li(.6,-1.1,Pn(ge.still,ge.still+.7,o)):o<ge.wide?1:o<ge.shut?-1.3*(1-Pn(ge.wide+.4,ge.shut,o)):Pn(ge.shut,ge.shut+.2,o);let A=ve.uBlast.value[0];if(o>=ge.wide&&o<ge.rise?(ve.uBlastOn.value=1,A.set(i.position.x,i.position.z,ve.uTime.value-(o-ge.wide)-.25,1.5)):(A.w=0,ve.uBlastOn.value=0),T.visible=o>=ge.still&&o<ge.close||o>=ge.blade&&o<ge.hit,a.visible=o<ge.still,T.visible){let j=o-ge.still;L.forEach((W,ne)=>{let P=Math.max(0,j+.55-W.d),$=i.position.x+W.x,ee=i.position.z+W.z;M.setFromEuler(R.set(W.r[0]+W.w*P,W.r[1]+W.w*.7*P,W.r[2])),Z.compose(_.set($,pn($,ee)-.2+W.v*(1-Math.exp(-P*1.7))*3.3,ee),M,m.setScalar(P>0?W.s:0)),T.setMatrixAt(ne,Z)}),T.instanceMatrix.needsUpdate=!0}}function z(A,j){v.t.value=A.texture,v.uT.value=ve.uTime.value,v.uPx.value.set(1/A.height*A.height/A.width,1/A.height).multiplyScalar(A.height/1080*1),v.uAs.value=e.aspect;let W=Math.tan(e.fov*Math.PI/360);e.updateMatrixWorld(),e.matrixWorld.extractBasis(p,g,d),v.uC.value.copy(e.position),v.uF.value.copy(d).negate(),v.uR.value.copy(p).multiplyScalar(W*e.aspect),v.uU.value.copy(g).multiplyScalar(W),v.uDrain.value=o<ge.still?Pn(.05,ge.still,o)*.75:1,v.uFig.value=o>=ge.still&&o<ge.close||o>=ge.blade&&o<ge.hit?Pn(ge.still,ge.still+.35,o):0;let ne=o-ge.wide,P=ge.shut-ge.wide,$=Ln((o-ge.rise)/(ge.form-ge.rise));v.uWave.value=ne<0?-1:.6+64*Math.pow(Ln(ne/P),1.55),v.uSky.value=ne<0?0:Math.pow(Ln(ne/P),1.25),v.uOut.value=Pn(.5,.92,$),v.uEm.value=Math.pow($,1.9);{let b=o<ge.still?Math.pow(Ln((o-.08)/(ge.still-.08)),2)*.46:o<ge.still+.3?.34*Math.exp(-(o-ge.still)*15):ne>=0&&o<ge.rise?.34*Math.exp(-ne*9):.2*Math.pow($,2.5);_.copy(i.position),_.y+=1.6,o>=ge.rise&&_.copy(ve.uMoon.value).multiplyScalar(200).add(e.position),_.project(e),v.uZb.value.set(_.x*.5+.5,_.y*.5+.5,b,0)}v.uRg.value.set(ne<0?0:2.3*Math.pow(ne,.8),ne<0?0:.055*Math.exp(-ne*3.6));let ee=o-ge.blade;if(v.uSl.value.set(.04,ee<0||ne>.3?0:ne<0?ee>.16&&ee<.2?1:.35:.8*Math.exp(-ne*18),ee<0?0:Ln(ee/.05)*1.4,ee<.05||ne>=0?0:.006+.022*Math.pow((ee-.05)/(ge.wide-ge.blade),.5)),v.uSp.value.set(ne<0?0:(.05+.17*(1-Math.exp(-ne*3)))*(1-Pn(.45,.85,$)),ne<0?0:(.018+.035*(1-Math.exp(-ne*3)))*(1-Pn(.45,.85,$))),o>=ge.close&&o<ge.blade){let b=(o-ge.close)/(ge.blade-ge.close);_.set(.012,li(-.02,-.42,b*b*(3-2*b)),0).applyMatrix4(s.matrixWorld).project(e),v.uGl.value.set(_.x*.5+.5,_.y*.5+.5,Math.sin(Math.PI*Ln(b*1.05)),0)}else v.uGl.value.z=0;t.setRenderTarget(j),y.render(t)}function N(A,j){h=o>=ge.arrive?h+1:0,!(o<ge.rise)&&J.render(t,A,j,{g:Ln((o-ge.rise)/(ge.form-ge.rise)),b:Ln((o-ge.burst)/(ge.arrive-.04-ge.burst)),back:Pn(ge.form-.32,ge.form-.02,o),t:o,seats:se})}function G(A,j){if(!(o>=0)){for(let W of[.2,.8,1.4,1.7,2.1,3.2,3.9])q(W),A(0),j();re(),u=!1,A(0),j()}}function q(A){u=!0,o<0&&(c=!0),o=A,C()}let oe=()=>{let A=o-ge.blade;return A<0||o>=ge.hit?0:A<.05?6:A<.11?5:A<.16?6:A<.2?0:2};function re(){o=-1,ve.uCalm.value=0,ve.uBlast.value[0].w=0,ve.uBlastOn.value=0,T.visible=!1,a.visible=!0,v.uWave.value=-1}return{X:ge,camera:te,tick:D,render:z,clear:re,prepare:G,top:N,impact:oe,stones:T,mind:k,birth:J,play(A){l=A,c=!1,u=!1,ie.length=0,o=0},pace(){let A=ie.slice(1).map((W,ne)=>[W-ie[ne],(ie[ne]-ie[0])/1e3]),j=A.map(W=>W[0]).sort((W,ne)=>W-ne);return j.length?`${j.length} frames, middle ${j[j.length>>1].toFixed(1)}ms, slowest ${A.sort((W,ne)=>ne[0]-W[0]).slice(0,5).map(([W,ne])=>`${W.toFixed(0)}ms at ${ne.toFixed(2)}s`).join(", ")}`:"none"},seek:q,free(){u=!1},get t(){return o},get active(){return o>=0},get rest(){return!u&&c&&o>=ge.arrive&&h>1}}}var vn=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Ve=(n,e,t)=>{let i=vn((t-n)/(e-n));return i*i*(3-2*i)},$e=(n,e,t)=>n+(e-n)*t,it=(n,e,t)=>vn((t-n)/(e-n)),sn=(n,e=3)=>1-Math.pow(1-vn(n),e),St=(n,e)=>n<0?0:Math.exp(-n*e),ci=(n,e=12)=>Math.floor(n*e+1e-4)/e,Nn=n=>()=>(n=n*16807%2147483647)/2147483647,Ay=`float hh(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  float nn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y); }
  float ff(vec2 p){ return .5*nn(p)+.25*nn(p*2.03+7.)+.125*nn(p*4.1+13.)+.0625*nn(p*8.3+29.); }`,Ry="varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",jn=(n,e,t={})=>new Cn(new nt({uniforms:n,depthTest:!1,depthWrite:!1,vertexShader:Ry,fragmentShader:`varying vec2 v; ${Ay} ${e}`,...t}));function io(n,e){let t=-1,i=null,s=!1,r=!1,a=0,o=[],l=()=>{n.world?.(t)};return{X:n.X,get t(){return t},get active(){return t>=0},get solo(){return t>=0&&!!n.solo?.(t)},get rest(){return!r&&s&&t>=n.X.arrive&&a>1},free(){r=!1},camera(){t>=0&&n.camera(t)},tick(c){t<0||(!r&&t<n.X.arrive&&o.push(performance.now()),r||(t=Math.min(n.X.arrive,t+c)),l(),t>=n.X.arrive&&!s&&(s=!0,i?.()))},render(c,u){n.paint(c,u,t)},top(c,u){a=t>=n.X.arrive?a+1:0,n.over(c,u,t)},impact:()=>n.impact?.(t)??0,play(c){i=c,s=!1,r=!1,o.length=0,t=0},seek(c){r=!0,t<0&&(s=!0),t=c,l()},clear(){t=-1,n.reset?.()},prepare(c,u){if(!(t>=0)){for(let h of n.tests)this.seek(h),c(0),u();this.clear(),r=!1,c(0),u()}},pace(){let c=o.slice(1).map((h,d)=>[h-o[d],(o[d]-o[0])/1e3]),u=c.map(h=>h[0]).sort((h,d)=>h-d);return u.length?`${u.length} frames, middle ${u[u.length>>1].toFixed(1)}ms, slowest ${c.sort((h,d)=>d[0]-h[0]).slice(0,5).map(([h,d])=>`${h.toFixed(0)}ms at ${d.toFixed(2)}s`).join(", ")}`:"none"}}}var Zc=2600;function wd(){let n=new Yt;n.setAttribute("position",new Ee([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]);let e=new wt(new Float32Array(Zc*4),4),t=new wt(new Float32Array(Zc*4),4);e.setUsage(Dc),t.setUsage(Dc),n.setAttribute("a",e),n.setAttribute("b",t);let i={uAs:{value:1}},s=new Ge(n,new nt({uniforms:i,transparent:!0,depthTest:!1,depthWrite:!1,blending:tn,blendEquation:$o,blendSrc:Rt,blendDst:Rt,vertexShader:"attribute vec4 a,b; uniform float uAs; varying vec2 vP; varying vec4 vA,vB; void main(){ vA=a; vB=b; float w=max(b.x,b.y)*13.+.02; vec2 d=a.zw-a.xy; float l=max(length(d),1e-5); d/=l; vP=mix(a.xy,a.zw,position.x*.5+.5)+d*position.x*w+vec2(-d.y,d.x)*position.y*w; gl_Position=vec4(vP.x/uAs,vP.y,0.,1.); }",fragmentShader:"varying vec2 vP; varying vec4 vA,vB; void main(){ vec2 d=vA.zw-vA.xy,q=vP-vA.xy; float k=clamp(dot(q,d)/max(dot(d,d),1e-9),0.,1.),r=length(q-d*k),w=mix(vB.x,vB.y,k); float x=r/max(w,1e-5); gl_FragColor=vec4(smoothstep(1.,.72,x)*vB.z,exp(-x*.62)*vB.z,exp(-x*.23)*vB.z*smoothstep(13.,8.,x),1.); }"}));s.frustumCulled=!1;let r=new Mn;r.add(s);let a=new Fn,o=new Nt(4,4,{type:Tn,depthBuffer:!1}),l=0,c=new He,u=(_,m,f,x,v,y,S)=>{l>=Zc||(e.array.set([_,m,f,x],l*4),t.array.set([v,y,S,0],l*4),l++)};function h(_,m=1){for(let f=0;f<_.length-1;f++)u(_[f][0],_[f][1],_[f+1][0],_[f+1][1],_[f][2],_[f+1][2],m)}function d(_,m,{w:f=.006,p:x=1,rough:v=.17,seed:y=1,forks:S=5,deep:E=2,keep:T=1,steps:L=5,upto:Z=1}={}){let M=Nn((y*7919+13)%2147483646+1);M(),M();let R=[_,m],k=Math.hypot(m[0]-_[0],m[1]-_[1]),X=v;for(let O=0;O<L;O++){let V=[R[0]];for(let K=0;K<R.length-1;K++){let[J,se]=R[K],[he,Y]=R[K+1],te=Math.hypot(he-J,Y-se)||1e-6,ie=.35+M()*.3,D=(M()*2-1)*X*k;V.push([J+(he-J)*ie-(Y-se)/te*D,se+(Y-se)*ie+(he-J)/te*D],R[K+1])}R=V,X*=.52}let F=Math.max(2,Math.ceil(R.length*Z));if(h(R.slice(0,F).map(([O,V],K)=>[O,V,f*(1-(1-T)*K/(R.length-1))*(.75+.5*M())]),x),E>0)for(let O=0;O<S;O++){let V=2+(M()*(R.length-5)|0);if(V>=F)continue;let[K,J]=R[V],se=Math.atan2(m[1]-_[1],m[0]-_[0])+(M()<.5?-1:1)*(.35+M()*.75),he=k*(.1+.3*M()*M())*(E>1?1:.8);d([K,J],[K+Math.cos(se)*he,J+Math.sin(se)*he],{w:f*(.3+.28*M()),p:x*.8,rough:v*1.15,seed:y*31+O*17+E,forks:3,deep:E-1,keep:0,steps:L-1})}}function p(){l=0}function g(_,m,f){let x=_.getPixelRatio(),v=Math.round(m*x),y=Math.round(f*x);(o.width!==v||o.height!==y)&&o.setSize(v,y),i.uAs.value=m/f,n.instanceCount=l,e.needsUpdate=t.needsUpdate=!0;let S=_.autoClear,E=_.getClearAlpha();return _.getClearColor(c),_.setClearColor(0,0),_.setRenderTarget(o),_.clear(),_.autoClear=!1,l&&_.render(r,a),_.autoClear=S,_.setClearColor(c,E),o.texture}return{begin:p,bolt:d,path:h,seg:u,render:g,tex:o.texture,get n(){return l}}}var Mr="vec3 bolt(vec3 b,vec3 c){ return vec3(1.,.985,1.)*b.r*3.2+mix(c,vec3(1.),.45)*b.g*1.5+c*b.b*.55; }";var Re={hush:.6,strike:1.34,wide:1.56,ride:2.06,core:2.98,arrive:3.96},Cy=new I(.32,.62,1);function bd({cam:n,renderer:e,kat:t,ron:i,stars:s,birth:r,bolts:a}){let o=new I,l=new I,c=new I,u=new I,h=new I,d=new I,p=new I,g=new pt,_=new ft,m={t:{value:null},tb:{value:a.tex},uT:{value:0},uAs:{value:1},uPx:{value:new ye},uF:{value:p},uR:{value:h},uU:{value:d},uDark:{value:0},uFl:{value:0},uFp:{value:new I},uRain:{value:new ye},uZ:{value:new I(.5,.5,0)},uRing:{value:new ye},uSh:{value:new I},uSun:{value:0},uInk:{value:0}},f=jn(m,`uniform sampler2D t,tb; uniform float uT,uAs,uDark,uFl,uSun,uInk; uniform vec2 uPx,uRain,uRing; uniform vec3 uF,uR,uU,uFp,uZ,uSh; ${Mr}
    float D(vec2 p){ return texture2D(t,p).a*60.; }
    float drops(vec2 p,float n,float len,float sp,float seed){ p.x+=p.y*.10; vec2 g=p*vec2(n,n/len); g.y+=uT*sp+hh(vec2(floor(g.x),seed))*19.; vec2 i=floor(g),f=fract(g)-.5; float r=hh(i+seed); f.x+=(r-.5)*.7; return step(.72,r)*smoothstep(.055,.0,abs(f.x))*smoothstep(.5,.1,abs(f.y))*(.4+.6*fract(r*17.)); }
    // the same rain when time has all but stopped: beads, each with the light caught on its edge
    float beads(vec2 p,float n,float seed){ vec2 g=p*n; g.y+=uT*.22+hh(vec2(floor(g.x),seed))*9.; vec2 i=floor(g),f=fract(g)-.5; float r=hh(i+seed); f+=(vec2(r,fract(r*31.))-.5)*.6; float l=length(f*vec2(1.,.72)),s=.035+.05*fract(r*57.); return step(.62,r)*(smoothstep(s,s*.72,l)*.22+smoothstep(s*.30,0.,length(f-vec2(-.25,.3)*s))*1.5+smoothstep(s*.2,.0,abs(l-s*.86))*.5*smoothstep(0.,-s,f.y)); }
    void main(){ vec2 c0=(v-.5)*vec2(uAs,1.); float ca=cos(uSh.z),sa=sin(uSh.z); vec2 v0=mat2(ca,sa,-sa,ca)*c0/vec2(uAs,1.)+.5+uSh.xy; { vec2 z0=(v0-uZ.xy)*vec2(uAs,1.); float r0=length(z0),k0=(r0-uRing.x)*7.; v0-=normalize(z0+1e-5)/vec2(uAs,1.)*uRing.y*exp(-k0*k0); }
      vec4 s=texture2D(t,v0); vec3 c=s.rgb,bl=texture2D(tb,v).rgb; if(uZ.z>.001){ vec2 o=(uZ.xy-v0)*uZ.z,o1=(uZ.xy-v)*uZ.z; float j=hh(v*917.+uT); c=vec3(0.); bl=vec3(0.); for(int i=0;i<12;i++){ float k=(float(i)+j)/12.; c+=min(texture2D(t,v0+o*k).rgb,vec3(5.)); bl+=texture2D(tb,v+o1*min(1.,.30/uZ.z)*k).rgb; } c/=12.; bl=vec3(texture2D(tb,v).rg,bl.b/12.); }
      float d=s.a*60.; bool sky=s.a>.985; vec2 q=v0*2.-1.; vec3 rd=normalize(uF+uR*q.x+uU*q.y); float L=dot(c,vec3(.3,.59,.11));
      float az=atan(rd.x,-rd.z),el=asin(clamp(rd.y,-1.,1.)); vec3 dark;
      if(sky){ vec2 w=vec2(az*2.6,el*5.2)/(.35+max(el,0.)*1.2); float n1=ff(w*1.1+vec2(uT*.32,-uT*.05)),n2=ff(w*2.7+vec2(uT*.6,3.)+n1*2.2); float m=smoothstep(.22,.72,n1*.62+n2*.42); dark=mix(vec3(.0035,.005,.0095),vec3(.030,.041,.064),m*m)*(1.1-.5*smoothstep(.1,1.,el)); dark+=vec3(.05,.045,.04)*L*.10;
        // light inside the cloud, where the next one is gathering
        vec3 fd=normalize(uFp); float an=acos(clamp(dot(rd,fd),-1.,1.)); dark+=vec3(.34,.54,1.)*uFl*(exp(-an*an*6.5)*(.10+.95*pow(1.-m,2.)+.35*n2*n2)+.035*(1.-m)); }
      else { float rim=0.; for(int i=1;i<4;i++){ vec2 o=vec2(.18,1.)*uPx*float(i)*1.2; rim+=step(1.2+d*.05,D(v0+o)-d)*(1.-float(i)*.22); rim+=.6*step(1.2+d*.05,D(v0+vec2(-1.,.2)*uPx*float(i))-d)*(1.-float(i)*.22); }
        float gr=smoothstep(1.6,0.,abs(rd.y*d+.6))*smoothstep(3.,9.,d); dark=pow(c,vec3(1.35))*vec3(.12,.155,.25)*mix(1.,.40,uSun); dark+=vec3(.26,.50,1.05)*(L*L*1.6+min(rim,1.5)*mix(.75,.16,gr))*max(uFl,.16*step(d,3.))*exp(-max(d-9.,0.)*.012)*.55; dark=mix(dark,vec3(.013,.019,.031)+vec3(.13,.24,.50)*uFl*.20,smoothstep(14.,46.,d)*.55); }
      if(uInk>.5){ // the blow as a comic would draw it: his sword, the bolt, and every line on the page running to where they meet
        vec2 o=(v-uZ.xy)*vec2(uAs,1.); float r=length(o),an=atan(o.y,o.x),ln=smoothstep(.60,.66,nn(vec2(an*17.+uInk*31.,uInk*7.))*.62+.38*nn(vec2(an*61.,uInk*3.+r*1.3)))*smoothstep(.16,.62,r+.12*nn(vec2(an*40.,2.))),fig=sky?0.:1.; vec3 b0=texture2D(tb,v).rgb; float w=smoothstep(.02,.10,b0.g*b0.g),e=0.; for(int i=0;i<8;i++){ float g=float(i)*.785; e+=step(.985,texture2D(t,v0+vec2(cos(g),sin(g))*uPx*2.6).a); } e=fig*step(.5,e); vec3 K=vec3(.0015,.002,.004),W=vec3(.52,.505,.465),B=vec3(.02,.10,.50); if(uInk<1.5)c=mix(mix(K,W,ln*.9),W*2.4,max(w,e)); else if(uInk<2.5)c=mix(mix(W,K,max(ln,fig)),B*.8,w); else c=mix(mix(K,B,ln),W*3.,max(w,e)); gl_FragColor=vec4(c,s.a); return; }
      c=mix(c,dark,uDark);
      if(uRain.x>.01){ vec2 p=v*vec2(uAs,1.); float r=drops(p,46.,9.,34.,1.)*.55+drops(p+3.,28.,8.,27.,5.)*.8+drops(p+7.,14.,7.,21.,9.); c+=vec3(.30,.40,.55)*r*uRain.x*(.10+.9*min(uFl,1.5)); }
      if(uRain.y>.01){ vec2 p=v*vec2(uAs,1.); float r=beads(p,26.,2.)*.4+beads(p+1.7,15.,6.)*.7+beads(p+4.1,8.,11.); c+=vec3(.55,.74,1.)*r*uRain.y*(.16+.7*min(uFl,1.4)); }
      c+=bolt(bl,vec3(.24,.50,1.)); gl_FragColor=vec4(c,s.a); }`),x={tb:m.tb,uT:m.uT,uAs:m.uAs,uK:{value:0},uIn:{value:0},uHit:{value:0},uSk:{value:new ye},uZz:{value:0}},v=jn(x,`uniform sampler2D tb; uniform float uT,uAs,uK,uIn,uHit,uZz; uniform vec2 uSk; ${Mr}
    void main(){ vec2 p=(v*2.-1.)*vec2(uAs,1.)+uSk; float r=length(p)+1e-4; vec2 n=p/r; float z=.42/r+uZz; vec2 tw=mat2(cos(z*.35),sin(z*.35),-sin(z*.35),cos(z*.35))*n;
      float f1=ff(tw*1.7+vec2(z*.9,z*.55)),f2=ff(tw*4.2+vec2(z*2.1,-z*1.3)+f1*2.),m=smoothstep(.25,.75,f1*.65+f2*.45),fl=.55+.45*sin(uT*61.)*sin(uT*37.+1.);
      vec3 c=mix(vec3(.004,.007,.018),vec3(.016,.036,.092),m*m)*(.5+.8*smoothstep(1.6,.2,r)); c+=vec3(.07,.17,.50)*pow(m,4.)*(.25+1.2*fl)*exp(-r*1.3)*1.3; c+=vec3(.30,.55,1.)*exp(-r*mix(16.,3.4,uK))*(.25+1.3*uK*uK)*(.8+.3*fl); c*=smoothstep(0.,.05,r)*.5+.5;
      vec2 o=-(v-.5)*.075; float j=hh(v*811.+uT); vec3 b=vec3(0.); for(int i=0;i<6;i++)b+=texture2D(tb,v+o*(float(i)+j)/6.*r*.7).rgb; b=vec3(texture2D(tb,v).rg,b.b/6.); c+=bolt(b,vec3(.24,.50,1.)); c+=mix(vec3(.05,.17,.85),vec3(.85,.94,1.),exp(-r*2.6))*uHit*(.22+1.25*exp(-r*1.7)); gl_FragColor=vec4(c*uIn,1.); }`),y=jn({tb:m.tb,uA:{value:0},uW:{value:0},uAs:m.uAs},`uniform sampler2D tb; uniform float uA,uW,uAs; ${Mr} void main(){ vec2 p=(v*2.-1.)*vec2(uAs,1.); vec3 c=bolt(texture2D(tb,v).rgb,vec3(.24,.52,1.))*uA; c=1.-exp(-c*1.3); c+=mix(vec3(.05,.20,.85),vec3(.85,.94,1.),exp(-dot(p,p)*2.6))*uW*(.16+1.1*exp(-dot(p,p)*1.8)); gl_FragColor=vec4(c,0.); }`,{transparent:!0,blending:tn,blendSrc:Rt,blendDst:Rt}),S=(Y,te={})=>(o.copy(Y).project(n),te.x=o.x*n.aspect,te.y=o.y,te.ok=o.z<1,te),E=Y=>.72+.28*Math.sin(ci(Y,24)*157)*Math.sin(ci(Y,24)*71+2),T=(()=>{let Y=t.matrixWorld.clone();t.updateMatrixWorld(!0);let te=t.matrixWorld.clone().invert(),ie=new An;return t.traverse(D=>{if(!D.isMesh)return;D.geometry.computeBoundingBox();let C=D.geometry.boundingBox;Number.isFinite(C.max.y)&&C.max.x-C.min.x<.2&&C.max.y-C.min.y<1.2&&ie.union(C.clone().applyMatrix4(D.matrixWorld.clone().premultiply(te)))}),[0,ie.max.y-.012,0]})(),L=()=>{t.updateMatrixWorld(),c.set(...T).applyMatrix4(t.matrixWorld),u.set(0,-.5,0).applyMatrix4(t.matrixWorld)},Z=new I,M=new pt;function R(Y){L();let te=n.aspect<1;Z.copy(n.position),M.copy(n.quaternion);let ie=n.fov;if(Y<Re.hush){let D=Math.pow(it(.04,Re.hush,Y),1.7);l.copy(c).add(o.set(-.1,-.1,1.15)),n.position.lerp(l,D*.72),_.lookAt(n.position,o.copy(c).add(l.set(-.3*(1-D),-.12,0)),d.set(0,1,0)),g.setFromRotationMatrix(_),n.quaternion.slerp(g,Ve(0,1,D)),n.fov=$e(ie,40,D),ve.uZoom.value=Ve(0,.25,Y)}else if(Y<Re.wide){let D=it(Re.hush,Re.strike,Y),C=St(Y-Re.strike,9);n.position.copy(c).add(o.set($e(-.34,-.25,D),$e(-.5,-.44,D),$e(.56,.47,D))),n.up.set(0,1,0),n.lookAt(o.copy(c).add(l.set(.02,$e(-.02,.06,D),0))),n.rotation.z+=$e(-.2,-.13,D),n.fov=(te?58:44)+9*C,ve.uZoom.value=1}else if(Y<Re.ride){let D=it(Re.wide,Re.ride,Y),C=sn(D,3);n.position.set(c.x+$e(-.5,-.85,C),1.02,c.z+$e(2.2,3.5,C)),n.up.set(0,1,0),n.lookAt(o.set(c.x+$e(-.1,-.42,C),$e(2.35,2.1,C),c.z)),n.fov=(te?70:54)-5*C,ve.uZoom.value=1}else n.position.copy(Z),n.quaternion.copy(M);n.updateProjectionMatrix()}function k(Y){s.visible=Y<.3,ve.uCalm.value=Y<Re.hush?$e(0,-1.15,Ve(.04,.4,Y)):Y<Re.wide?1:-1.3;let te=ve.uBlast.value[0];Y>=Re.wide?(ve.uBlastOn.value=1,te.set(c.x,c.z,ve.uTime.value-(Y-Re.wide)*.55,2.1)):(te.w=0,ve.uBlastOn.value=0)}function X(Y,te,ie){a.begin();let D=S(c),C=D.x,z=D.y,N=Math.floor(Y*15),G=Nn(N*97+5),q=0;if(Y<Re.hush)q=(St(Y-.3,13)+.8*St(Y-.46,15))*.9,m.uFp.value.set(-.5,.62,-1),(Y>.3&&Y<.4||Y>.46&&Y<.54)&&a.bolt([-n.aspect*.62,1.3],[-n.aspect*.28,-.02],{w:.0032,p:.8,seed:5+(Y>.43?3:0),forks:6});else if(Y<Re.strike){let oe=it(Re.hush,Re.strike,Y);q=.06+.34*oe*oe*E(Y),m.uFp.value.set(.1,1.5,-.7);let re=S(u,{}),A=1+Math.floor(oe*5);for(let W=0;W<A;W++){let ne=G()*.9,P=Math.min(1.04,ne+.1+.22*G()),$=ee=>[$e(re.x,C,ee)+(G()-.5)*.045,$e(re.y,z,ee)+(G()-.5)*.03];a.bolt($(ne),$(P),{w:.0011+.001*oe,p:.4+.6*oe,rough:.2,seed:N*13+W,forks:4,deep:1,steps:5})}let j=it(Re.strike-.3,Re.strike-.02,Y);j>0&&(a.bolt([C+.55,1.5],[C+.03,z+.06],{w:.0024,p:.3+.25*E(Y),rough:.16,seed:77,forks:9,upto:sn(j,1.4),keep:.4}),a.bolt([C,z],[C+.06+.05*G(),z+.1+.2*j],{w:.003,p:.8,seed:N,forks:2,deep:1,steps:4,keep:0}))}else if(Y<Re.wide){let oe=Y-Re.strike;q=2*St(oe,4);let re=Math.floor(oe*24/2);a.bolt([C+.45,1.7],[C,z],{w:.026-.006*re,p:1.25,rough:.15,seed:77+re*5,forks:10,keep:.9}),a.bolt([C-.3,1.7],[C,z],{w:.009,p:1,rough:.2,seed:31+re,forks:6});for(let A=0;A<7;A++){let j=-1.57+(A-3)*.55+G()*.3;a.bolt([C,z],[C+Math.cos(j)*(.5+.7*G()),z+Math.sin(j)*(.35+.5*G())],{w:.006,p:1,rough:.26,seed:N*7+A,forks:3,deep:1,keep:0})}}else if(Y<Re.ride){let oe=Y-Re.wide,re=oe<.22||oe>.27&&oe<.4||oe>.43,A=oe<.22?201+Math.floor(oe*12)*3:oe<.42?214:222+N;if(q=(re?1.25:.3)*(.6+.4*St(oe,4)),m.uFp.value.set(c.x-n.position.x,4.2,c.z-n.position.z),re){let j=$e(.017,.01,it(0,.5,oe));a.bolt([C+.32,1.6],[C,z],{w:j,p:1.15,rough:.13,seed:A,forks:11,keep:.85}),oe<.16&&(a.bolt([C-.7,1.5],[C-.22,.35],{w:.006,p:.9,seed:A+4,forks:7}),a.bolt([C+1.2,1.5],[C+.9,.1],{w:.005,p:.8,seed:A+9,forks:7}))}}else Y<Re.core+.02?F(Y):V(Y);m.uFl.value=q,a.render(e,te,ie)}function F(Y){let te=x.uZz.value,ie=Math.floor(Y*15);for(let D=0;D<9;D++){let C=Nn(D*71+9),z=D<3,N=D/9*6.283+C()*.5,G=[],q=!1;for(let oe=0;oe<40;oe++){let re=.24+Math.pow(oe/39,1.8)*9,A=Math.floor(te*2.2+re*2.2),j=Math.sin(A*127.1+D*311.7)*43758.5453,W=j-Math.floor(j),ne=Math.sin(A*73.3+D*91.1+ie*1.7)*23758.5,P=ne-Math.floor(ne),$=N+(W-.5)*1.1+(P-.5)*.22+re*.1,ee=(.36+.26*W)*(1-.55*it(Re.core-.35,Re.core,Y));if(!z&&(A+D*5)%9>5){G.length>1&&O(G.slice(),.8,D,ie),G.length=0;continue}G.push([Math.cos($)*ee/re,Math.sin($)*ee/re,(z?.0062:.0026)/Math.max(re,.62)*(re>4?.5:1)])}G.length>1&&O(G,z?1.1:.8,D,ie)}}function O(Y,te,ie,D){for(let C=0;C<Y.length-1;C++){let[z,N,G]=Y[C],[q,oe,re]=Y[C+1];Math.hypot(z,N)>4||(Math.hypot(q-z,oe-N)>.1?a.bolt([z,N],[q,oe],{w:G,p:te,rough:.16,seed:ie*91+C*7+D*3,forks:C%3?1:2,deep:1,steps:4,keep:re/G}):a.seg(z,N,q,oe,G,re,te))}}function V(Y){let te=Y-Re.core,ie=Math.floor(Y*18),D=Nn(ie*131+7),C=n.aspect,z=1-it(.1,.72,te);if(te<.16)for(let G=0;G<7;G++){let q=G/7*6.283+D()*.6;a.bolt([Math.cos(q)*C*1.2,Math.sin(q)*1.3],[Math.cos(q)*.1,Math.sin(q)*.1],{w:.0085*(1-te*4),p:1.1,rough:.13,seed:ie*5+G,forks:4,keep:.8})}let N=Math.round(9*z*z);for(let G=0;G<N;G++){let q=D()*6.283,oe=q+(D()-.5)*2.2,re=.12+.32*D(),A=.16+.34*D();a.bolt([Math.cos(q)*re*1.12,Math.sin(q)*re],[Math.cos(oe)*A*1.12,Math.sin(oe)*A],{w:.0036*(.4+z),p:.35+.65*z,rough:.24,seed:ie*11+G,forks:2,deep:1,steps:4})}}function K(Y,te,ie){let D=Math.tan(n.fov*Math.PI/360);n.updateMatrixWorld(),n.matrixWorld.extractBasis(h,d,p),p.negate(),h.multiplyScalar(D*n.aspect),d.multiplyScalar(D),m.t.value=Y.texture,m.uT.value=ie<Re.hush||ie>=Re.wide?ve.uTime.value:40+ie*.6,m.uAs.value=n.aspect,m.uPx.value.set(1/Y.width,1/Y.height).multiplyScalar(Y.height/1080),m.uSun.value=ve.uSun.value,L();let C=ie-Re.strike,z=ie-Re.wide;if(x.uZz.value=7*Math.pow(it(Re.ride,Re.core,ie),1.6)*2.2,X(ie,innerWidth,innerHeight),ie<Re.ride){let N=S(c);m.uDark.value=Ve(.03,.4,ie),m.uRain.value.set(ie<Re.hush?Ve(.18,.5,ie):ie<Re.wide?0:1.1,ie>=Re.hush&&ie<Re.strike+.08?Ve(Re.hush,Re.hush+.12,ie):0),m.uZ.value.set(N.x/n.aspect*.5+.5,N.y*.5+.5,ie<Re.hush?.3*Math.pow(it(.2,Re.hush,ie),3):C>=0&&z<0?.16*St(C,14):z>=0?.1*St(z,16)+.95*Math.pow(it(Re.ride-.17,Re.ride,ie),2.2):0),m.uRing.value.set(z<0?0:2.4*Math.pow(z,.7),z<.04?0:.045*St(z,4.5));let G=C<0?.0012*it(Re.strike-.4,Re.strike,ie):z<0?.02*St(C,8):.026*St(z,5),q=ci(ie,24);m.uInk.value=se(ie),m.uSh.value.set(Math.sin(q*311)*G,Math.cos(q*257)*G,Math.sin(q*190)*G*.8),e.setRenderTarget(te),f.render(e)}else{let N=it(Re.ride,Re.core,ie);x.uK.value=Math.pow(N,2.2),x.uIn.value=1-it(Re.core,Re.core+.3,ie),x.uHit.value=1.2*St(ie-Re.ride,22)+.9*Math.pow(it(Re.core-.06,Re.core,ie),2)*(ie<Re.core?1:St(ie-Re.core,26)),x.uSk.value.set(Math.sin(ie*9)*.1*(1-N)+Math.sin(ie*83)*.008,Math.cos(ie*7)*.07*(1-N)+Math.cos(ie*71)*.008),e.setRenderTarget(te),v.render(e)}}function J(Y,te,ie){let D=ie-Re.core;if(D<0)return;let C=vn(D/(Re.arrive-.06-Re.core));if(r.arrive(e,Y,te,{way:1,b:Math.min(1,.03+sn(C,2.2)*.97),back:Ve(0,.3,D),t:ie,glow:Ve(.05,.8,C),spin:-1.5*Math.pow(1-C,3),near:7.6*Math.pow(1-C,2.7),split:.03*St(D,7),tint:Cy}),C<1){let z=y.material.uniforms;z.uA.value=.85*(1-Ve(.6,.98,C)),z.uW.value=.8*St(D,24),e.autoClear=!1,y.render(e),e.autoClear=!0}}let se=Y=>{let te=Y-Re.strike;return te<0||te>=.165?0:te<.05?1:te<.1?2:te<.132?1:3};return{X:Re,solo:Y=>Y>=Re.ride,camera:R,world:k,paint:K,over:J,reset:()=>{ve.uCalm.value=0,ve.uBlast.value[0].w=0,ve.uBlastOn.value=0,s.visible=!0},tests:[.4,1,1.4,1.7,2.5,3.3]}}var We={lift:.4,aim:.92,loose:1.16,chase:1.24,hit:1.92,burst:2.62,arrive:4.1},wr=[1.98,2.12,2.27,2.4,2.5],Py=new I(.45,.8,1);function Ed({cam:n,renderer:e,kat:t,ron:i,stars:s,birth:r,bolts:a}){let o=new I,l=new I,c=new I,u=new I,h=new I,d=new I,p=new pt,g=new pt,_=new ft,m=new I(0,-1,0),f={p:new I,q:new pt,on:!1},x={t:{value:null},tb:{value:a.tex},uT:{value:0},uAs:{value:1},uPx:{value:new ye},uF:{value:d},uR:{value:u},uU:{value:h},uM:ve.uMoon,uDr:{value:0},uZ:{value:new I(.5,.5,0)},uRing:{value:new Qe},uSp:{value:0},uSh:{value:new I},uHit:{value:new Qe},uLeak:{value:0},uInk:{value:0},uC:{value:new ye}},v=jn(x,`uniform sampler2D t,tb; uniform float uT,uAs,uDr,uSp,uLeak,uInk; uniform vec2 uPx,uC; uniform vec3 uF,uR,uU,uM,uZ,uSh; uniform vec4 uRing,uHit; ${Mr}
    float D(vec2 p){ return texture2D(t,p).a*60.; }
    void main(){ vec2 c0=(v-.5)*vec2(uAs,1.); float ca=cos(uSh.z),sa=sin(uSh.z); vec2 v0=mat2(ca,sa,-sa,ca)*c0/vec2(uAs,1.)+.5+uSh.xy; if(uRing.w>0.){ vec2 z0=(v0-uRing.xy)*vec2(uAs,1.); float r0=length(z0),k0=(r0-uRing.z)*9.; v0-=normalize(z0+1e-5)/vec2(uAs,1.)*uRing.w*exp(-k0*k0); }
      vec4 s=texture2D(t,v0); vec3 c=s.rgb; if(uZ.z>.001){ vec2 o=(uZ.xy-v0)*uZ.z; float j=hh(v*917.+uT); c=vec3(0.); float ws=0.; for(int i=0;i<14;i++){ float k=(float(i)+j)/14.; vec4 q=texture2D(t,v0+o*k); c+=min(q.rgb,vec3(4.)); } c/=14.; }
      float d=s.a*60.; bool sky=s.a>.985; vec2 q=v0*2.-1.; vec3 rd=normalize(uF+uR*q.x+uU*q.y); float L=dot(c,vec3(.3,.59,.11)),ma=acos(clamp(dot(rd,uM),-1.,1.)),mr=.1465,ed=ma-mr;
      // bone, ink and one red: nothing else is left once he has decided
      float red=smoothstep(1.20,1.55,c.r/(max(c.g,c.b)+.002))*smoothstep(.003,.014,c.r)*smoothstep(.30,.55,c.b/(c.g+.002)); vec3 g;
      if(sky){ vec3 X=normalize(cross(uM,vec3(0.,1.,0.))),Y=cross(X,uM); vec2 m=vec2(dot(rd,X),dot(rd,Y))/mr; float cr=ff(m*2.1+4.)*.55+ff(m*5.3+9.)*.3+ff(m*13.)*.15,disc=smoothstep(.0016,-.0016,ed),lm=length(m); float mare=smoothstep(.40,.62,ff(m*1.35+vec2(7.3,2.1))); vec3 bone=mix(vec3(.90,.84,.71),vec3(.30,.30,.31),mare*.85)*(.45+.95*cr)*(1.-.30*pow(min(lm,1.),6.)); bone*=.40+.10*smoothstep(1.,.2,lm); float az=atan(rd.x,-rd.z),el=asin(clamp(rd.y,-1.,1.)); float cl=ff(vec2(az*3.+uT*.02,el*11.)); vec2 sp=vec2(az,el)*130.,ic=floor(sp),of=fract(sp)-.5-(vec2(hh(ic+3.),hh(ic+9.))-.5)*.7; float st=step(.955,hh(ic))*exp(-dot(of,of)*mix(90.,340.,hh(ic+5.)));
        g=vec3(.0030,.0042,.0066)+vec3(.010,.014,.020)*pow(cl,2.)*1.6+vec3(.5,.6,.7)*st*.55*smoothstep(.02,.12,ed); g+=vec3(.55,.50,.42)*(exp(-max(ed,0.)*22.)*.17+exp(-max(ed,0.)*5.)*.030)*(1.-.72*uHit.w); bone*=1.-.42*uHit.w; g=mix(g,bone,disc); }
      else { float rim=0.; for(int i=1;i<4;i++){ vec2 o=vec2(-.1,1.)*uPx*float(i)*1.2; rim+=step(1.2+d*.05,D(v0+o)-d)*(1.-float(i)*.22); }
        float gr=smoothstep(1.6,0.,abs(rd.y*d+.6))*smoothstep(3.,9.,d); g=vec3(pow(L,1.45))*vec3(.62,.70,.80)*.62; g+=vec3(.75,.72,.64)*min(rim,1.5)*mix(.55,.09,gr)*uDr; g=mix(g,vec3(.010,.014,.021),smoothstep(12.,46.,d)*.72); }
      g=mix(g,vec3(.62,.022,.016)*(.35+c.r*1.7),red*(sky?0.:1.)); c=mix(c,g,uDr);
      // the air tearing past
      if(uSp>.01){ vec2 o=(v-uZ.xy)*vec2(uAs,1.); float r=length(o),an=atan(o.y,o.x),f=floor(uT*24.); float ln=smoothstep(.66,.80,nn(vec2(an*31.,f*3.7)))*smoothstep(.45,.9,nn(vec2(an*83.,f*1.3+r*2.)))*smoothstep(.20,.75,r); c+=vec3(.80,.86,.92)*ln*uSp*.55; }
      if(uInk>.5){ vec2 o=(v-uZ.xy)*vec2(uAs,1.); float r=length(o),an=atan(o.y,o.x),ln=smoothstep(.56,.62,nn(vec2(an*19.+3.,uInk*7.))*.6+.4*nn(vec2(an*67.,r*1.4)))*smoothstep(.10,.5,r); float disc=sky?smoothstep(.0014,-.0014,ed):0.; vec3 K=vec3(.0015,.002,.004),W=vec3(.52,.505,.465),Rr=vec3(.30,.008,.006); float f=sky?0.:1.; c=uInk<1.5?mix(mix(K,W,max(disc,ln*(1.-disc)*.85)),K,f):mix(mix(W,Rr,disc),K,max(f,ln*(1.-disc))); gl_FragColor=vec4(c,s.a); return; }
      // the cracks: black glass edges with the light behind already coming through
      vec3 k=texture2D(tb,v).rgb; if(uLeak>0.){ vec2 bv=vec2(-.8,1.)*uPx*1.6; float e=clamp(k.r*1.25+k.g*.55,0.,1.),lip=max(texture2D(tb,v-bv).r-k.r,0.),sh=max(texture2D(tb,v+bv*1.4).r-k.r,0.),lk=uLeak*uLeak; c*=1.-.94*e*(1.-.6*lk); c*=1.-.45*sh; c+=vec3(.80,.90,.96)*lip*(1.-e)*(sky&&ed<0.?.30:.20); c+=vec3(.72,.93,1.)*(k.r*2.6+k.g*.75+k.b*.22)*lk; } 
      if(uHit.z>0.){ vec2 o=(v-uHit.xy)*vec2(uAs,1.); c+=vec3(1.,.96,.88)*(exp(-abs(o.y)*520.)*exp(-abs(o.x)*7.)+exp(-abs(o.x)*520.)*exp(-abs(o.y)*13.)+exp(-dot(o,o)*2400.)*1.8+exp(-dot(o,o)*70.)*.10)*uHit.z*2.6; }
      gl_FragColor=vec4(c,s.a); }`),y=[.035,.085,.16,.27,.42,.62,.92,1.4,2.3,3.8],S=19,E=Nn(4242),T=Array.from({length:S},(P,$)=>($+(E()-.5)*.72)/S*6.2832),L=y.map((P,$)=>T.map((ee,b)=>{let w=P*(1+(E()-.5)*.5),H=ee+(E()-.5)*.2/(1+$*.25);return[Math.cos(H)*w,Math.sin(H)*w]})),Z=(P,$,ee=.035)=>{let b=Math.hypot(P[1][0]-P[0][0],P[1][1]-P[0][1]),w=Nn($*53+7),H=[P[0]];for(let ue=1;ue<4;ue++){let pe=ue/4,ae=(w()-.5)*ee*b*2;H.push([$e(P[0][0],P[1][0],pe)-(P[1][1]-P[0][1])/b*ae,$e(P[0][1],P[1][1],pe)+(P[1][0]-P[0][0])/b*ae])}return H.push(P[1]),H},M=[];for(let P=0;P<S;P++){M.push({j:0,p:Z([[0,0],L[0][P]],P)});for(let $=0;$<y.length;$++)$&&M.push({j:$,p:Z([L[$-1][P],L[$][P]],P*31+$)}),E()<.84&&M.push({j:$+.5,p:Z([L[$][P],L[$][(P+1)%S]],P*17+$*5+900)})}let R=(()=>{let P=new Map;return M.forEach($=>{let ee=b=>b.map(w=>w.toFixed(4)).join();P.set(ee($.p[0])+"|"+ee($.p[4]),$.p)}),($,ee)=>{let b=w=>w.map(H=>H.toFixed(4)).join();return P.get(b($)+"|"+b(ee))||P.get(b(ee)+"|"+b($))?.slice().reverse()||[$,ee]}})(),k=[];for(let P=0;P<S;P++){let $=(P+1)%S;k.push([...R([0,0],L[0][P]).slice(0,-1),...R(L[0][P],L[0][$]).slice(0,-1),...R(L[0][$],[0,0]).slice(0,-1)]);for(let ee=1;ee<y.length;ee++){let b=L[ee-1][P],w=L[ee][P],H=L[ee][$],ue=L[ee-1][$];E()<.5?k.push([...R(b,w).slice(0,-1),...R(w,H).slice(0,-1),...R(H,ue).slice(0,-1),...R(ue,b).slice(0,-1)]):(k.push([...R(b,w).slice(0,-1),...R(w,H).slice(0,-1),H]),k.push([b,...R(H,ue).slice(0,-1),...R(ue,b).slice(0,-1)]))}}let X={tMap:{value:null},uAs:x.uAs,uC:x.uC,uB:{value:0},uA:{value:1}},F=(()=>{let P=[],$=[],ee=[],b=[],w=Nn(99);for(let ae of k){let be=ae.reduce((Ue,Ae)=>Ue+Ae[0],0)/ae.length,we=ae.reduce((Ue,Ae)=>Ue+Ae[1],0)/ae.length,Pe=[w(),w(),w()];ae.forEach((Ue,Ae)=>{let Q=ae[(Ae+1)%ae.length];for(let[_e,Le,ce]of[[be,we,0],[Ue[0],Ue[1],1],[Q[0],Q[1],1]])P.push(_e,Le,0),$.push(be,we),ee.push(...Pe),b.push(ce)})}let H=new tt;H.setAttribute("position",new Ee(P,3)),H.setAttribute("c",new Ee($,2)),H.setAttribute("k",new Ee(ee,3)),H.setAttribute("e",new Ee(b,1));let ue=new Ge(H,new nt({uniforms:X,side:ht,transparent:!0,depthTest:!0,vertexShader:`attribute vec2 c; attribute vec3 k; attribute float e; uniform float uB,uAs; uniform vec2 uC; varying vec2 vU; varying float vE,vL,vK,vZ; varying vec3 vN;
      mat3 rot(vec3 a,float t){ a=normalize(a); float s=sin(t),q=cos(t),o=1.-q; return mat3(o*a.x*a.x+q,o*a.x*a.y-a.z*s,o*a.z*a.x+a.y*s,o*a.x*a.y+a.z*s,o*a.y*a.y+q,o*a.y*a.z-a.x*s,o*a.z*a.x-a.y*s,o*a.y*a.z+a.x*s,o*a.z*a.z+q); }
      // it lets go from the middle outwards: a kick, a long weightless moment, then all of it past you
      void main(){ vec2 w=position.xy+uC; vU=w/vec2(uAs,1.)*.5+.5; vE=e; vK=k.x; float R=length(c),t=max(uB-R*.055,0.),hit=1.-exp(-t*11.),go=max(t-.24-.14*k.y,0.); float f=.16*hit+.16*t+go*go*4.6; mat3 T=rot(vec3(k.y-.5,k.z-.5,.35*(k.x-.5))+vec3(-c.y,c.x,0.)*.5,(.40*hit+t*.9+go*go*3.2)*(.5+k.x)*(k.z>.5?1.:-1.)*step(1e-4,t)); vec3 n=T*vec3(0.,0.,1.); vN=n;
        vec3 p=T*vec3(position.xy-c,0.)+vec3(c+uC,0.); vec2 o=normalize(c+vec2(.01,.004)); p.xy+=o*f*(.28+.9*k.z)*(.5+.6*R)+c*f*.8; p.z+=f*(.9+2.6*k.x*k.x)*(1.3-.25*min(R,2.)); vL=t; vZ=p.z; gl_Position=vec4(p.x/uAs,p.y,-p.z*.05,1.-p.z*.30); }`,fragmentShader:"uniform sampler2D tMap; uniform float uB,uA; varying vec2 vU; varying float vE,vL,vK,vZ; varying vec3 vN; void main(){ vec3 n=normalize(vN); vec2 u=vU; u=1.-abs(1.-mod(u,2.)); vec3 c=texture2D(tMap,u+n.xy*.02).rgb; float face=abs(n.z),on=smoothstep(0.,.05,vL); float sh=mix(1.,.42+.62*face,on); float gl=pow(max(dot(n,normalize(vec3(.35,.55,.76))),0.),30.)*on; float bk=gl_FrontFacing?1.:.0; c=mix(vec3(.018,.028,.045)+c*.22,c*sh,bk); c+=vec3(.75,.92,1.)*gl*.55; float ed=smoothstep(.955,.985,vE); c+=mix(vec3(.55,.85,1.),vec3(1.),.3)*ed*(.22+.75*exp(-vL*5.))*on; c+=vec3(.35,.62,.80)*exp(-vL*7.)*.35*on; float a=uA*smoothstep(3.0,2.2,vZ); gl_FragColor=vec4(c,a); }"}));ue.frustumCulled=!1;let pe=new Mn;return pe.add(ue),{s:pe,cam:new Fn,m:ue}})(),O=jn({uA:{value:0},uAs:x.uAs,uC:x.uC,uT:x.uT},"uniform float uA,uAs,uT; uniform vec2 uC; void main(){ vec2 p=(v*2.-1.)*vec2(uAs,1.)-uC; float r=length(p),an=atan(p.y,p.x); float ray=pow(nn(vec2(an*5.+uT*.3,2.)),3.)*1.4+pow(nn(vec2(an*17.-uT*.4,9.)),4.)*1.1; vec3 c=vec3(.62,.88,1.)*(exp(-r*3.2)*1.05+ray*exp(-r*1.25)*.62)+vec3(1.)*exp(-r*r*26.)*.8; gl_FragColor=vec4(c*uA,0.); }",{transparent:!0,blending:tn,blendSrc:Rt,blendDst:Rt}),V=new ye,K=null,J=new ye;function se(){e.getDrawingBufferSize(J),(!K||K.image.width!==J.x||K.image.height!==J.y)&&(K?.dispose(),K=new ma(J.x,J.y),K.minFilter=K.magFilter=At),e.copyFramebufferToTexture(V,K),X.tMap.value=K}let he=new pt,Y=new pt,te=new I,ie=new I,D=(P,$)=>{t.position.copy(P),t.quaternion.copy($),t.updateMatrixWorld(!0)};function C(P){let $=n.aspect<1,ee=n.fov;if(f.on||(f.p.copy(t.position),f.q.copy(t.quaternion),f.on=!0),ie.copy(f.p),te.copy(ve.uMoon.value),he.setFromUnitVectors(m,te),g.setFromAxisAngle(te,.5),he.premultiply(g),n.up.set(0,1,0),P<We.lift){let b=Math.pow(it(.03,We.lift,P),2),w=.01*Math.pow(it(.05,We.lift,P),1.5),H=ci(P,30);D(l.copy(f.p).add(o.set(Math.sin(H*190)*w,Math.abs(Math.sin(H*143))*w*1.2+.05*b,0)),f.q),o.copy(f.p).y+=.12,l.copy(o).sub(n.position),n.rotation.y+=(Math.atan2(-l.x,-l.z)-n.rotation.y)*b*.75,n.rotation.x+=(Math.atan2(l.y,Math.hypot(l.x,l.z))-n.rotation.x)*b*.75,n.fov=$e(ee,31,b),ve.uZoom.value=Ve(0,.22,P)}else if(P<We.chase){let b=it(We.lift,We.aim,P),w=Ve(0,1,b),H=it(We.aim,We.loose,P),ue=.1*Ve(0,.8,H),pe=P>We.loose?Math.pow((P-We.loose)/(We.chase-We.loose),1.6)*16:0;c.copy(ie),c.y=Math.max(ie.y,pn(ie.x,ie.z)+1.25)+.55+.1*w;let ae=l.copy(ie).lerp(c,sn(b,2.6));if(ae.addScaledVector(te,-ue+pe),Y.copy(f.q),p.copy(Y).slerp(he,Ve(.1,.92,b)),g.setFromAxisAngle(te,(1-w)*5.2),p.premultiply(g),H>0&&P<We.loose){let be=.0022*H,we=ci(P,30);ae.x+=Math.sin(we*211)*be,ae.y+=Math.cos(we*173)*be}D(ae,p),n.position.copy(c).addScaledVector(te,$e(-2.9,-1.55,w)),n.position.x+=$e(-.75,-.78,w),n.position.y+=$e(-.1,.34,w),o.copy(c).addScaledVector(te,5),o.x+=$e(.2,-.42,w),o.y+=.1*w,n.lookAt(o),n.rotation.z+=$e(.16,0,w),n.fov=($?60:42)-6*H+16*(P>We.loose?1:0)*St(P-We.loose,6),ve.uZoom.value=1}else if(P<We.hit){let b=it(We.chase,We.hit,P),w=Math.pow(b,1.5),H=$e(ie.z-1,-46,w),ue=$e(ie.x,4.2,Ve(0,1,b)),pe=$e(ie.y+.55,9.6,Math.pow(b,1.25));n.position.set(ue-.35,Math.max(pe,pn(ue,H)+2.1),H+1.7),o.copy(n.position).addScaledVector(te,30),o.y-=$e(1.6,0,w),n.lookAt(o),n.rotation.z+=.16*Math.sin(b*5.2)*(1-b),n.fov=$e($?74:62,$?34:25,Math.pow(b,2.2)),n.updateProjectionMatrix(),n.updateMatrixWorld();let ae=$e(1.45,24,Math.pow(b,4.2));z(ae,b),g.setFromAxisAngle(te,P*26),p.copy(he).premultiply(g),D(l,p),ve.uZoom.value=1}else{n.position.set(3.85,9.6,-44.3);let b=1-.05*it(We.hit,We.burst,P);o.copy(n.position).addScaledVector(te,30),n.lookAt(o),n.fov=($?34:25)*b,D(l.copy(n.position).addScaledVector(te,60),he),ve.uZoom.value=1}n.updateProjectionMatrix()}function z(P,$){l.set($e(.2,0,Ve(.3,1,$)),$e(-.24,0,Ve(.2,.95,$)),-1).normalize().multiplyScalar(P).applyQuaternion(n.quaternion).add(n.position)}let N=null,G=P=>{N||(N=[],t.traverse($=>{$.userData.cord&&N.push(...$.userData.cord)}));for(let $ of N)$.visible=P};function q(P){s.visible=P<.3,G(P<We.loose),ve.uCalm.value=P<We.lift?Ve(0,.25,P):P<We.loose?1:-1.2;let $=ve.uBlast.value[0];P>=We.loose&&P<We.hit?(ve.uBlastOn.value=1,$.set(ie.x,ie.z,ve.uTime.value-(P-We.loose),2)):P>=We.lift&&P<We.loose?(ve.uBlastOn.value=1,$.set(ie.x,ie.z,ve.uTime.value-(P-We.lift)*.7,.9)):($.w=0,ve.uBlastOn.value=0)}let oe=P=>(o.copy(P).project(n),[o.x,o.y]),re=P=>{let $=0;return wr.forEach(ee=>{P>=ee&&$++}),$};function A(P){a.begin();let $=re(P);if(!$)return;let ee=[0,1.6,3.6,5.6,7.6,10][$],b=P-wr[$-1],w=[0,0,1.6,3.6,5.6,7.6][$],H=$e(w,ee,sn(b/.07,2)),[ue,pe]=[x.uC.value.x,x.uC.value.y];for(let ae of M){let be=ae.j%1!==0,we=be?+(H>ae.j+.8):vn((H-ae.j)*1.4);if(we<=0)continue;let Pe=ae.p.map(([Ae,Q])=>[Ae+ue,Q+pe,.0024+.0032/(1+ae.j)]),Ue=Math.max(2,Math.ceil(Pe.length*we));a.path(Pe.slice(0,Ue),1)}}function j(P,$,ee){let b=Math.tan(n.fov*Math.PI/360);n.updateMatrixWorld(),n.matrixWorld.extractBasis(u,h,d),d.negate(),u.multiplyScalar(b*n.aspect),h.multiplyScalar(b),x.t.value=P.texture,x.uT.value=ee,x.uAs.value=n.aspect,x.uPx.value.set(1/P.width,1/P.height).multiplyScalar(P.height/1080),l.copy(ve.uMoon.value).multiplyScalar(300).add(n.position);let[w,H]=oe(l);x.uC.value.set(w*n.aspect+.02,H-.015),A(ee),a.render(e,innerWidth,innerHeight);let ue=ee-We.loose,pe=ee-We.hit,ae=re(ee),be=ae?ee-wr[ae-1]:9,we=it(We.chase,We.hit,ee);x.uDr.value=Ve(.05,We.lift+.05,ee),x.uZ.value.set(w*.5+.5,H*.5+.5,ee<We.lift?.22*Math.pow(it(.15,We.lift,ee),3):ue<0?0:ee<We.hit?.1+.26*Math.sin(Math.PI*vn(we*.9+.12)):0),x.uSp.value=ue<0?0:ee<We.hit?1.1*Ve(0,.12,we)*(1-Ve(.72,.98,we))+.8*St(ue,10):0;let[Pe,Ue]=(t.updateMatrixWorld(),oe(l.copy(t.position)));x.uRing.value.set(Pe*.5+.5,Ue*.5+.5,ue<0?0:3*ue,ue<.08||ee>We.hit?0:.06*St(ue,7)),x.uInk.value=ue>=0&&ue<.042?1:ue>=.042&&ue<.08?2:0,x.uHit.value.set(x.uC.value.x/n.aspect*.5+.5,x.uC.value.y*.5+.5,pe<0?0:1.5*St(pe,16)+(ae?.5*St(be,14):0),pe<0?.45*Ve(.6,1,we):1),x.uLeak.value=ae?.04+Math.pow(it(wr[3]-.02,We.burst,ee),1.25)+.16*St(be,26):0;let Ae=ci(ee,24),Q=ue>=0&&ee<We.hit?.01*St(ue,5)+.0032*Math.sin(Math.PI*we):ae?.0075*St(be,13)*(.4+.2*ae):0;x.uSh.value.set(Math.sin(Ae*311)*Q,Math.cos(Ae*257)*Q,Math.sin(Ae*190)*Q*.5),e.setRenderTarget($),v.render(e)}function W(P,$,ee){let b=ee-We.burst;if(b<0)return;se();let w=vn(b/(We.arrive-.05-We.burst)),H=sn(w,2.6),ue=e.autoClear;e.autoClear=!1;let pe=x.uC.value.x/n.aspect*.5,ae=x.uC.value.y*.5,be=1-Ve(0,.8,w);r.arrive(e,P,$,{way:1,b:Math.min(1,.52+.48*Ve(0,.55,w)),back:1,t:ee,glow:1,spin:2.2*Math.pow(1-w,2.6),near:-9.5*Math.pow(1-w,2.8),at:be>0?{x:pe*be,y:ae*be,k:1}:null,split:.012*Math.pow(1-w,2),tint:Py}),e.autoClear=!1,w<.98&&(O.material.uniforms.uA.value=(1.25*St(b,3.4)+.3*(1-w))*(1-Ve(.55,.97,w)),O.render(e)),b<1.35&&(X.uB.value=b,X.uA.value=1-Ve(1,1.32,b),e.clearDepth(),e.render(F.s,F.cam)),e.autoClear=ue}return{X:We,solo:P=>P>=We.burst+.05,camera:C,world:q,paint:j,over:W,reset:()=>{f.on&&(D(f.p,f.q),f.on=!1),ve.uCalm.value=0,ve.uBlast.value[0].w=0,ve.uBlastOn.value=0,s.visible=!0,G(!0)},tests:[.2,.7,1.18,1.5,2.3,2.8,3.6]}}var Ze={flood:.1,still:1.02,drop:1.1,turn:1.34,under:1.98,gather:2.05,arrive:4.2},Ly=new I(.35,.95,1);function Sd({cam:n,renderer:e,kat:t,ron:i,stars:s,birth:r,mind:a}){let o=new I,l=new I,c=new I,u=new I,h=new I,d=new pt,p=new pt,g=new ft,_=new I(0,1,0),m=new I(1,0,0),f=new I(0,0,1),x={t:{value:null},uT:{value:0},uAs:{value:1},uPx:{value:new ye},uC:{value:new I},uF:{value:h},uR:{value:c},uU:{value:u},uM:ve.uMoon,cMoon:ve.cMoon,cGlow:ve.cGlow,uH:{value:-5},uK:{value:0},uDrop:{value:new Qe(0,0,-1,0)},uDeep:{value:0},uGone:{value:0},uDay:ve.uDay,uL:{value:_},uLa:{value:m},uLb:{value:f},uMo:{value:1},uSw:{value:1},uBub:{value:0},uKoi:{value:new I}},v=jn(x,`uniform sampler2D t; uniform float uT,uAs,uH,uK,uDeep,uGone,uDay,uMo,uSw,uBub; uniform vec2 uPx; uniform vec3 uC,uF,uR,uU,uM,uL,uLa,uLb,cMoon,cGlow,uKoi; uniform vec4 uDrop;
    vec3 where_(vec3 w){ vec3 q=w-uC; float z=dot(q,uF); return vec3(dot(q,uR)/dot(uR,uR)/z*.5+.5,dot(q,uU)/dot(uU,uU)/z*.5+.5,z); }
    float wav(vec2 p){ return nn(p*1.3+vec2(uT*.35,uT*.2))*.6+nn(p*3.1-vec2(uT*.5,-uT*.3))*.3+nn(p*7.+uT*.6)*.1; }
    // rings from the drop: a tight train of them, fading as they widen
    float ring(vec2 p){ if(uDrop.z<0.)return 0.; float r=length(p-uDrop.xy),f=r-uDrop.z*3.4; return sin(f*13.)*exp(-f*f*(f>0.?9.:1.1))*exp(-uDrop.z*1.5)*uDrop.w/(.6+r*.5); }
    float hgt(vec2 p,float far){ return wav(p*.55)*.020*uK*far+ring(p)*.050; }
    // a carp seen from beneath, bent along the circle it swims: s runs back from the nose, l is how far off its spine you are
    vec4 koi(vec2 p,float th,float R,float L,float red,float ph){ float r=length(p),da=mod(th-atan(p.y,p.x)+3.1416,6.2832)-3.1416,s=da*R,u=s/L; if(u<-.15||u>1.55)return vec4(0.); float l=(r-R)/L-.075*smoothstep(.25,1.35,u)*sin(u*3.9-uT*7.5+ph),al=abs(l),U=max(u,0.); float w=max(.355*sqrt(U)*exp(-2.25*U)-.016*U,.030*smoothstep(.0,.03,u)); float a=smoothstep(w+.010,w-.006,al)*smoothstep(-.004,.006,u)*smoothstep(1.0,.94,u);
      // tail: two soft blades, rays fanning from its root
      float k=u-.86,hw=k*.40+.018,ta=al/max(hw,.001),end=1.40-.20*exp(-ta*ta*5.)-.06*ta*ta; float tail=smoothstep(1.05,.82,ta)*smoothstep(.0,.05,k)*smoothstep(end+.03,end-.10,u); float tr=.62+.38*sin(atan(l,k+.05)*74.+sin(k*30.)*.3);
      // side fins, sculling
      float fa=.86+.22*sin(uT*3.6+ph); vec2 d=vec2(cos(fa),sin(fa)),f=vec2(u-.235,al-.072); vec2 q=vec2(dot(f,d),dot(f,vec2(-d.y,d.x))); float fw=.020+.40*max(q.x,0.)-1.10*max(q.x,0.)*max(q.x,0.); float fin=smoothstep(fw+.006,fw-.012,abs(q.y-.10*q.x))*smoothstep(-.02,.01,q.x)*smoothstep(.235,.185,q.x); float fr=.62+.38*sin(atan(q.y,q.x+.03)*52.);
      vec2 d2=vec2(.90,.44),g=vec2(u-.56,al-.052); q=vec2(dot(g,d2),dot(g,vec2(-d2.y,d2.x))); float fin2=smoothstep(.026,.010,abs(q.y))*smoothstep(-.02,.01,q.x)*smoothstep(.115,.07,q.x);
      float n=nn(vec2(u*7.+ph*3.1,l*13.+ph))*.72+.28*nn(vec2(u*21.+ph,l*30.)),pat=smoothstep(.47,.51,n-.055*red)*smoothstep(.03,.07,u)*smoothstep(.93,.86,u); vec3 A=vec3(.0040,.0080,.0130),B=vec3(.200,.245,.250),V=vec3(.245,.017,.0085); vec3 c=mix(mix(B,A,red),V*mix(1.15,.85,red),pat); 
      float x=al/max(w,.001),vol=1.-x*x; c*=.30+.95*sqrt(max(vol,0.)); float sc=sin(u*150.+l*120.)*sin(u*150.-l*120.); c*=1.+.16*sc*smoothstep(.16,.28,u)*vol; c+=vec3(.10,.17,.18)*exp(-pow((x-.30)*5.,2.))*.42*smoothstep(.05,.2,u)*smoothstep(.95,.6,u); // wet light along the back
      c+=vec3(.16,.30,.32)*smoothstep(.72,1.,x)*.30; c=mix(c,vec3(.001,.002,.003),smoothstep(.017,.010,length(vec2(u-.075,al-.058)))); 
      vec3 fc=mix(mix(vec3(.15,.20,.21),vec3(.010,.020,.028),red),V*1.1,.45); float m=max(a,max(tail*tr*.80,max(fin*fr,fin2*.7)*.72)); return vec4(mix(mix(fc*(.55+.6*max(tail*tr,fin*fr)),c,a),vec3(.006,.050,.066),.16),m); }
    vec3 sea(vec3 rd,vec2 v){ // below it: light above, nothing beneath
      float up=rd.y,dep=max(uH-uC.y,.02); vec3 c=mix(vec3(.0008,.0032,.0080),vec3(.0030,.020,.032),smoothstep(-.75,.35,up)); c=mix(c,vec3(.006,.046,.062),smoothstep(.10,.95,up)); vec3 e=rd-uL*dot(rd,uL); vec2 m0=vec2(dot(e,uLa),dot(e,uLb)),m=m0; float r0=length(m0),front=step(0.,dot(rd,uL));
      if(up>.03){ float D=dep/up,fade=smoothstep(.05,.45,up); vec2 p=uC.xz+rd.xz*D; float w1=nn(p*2.1+vec2(uT*.5,uT*.3)),w2=nn(p*3.7-vec2(uT*.6,uT*.25)); float ca=pow(max(1.-abs(w1-w2)*2.1,0.),14.); c+=vec3(.012,.115,.130)*ca*exp(-D*.16)*fade*.50*smoothstep(3.2,.4,dep);
        // the moon through the skin of the water: pulled into slivers by the swell, and slowly put back together
        float sw=uSw; m.x+=(nn(vec2(m.y*11.+uT*.9,uT*1.6))-.5)*.085*sw+(nn(vec2(m.y*52.-uT*2.,3.+uT*2.6))-.5)*(.050+.32*smoothstep(.02,.19,abs(m.y)))*sw; m.y+=(nn(vec2(m.x*6.,uT*1.2+9.))-.5)*.020*sw; float l=length(m),an=atan(m0.y,m0.x); float gap=smoothstep(.30,.46,nn(vec2(m.y*46.+uT*2.1,m0.x*2.5+uT*.8))+.62*(1.-sw)+.42*smoothstep(.19,.05,l)); float disc=smoothstep(.196,.180,l)*gap; float sh=smoothstep(.36,.72,nn(m*8.+4.)*.6+nn(m*19.)*.4);
        float ray=pow(nn(vec2(an*6.+3.,uT*.30)),2.6)*.9+pow(nn(vec2(an*15.-2.,uT*.45+5.)),3.4)*1.1; ray*=smoothstep(3.14,2.8,abs(an)); c*=mix(1.,.10+1.15*exp(-r0*r0*2.6),fade);
        c+=((cMoon*.72+vec3(.02,.06,.07))*disc*(.62-.27*sh)+(cMoon*.25+vec3(.02,.17,.20))*exp(-r0*4.6)*.42+(cMoon*.16+vec3(.012,.115,.135))*ray*exp(-r0*2.3)*smoothstep(.12,.36,r0)*.62)*fade*uMo; }
      // the lilies came down with you
      for(int i=0;i<8;i++){ float fi=float(i),h1=hh(vec2(fi,3.)),h2=hh(vec2(fi,8.)),h3=hh(vec2(fi,5.)); vec2 q=(v-.5)*vec2(uAs,1.)-vec2((h1-.5)*1.9+.05*sin(uT*1.3+fi),mod(h2+uDeep*(.10+.10*h3)+uT*.05,1.5)-.75); float a=fi*1.7+uT*(.5+h3)*(h1>.5?1.:-1.),sz=.020+.034*h3*h3; q=mat2(cos(a),sin(a),-sin(a),cos(a))*q; q.y+=q.x*q.x*5.; float b=.10+.7*h3*h3; float d=length(q/vec2(sz,sz*(.18+.10*sin(uT*2.+fi)))); c=mix(c,vec3(.20,.009,.007)*(.35+.7*h1),smoothstep(1.+b,1.-b,d)*.9*uMo); }
      if(uKoi.z>0.){ vec4 k=koi(m0,uKoi.x,uKoi.y,.40,1.,0.); c=mix(c,k.rgb,k.a*uKoi.z*front); k=koi(m0,uKoi.x+3.1416,uKoi.y*1.04,.34,0.,2.4); c=mix(c,k.rgb*(.30+.7*smoothstep(.55,.15,r0)),k.a*uKoi.z*front); }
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
      float mm=exp(-abs(men)*260.); c+=(cGlow*.9+vec3(.10,.22,.24))*mm*step(-.2,men)*step(men,.2)*step(abs(uC.y-uH),.25); c=mix(c,vec3(.0016,.0040,.0080),uGone); gl_FragColor=vec4(c,men<0.?1.:s.a); }`),y=!1;function S(){if(y)return;y=!0;let X=Nn(777),F=a.from.array;for(let O=0;O<As;O++){let V=X()*6.283,K=-7+17.5*Math.pow(X(),1.3),J=1.1+(12.6-K)*.42*(.15+Math.pow(X(),.55));F[O*3]=Math.cos(V)*J*1.35,F[O*3+1]=Math.sin(V)*J*.8,F[O*3+2]=K}a.from.needsUpdate=!0}let E=X=>X<Ze.flood?-5:$e(-.75,1.62,Ve(Ze.flood,Ze.still,X)*.5+.5*sn(it(Ze.flood,Ze.still,X),1.6)),T=new I;function L(X){let F=n.aspect<1,O=n.fov;T.copy(n.position);let V=E(X),K=Ve(Ze.flood,Ze.still,X),J=.012*Math.sin(X*1.7);ve.uZoom.value=Ve(0,.5,X);let se=Math.max($e(T.y,V+.62,K),V+.34),he=$e(T.z,5.75,K);if(d.copy(n.quaternion),X<Ze.turn)n.position.set(T.x+J,se,he),o.set(T.x+.85*K,se+$e(1,.34,K),-20),g.lookAt(n.position,o,u.set(0,1,0)),p.setFromRotationMatrix(g),n.quaternion.slerp(p,K),n.fov=$e(O,F?54:47,K);else{let Y=it(Ze.turn,Ze.under,X),te=Y*Y*(3-2*Y),ie=Math.max(0,X-Ze.turn-.22),D=1.62+.62-1.05*te-2.5*Math.pow(ie,1.5);n.position.set(T.x+.02,D,5.75-.5*te),o.set(T.x+.85,n.position.y+$e(.34*1,0,te)*1,-20),g.lookAt(n.position,o,u.set(0,1,0)),p.setFromRotationMatrix(g),n.quaternion.copy(p),n.rotateZ(Math.PI*Ve(0,1,Y)),_.copy(ve.uMoon.value),_.y+=1.25,_.normalize(),o.copy(n.position).add(_),g.lookAt(n.position,o,u.set(0,-1,0)),p.setFromRotationMatrix(g),m.set(1,0,0).applyQuaternion(p),f.set(0,1,0).applyQuaternion(p),n.quaternion.slerp(p,Ve(Ze.turn+.24,Ze.gather+.5,X)),n.fov=(F?54:47)+16*Math.sin(Math.PI*Y)*.8}n.updateProjectionMatrix()}function Z(X){s.visible=X<.5,ve.uCalm.value=Ve(0,.5,X)}function M(X,F,O){let V=Math.tan(n.fov*Math.PI/360);n.updateMatrixWorld(),n.matrixWorld.extractBasis(c,u,h),h.negate(),c.multiplyScalar(V*n.aspect),u.multiplyScalar(V),x.uC.value.copy(n.position),x.t.value=X.texture,x.uT.value=O,x.uAs.value=n.aspect,x.uPx.value.set(1/X.width,1/X.height),x.uH.value=E(O),x.uK.value=$e(1,.1,Ve(Ze.still-.35,Ze.drop-.05,O))+.5*Ve(Ze.turn,Ze.under,O),x.uDrop.value.set(n.position.x+(O<Ze.turn,.15),5.75-2.5,O<Ze.drop?-1:O-Ze.drop,1),x.uDeep.value=Math.max(0,E(O)-n.position.y);let K=it(Ze.turn+.3,Ze.gather+1.45,O);x.uKoi.value.set(-1.2+5.6*Math.pow(K,.92)+1.5*K*K*K,$e(.86,.235,sn(K,2.1))-.1*Ve(.75,1,K),Ve(0,.16,K)*(1-Ve(.84,1,K))),x.uSw.value=1-.8*Ve(Ze.gather+.1,Ze.gather+1.1,O),x.uBub.value=O<Ze.turn+.28?0:1-Ve(Ze.turn+.34,Ze.turn+.95,O),x.uMo.value=1-.9*Ve(Ze.gather+.75,Ze.gather+1.45,O),x.uGone.value=Ve(Ze.gather+1,Ze.gather+1.75,O),e.setRenderTarget(F),v.render(e)}function R(X,F,O){if(O<Ze.under-.12){y=!1;return}S();let V=vn((O-Ze.gather)/(Ze.arrive-.06-Ze.gather)),K=Ve(Ze.under-.12,Ze.under+.55,O);r.arrive(e,X,F,{way:2,b:Math.max(1e-4,V),back:Ve(Ze.gather+1.05,Ze.gather+1.8,O),t:O,a:K*$e(.55,1,Ve(.25,.8,V)),glow:Ve(.55,.97,V),spin:-.9*Math.pow(1-V,2),near:2.4*Math.pow(1-V,2),tint:Ly})}return{X:Ze,solo:X=>X>=Ze.turn+.75,camera:L,world:Z,paint:M,over:R,reset:()=>{ve.uCalm.value=0,s.visible=!0,y=!1},tests:[.5,1.2,1.7,2.2,3.2]}}var Ce={rush:.06,cut:.52,open:1.12,glint:1.4,snap:1.86,dive:2.04,inside:2.62,arrive:4.2},Iy=new I(.35,.95,1),Dy=[[0,0],[Ce.open,.1],[Ce.open+.083,.52],[Ce.open+.166,1.13],[Ce.open+.29,1],[Ce.snap,.8],[Ce.snap+.083,.88]];function Td({cam:n,renderer:e,ron:t,stars:i,birth:s}){let r=new I,a=new I,o=new pt,l=new pt,c=new ft,u=new I,h=new I(0,1,0),d=!1,p={t:{value:null},uE:{value:0},uAs:{value:1},uT:{value:0},uD:{value:0},uB:{value:0},uC:{value:new ye},uO:{value:0},uZ:{value:1},uPu:{value:.15},uIce:{value:0},uLit:{value:0},uNeg:{value:0},uGl:{value:0},uIn:{value:0},uRun:{value:0},uGone:{value:0},uLk:{value:new ye},uPx:{value:.002},uHa:{value:1}},g=jn(p,`uniform sampler2D t; uniform float uE,uAs,uT,uD,uB,uO,uZ,uPu,uIce,uLit,uNeg,uGl,uIn,uRun,uGone,uPx,uHa; uniform vec2 uC,uLk;
    float ln(float d,float w){ return (1.-smoothstep(w-uPx,w+uPx,abs(d)))*smoothstep(0.,.0015,w); } float ed(float d){ return smoothstep(-uPx,uPx,d); }
    float bx(vec2 p,vec2 b){ vec2 d=abs(p)-b; return max(d.x,d.y); }
    float gate_(vec2 p){ float g=min(min(bx(p-vec2(-.55,-.35),vec2(.075,.65)),bx(p-vec2(.55,-.35),vec2(.075,.65))),bx(p-vec2(0.,.08),vec2(.72,.055))); return min(g,bx(p-vec2(0.,.36+.10*p.x*p.x),vec2(.95,.085))); }
    vec3 iris(vec2 q,out float in_){ float r=length(q),an=atan(q.y,q.x),R=.385; in_=ed(R-r); vec3 warm=vec3(.62,.21,.030),wlo=vec3(1.05,.52,.10),cold=vec3(.035,.30,.42),clo=vec3(.25,.95,1.10); float fr=uIce*.60-.05-r+.07*(nn(vec2(an*11.,5.))-.5)+.03*(nn(vec2(an*37.,2.))-.5),ic=smoothstep(-.006,.006,fr); vec3 hi=mix(wlo,clo,ic),lo=mix(warm,cold,ic); float k=clamp((r-uPu)/(R-uPu),0.,1.);
      float f=nn(vec2(an*9.,k*1.6+3.))*.5+nn(vec2(an*23.,k*2.4))*.32+nn(vec2(an*61.,k*3.))*.25; vec3 c=mix(lo,hi,smoothstep(.38,.78,f)*(1.-k*.55)); 
      float zig=uPu+.055+.035*nn(vec2(an*8.,2.)); c=mix(c,hi*1.05,(1.-smoothstep(zig-.012,zig+.004,r))*.75); // the collar round the pupil
      c*=mix(.20,1.,smoothstep(.22,-.16,q.y+.05*sin(q.x*9.))); c+=hi*.42*smoothstep(.10,.34,-q.y+q.x*.15)*smoothstep(R,R-.09,r)*(.6+.7*f); c*=1.-.93*smoothstep(R-.052,R-.012,r+.012*nn(vec2(an*17.,1.))); c*=.36+.33*uLit; c+=vec3(.55,.75,.8)*exp(-abs(fr)*70.)*step(.001,uIce)*step(uIce,.95)*in_; return c; }
    vec3 deep(vec2 q){ // what is inside it: his fibres become a throat of light
      float r=length(q)+1e-4,an=atan(q.y,q.x),z=log(r)*1.5-uRun; float f=pow(nn(vec2(an*14.+3.,z*.8)),3.2)*1.5+pow(nn(vec2(an*39.,z*1.3+7.)),4.5)*1.7+pow(nn(vec2(an*5.,z*.5+2.)),2.)*.18; f*=mix(1.,smoothstep(3.1416,2.95,abs(an)),.9); vec3 w=mix(vec3(1.,.46,.10),vec3(.22,.80,1.),smoothstep(.1,1.4,uIn*1.7-r*.25)); float ring=pow(.5+.5*sin(z*5.+nn(vec2(an*3.,z))*4.),10.)*.10; return w*(f+ring)*smoothstep(.02,.75,r)*.62; }
    vec4 face(vec2 q){ // 1 across is the half-width of the eye
      float tw=uD; vec2 w=q; w+=(vec2(nn(q*7.+tw*31.),nn(q*7.+9.+tw*17.))-.5)*.0045; float x=w.x/1.02,e=max(1.-x*x,0.),tl=.095*x-.01;
      float U_=tl+.355*pow(max(1.-pow(abs(x+.13*e),2.5),0.),.78),L_=tl-.225*pow(max(1.-pow(abs(x-.20*e),2.3),0.),.86); float lid=mix(L_+.012*e,U_,uO); float inx=step(abs(x),1.);
      // the band of light the hat lets through
      float hat=.50+.10*x-.05*x*x,chin=-.50+.16*x+.05*sin(x*3.); float lit=ed(hat-w.y+.012*nn(vec2(x*40.,2.)))*ed(w.y-chin); lit*=1.-ed(-1.37+.17*w.y+.30*w.y*w.y-w.x)*1.;
      vec3 S=vec3(.013,.024,.036),Lt=vec3(.118,.140,.146),mid=vec3(.046,.064,.078); vec3 c=mix(S,Lt,lit);
      c=mix(c,vec3(.168,.176,.166),lit*ed(.055+.05*x-abs(w.y-(-.30+.17*x))+.05*sin(x*2.+1.))*smoothstep(-1.,-.6,x)*.9); // where the light sits on the cheek
      float sb=.30+.17*x+.16*x*x*step(0.,-x)-.10*smoothstep(-.9,-.1,x)+.17*smoothstep(-.55,.75,x)-.30*smoothstep(-.92,-1.25,x),soc=ed(w.y-sb)*lit; c=mix(c,mid,soc); // the hollow under the brow, one flat tone
      float bag=w.y-(L_-.085*pow(e,.7)*(1.+.25*x)); c=mix(c,mid,lit*ed(bag)*ed(L_-w.y)*step(abs(x),1.)*.85); c*=1.-.20*lit*smoothstep(.2,-1.6,w.x);
      // pencil in the shadows
      float ha=nn(vec2((w.x+w.y*.55)*92.,(w.y-w.x*.55)*5.)+tw*3.); c+=(1.-lit)*vec3(.010,.017,.022)*smoothstep(.55,.85,ha); c-=lit*.028*smoothstep(.60,.85,ha)*soc;
      // the straw of the hat, above
      if(w.y>hat){ float hy=w.y-hat; float st=nn(vec2(w.x*3.+hy*.4,hy*46.)); c+=vec3(.030,.026,.018)*smoothstep(.62,.8,st)*smoothstep(0.,.35,hy); c+=vec3(.16,.13,.085)*ln(hy-.035-.01*nn(vec2(x*9.,1.)),.006)*.6; }
      // the white of it, never white
      float op=inx*ed(lid-w.y)*ed(w.y-L_); vec2 iq=w-vec2(-.02,.045)-uLk; if(op>0.){ vec3 wh=mix(vec3(.205,.235,.245),vec3(.050,.074,.094),ed(w.y-(lid-.105-.03*x))); wh=mix(wh,vec3(.085,.112,.130),smoothstep(.55,1.,abs(x))); wh=mix(wh,vec3(.15,.065,.055),smoothstep(-.86,-.97,x)); float in_; vec3 ir=iris(iq,in_); float r=length(iq),pe=uPu*(1.+.006*sin(atan(iq.y,iq.x)*7.+1.)); vec3 e_=mix(wh,ir,in_); float pu=ed(pe-r); e_=mix(e_,vec3(.002,.003,.005)+deep(iq/max(uPu,.02))*uIn,pu);
        e_*=1.-.62*ed(w.y-(lid-.075-.015*x))*(1.-uIn); // the lid's own shadow
        vec2 g=(iq-vec2(-.150,.115))/.098; float gd=length(g),gm=1.-smoothstep(1.-uPx*10.,1.+uPx*10.,gd); vec3 mo=vec3(.95,.92,.84)*(.86+.14*nn(g*3.)); mo=mix(mo,vec3(.46,.030,.022),(1.-smoothstep(-.02,.02,gate_((g-vec2(.12,-.22))*1.35)))*.95); e_=mix(e_,mo*.60,gm*uGl); e_=mix(e_,vec3(.50,.54,.55),(1.-smoothstep(.9,1.05,length((iq-vec2(.165,-.165))/vec2(.034,.026))))*uGl*.8); c=mix(c,e_,op); c+=vec3(.42)*op*ln(w.y-L_-.016,.0045*smoothstep(-.75,-.3,x)*smoothstep(.75,.3,x))*.45*(1.-uIn); }
      vec3 K=vec3(.0025,.0035,.006); float ink=0.;
      // upper line: thin at the nose, heavy over the iris, off the end in three strokes
      float th=.012+.062*smoothstep(-1.,.15,x)*(1.-.42*smoothstep(.4,1.05,x)),ld=w.y-lid; ink=max(ink,step(-1.03,x)*step(x,1.)*ed(ld+.010)*ed(th-ld)); 
      for(int i=0;i<4;i++){ float fi=float(i); vec2 s=vec2(.80+.085*fi,0.); float lx=(w.x/1.02-s.x)/(.30-.03*fi),y0=mix(L_,U_,uO)+.02; float cy=y0+(.10+.03*fi)*lx*lx*mix(-.5,1.,uO)+.035*lx; ink=max(ink,step(0.,lx)*step(lx,1.)*ln(w.y-cy,.026*(1.-lx))); }
      float lw=.007+.013*smoothstep(-.2,.8,x); ink=max(ink,inx*step(-.80,x)*ln(w.y-L_+.004,lw*smoothstep(1.,.9,abs(x))));  for(int i=0;i<5;i++){ float fi=float(i),x0=.18+.14*fi; float dy=L_-w.y; ink=max(ink,step(0.,dy)*step(dy,.055+.008*fi)*ln(x-x0-dy*(.7+.1*fi),.007*(1.-dy/.09))); }
      float cr=mix(U_,U_+.105+.02*x,uO)+.028; ink=max(ink,step(-.86,x)*step(x,1.12)*ln(w.y-cr,.0085*smoothstep(-.86,-.2,x)*smoothstep(1.12,.5,x))*uO); 
      float bl=tl-.375+.10*x*x; ink=max(ink,ln(w.y-bl,.0065*smoothstep(-.8,-.45,x)*smoothstep(.25,-.2,x))); 
      ink=max(ink,ln(w.y-(-.055-.55*(x+1.03)),.007*smoothstep(-1.28,-1.05,x)*step(x,-.99))); // the corner
      // brow
      float bx_=(w.x+.02)/1.30,by=.560+.225*bx_-.13*bx_*bx_-.035*uLit-.02*(1.-uO); float bw=.078*smoothstep(-1.,-.72,bx_)*pow(max(1.-bx_,0.)/1.6,.55)*step(bx_,1.); float hair=nn(vec2((w.x*.62-w.y*1.5)*40.,w.y*5.))*.7+nn(vec2((w.x*.62-w.y*1.6)*95.,2.))*.4; float bd=abs(w.y-by)-bw*(.72+.55*hair); ink=max(ink,ed(-bd)); 
      // a few hairs the wind has pulled across
      for(int i=0;i<5;i++){ float fi=float(i),k=clamp((1.35-w.y)/(1.55+.32*fract(fi*.61+.1)),0.,1.),wv=(sin(uD*7.+k*3.5+fi*1.3)*.6+sin(uD*15.+fi*2.1)*.3)*k*k; float A=.10+.85*fract(fi*.73+.35),B=.75+.95*fract(fi*.41+.62),sx=.52+.30*fi-.10*fract(fi*.5)*3.+A*k-B*k*k+.14*wv; float slope=1.+.6*abs(A-2.*B*k); ink=max(ink,ln((w.x-sx)/slope,(.004+.011*fract(fi*.37+.2))*sin(3.1416*min(k*.9+.1,1.))*step(k,.995)*step(-9.,w.y))*uHa*step(0.,1.35-w.y)); }
      c=mix(c,K,ink); c+=vec3(.22,.30,.34)*ln(w.x-(-1.37+.17*w.y+.30*w.y*w.y),.006)*ed(hat-w.y)*step(chin,w.y)*.7; return vec4(c,op); }
    void main(){ if(uE<.5){ vec4 s=texture2D(t,v); vec3 c=vec3(0.); float w=0.; vec2 d=v-uC; for(int i=0;i<14;i++){ float k=float(i)/13.; c+=texture2D(t,uC+d*(1.-uB*k)).rgb*(1.-.5*k); w+=1.-.5*k; } vec2 p=d*vec2(uAs,1.); float an=atan(p.y,p.x),n=pow(nn(vec2(an*38.,uD*61.)),7.)*2.2+pow(nn(vec2(an*90.,uD*37.)),9.)*2.; c=c/w; float r=length(p); c+=vec3(.34,.42,.46)*min(n,1.)*smoothstep(.22,.85,r)*uB*4.; c*=1.-smoothstep(.15,.95,r)*uB*2.4; gl_FragColor=vec4(max(c,0.),s.a); return; }
      vec2 p=(v*2.-1.)*vec2(uAs,1.)/min(1.,uAs/1.5); p*=1.02; vec2 o=vec2(-.02,.045)+uLk; vec2 q=mix(p,p/uZ+o*(1.-1./uZ),1.); vec4 f=face(q); vec3 c=f.rgb; 
      if(uZ>1.4){ float k=.035*smoothstep(1.4,4.,uZ)*(1.-uIn); vec3 m=c; m+=face((q-o)*(1.-k*(.6+1.6*hh(v*731.+uT)))+o).rgb; c=m*.5; }
      float r=length(p),an=atan(p.y,p.x); float n=pow(nn(vec2(an*31.,uD*53.)),6.)*2.+pow(nn(vec2(an*83.,uD*41.)),8.)*2.; c=mix(c,vec3(.002,.003,.006),min(n,1.)*smoothstep(1.05,1.75,r)*uB); // focus lines, in ink
      c*=1.-.45*smoothstep(1.,2.1,r)*(1.-uIn); if(uNeg>.5){ float g=dot(c,vec3(.33)); c=mix(vec3(.50,.49,.46),vec3(.002),smoothstep(.074,.080,g)); if(f.a>.5&&length(q-o)<.385)c=mix(vec3(.02,.55,.75),vec3(.002),step(length(q-o),uPu)); }
      c=mix(c,vec3(.0016,.0040,.0080),uGone); gl_FragColor=vec4(max(c,0.),1.); }`);function _(){if(d)return;let S=new An().setFromObject(t);isFinite(S.max.y)&&(S.getCenter(r),r.y=S.max.y-.16*(S.max.y-S.min.y),d=!0)}function m(S){_(),ve.uZoom.value=Ve(0,.3,S),u.copy(n.position);let E=it(Ce.rush,Ce.cut,S),T=-.03*Math.sin(Math.PI*vn(E*3))+Math.pow(E,3.1),L=Math.max(.001,u.distanceTo(r));a.copy(r).sub(u).normalize(),n.position.copy(u).addScaledVector(a,(L-2.3)*T),o.copy(n.quaternion),c.lookAt(u,r,h),l.setFromRotationMatrix(c),n.quaternion.copy(o).slerp(l,Ve(0,.7,E)),n.fov=$e(n.fov,26,E*E),n.updateProjectionMatrix(),n.updateMatrixWorld(),a.copy(r).project(n),p.uC.value.set(vn(a.x*.5+.5),vn(a.y*.5+.5))}let f=S=>{i.visible=S<.3},x=S=>{let E=0;for(let[T,L]of Dy)S>=T&&(E=L);return E};function v(S,E,T){p.t.value=S.texture,p.uAs.value=n.aspect,p.uT.value=T,p.uD.value=ci(T);let L=T>=Ce.cut;p.uE.value=L?1:0;let Z=it(Ce.dive,Ce.inside+.75,T);if(!L)p.uB.value=.2*Math.pow(it(Ce.rush,Ce.cut,T),2.2);else{let M=1+.035*sn(it(Ce.cut,Ce.open,T),2)+.11*(T>Ce.open?sn(it(Ce.open,Ce.open+.5,T),4):0)+.035*it(Ce.open+.3,Ce.dive,T);p.uZ.value=M*Math.exp(4.6*Math.pow(Z,1.65)),p.uPx.value=Math.min(.004,1.5/S.height)/Math.min(M,1.2)*(p.uZ.value>2?2/p.uZ.value:1)+2e-4,p.uO.value=x(T),p.uB.value=T>Ce.open+.16?$e(.95,.5,it(Ce.open+.16,Ce.open+.5,T)):0,p.uGl.value=T>Ce.open+.16?1-Ve(Ce.dive+.16,Ce.dive+.42,T):0,p.uHa.value=1-Ve(Ce.dive,Ce.dive+.3,T),p.uLit.value=T>Ce.glint?Ve(Ce.glint,Ce.glint+.2,T):0,p.uIce.value=T>=Ce.snap?sn(it(Ce.snap,Ce.dive+.25,T),2):0,p.uPu.value=T<Ce.snap?.165-.012*Ve(Ce.open,Ce.snap,T):$e(.155,.068,sn(it(Ce.snap,Ce.snap+.1,T),2))+.1*Ve(Ce.dive,Ce.inside,T),p.uLk.value.set(0,0),T<Ce.glint&&T>Ce.open&&p.uLk.value.set(-.05,-.03),p.uNeg.value=T>=Ce.snap&&T<Ce.snap+.042?1:0,p.uIn.value=Ve(Ce.dive+.1,Ce.inside,T),p.uRun.value=T*1.2+3.4*Math.pow(Z,1.5)+5*Ve(Ce.inside,Ce.arrive,T),p.uGone.value=Ve(Ce.inside+.55,Ce.inside+1.35,T)}e.setRenderTarget(E),g.render(e)}function y(S,E,T){if(T<Ce.inside-.3)return;let L=it(Ce.inside-.3,Ce.arrive-.06,T),Z=sn(it(Ce.inside-.3,Ce.arrive-.35,T),2.6),M=T>=Ce.arrive-.35?1:$e(.015,1,Z);s.arrive(e,S,E,{way:1,b:Math.max(1e-4,Math.min(1,L*1.02)),back:Ve(Ce.inside+.55,Ce.inside+1.35,T),t:T,a:Ve(Ce.inside-.3,Ce.inside,T)*$e(1.4,1,L),glow:Ve(.35,.97,L),spin:-1.6*Math.pow(1-L,2.4),near:0,at:M===1?null:{x:0,y:0,k:M},tint:Iy})}return{X:Ce,solo:S=>S>=Ce.cut,camera:m,world:f,paint:v,over:y,reset:()=>{i.visible=!0},tests:[.4,.8,1.3,Ce.snap+.02,2.4,3.2]}}var Ui,Cs,Uy=.5;function $c(n,e,t,i){let s=n.sampleRate,r=n.createGain(),a=n.createGain(),o=n.createConvolver();r.connect(e),a.gain.value=.34,r.connect(a),a.connect(o),o.connect(e);{let f=s*2.2|0,x=n.createBuffer(2,f,s);for(let v=0;v<2;v++){let y=x.getChannelData(v),S=0;for(let E=0;E<f;E++){let T=Math.exp(-E/s*2.9),L=Math.max(.12,.75*Math.exp(-E/s*2.2));S+=L*(Math.random()*2-1-S),y[E]=S*T}}o.buffer=x}let l=n.createBuffer(1,s*3|0,s);{let f=l.getChannelData(0);for(let x=0;x<f.length;x++)f[x]=Math.random()*2-1}let c=(f,x,v=0,y=r)=>{let S=n.createGain(),E=n.createStereoPanner();E.pan.value=v,S.gain.setValueAtTime(1e-4,f);for(let[T,L]of x)S.gain.exponentialRampToValueAtTime(Math.max(L,1e-4),f+T);return S.connect(E),E.connect(y),S},u=(f,x,v,y,S,E,{pan:T=0,type:L="bandpass",bend:Z=1}={})=>{let M=n.createBufferSource(),R=n.createBiquadFilter();M.buffer=l,M.loop=!0,R.type=L,R.Q.value=S,R.frequency.setValueAtTime(v,f),R.frequency.exponentialRampToValueAtTime(y,f+x*Z),M.connect(R),R.connect(c(f,E,T)),M.start(f,Math.random()*2),M.stop(f+x+.05)},h=(f,x,v,y,S,{pan:E=0,type:T="sine",bend:L=.6}={})=>{let Z=n.createOscillator();Z.type=T,Z.frequency.setValueAtTime(v,f),Z.frequency.exponentialRampToValueAtTime(y,f+x*L),Z.connect(c(f,S,E)),Z.start(f),Z.stop(f+x+.02)},d=(f,x,v,y=1)=>{x*=1.9,u(f-.035,.15,1400,7800,1.1,[[.03,x*.9],[.06,x*.5],[.14,1e-4]],{pan:v,bend:.5}),u(f,.2,5200,2400,3,[[.006,x*.45],[.19,1e-4]],{pan:-v});for(let[S,E,T]of[[2637,.09,.7],[3951,.06,.55],[5870,.045,.4],[7912,.03,.28]])h(f,T*y,S*(1+v*.02),S*(1+v*.02)*.996,[[.004,E*x],[T*y,1e-4]],{pan:v*.6})},p=(f,x,v=92,y=27,S=1.5)=>{x*=.82,h(f,S,v,y,[[.008,x],[.25,x*.7],[S,1e-4]],{bend:.35}),h(f,S*.7,v*1.5,y*1.5,[[.006,x*.35],[S*.6,1e-4]],{bend:.25}),u(f,.5,900,90,.5,[[.006,x*.5],[.45,1e-4]],{type:"lowpass",bend:.4})},g=(f,x)=>{u(f,.34,6400,3e3,.7,[[.004,x],[.09,x*.4],[.32,1e-4]]);for(let v=0;v<46;v++){let y=f+Math.pow(Math.random(),2.1)*.95,S=2300+Math.random()*6200,E=.05+Math.random()*.22;h(y,E,S,S*.995,[[.002,x*(.02+.07*Math.random())*(1-(y-f)*.7)],[E,1e-4]],{pan:Math.random()*1.6-.8})}},_=(f,x,v)=>{let y=x-f;u(f,y,260,5200,1.4,[[y*.55,v*.22],[y*.96,v*.95],[y,1e-4]]);for(let[S,E]of[[110,1],[164.8,.7],[220,.5]])h(f,y,S,S*4,[[y*.5,v*.035*E],[y*.96,v*.15*E],[y,1e-4]],{type:"triangle",bend:1});h(f,y,38,74,[[y*.9,v*.5],[y,1e-4]],{bend:1})},m=f=>{p(f,1.15,118,30,2.3),u(f,1.4,7e3,420,.5,[[.006,.75],[.2,.3],[1.3,1e-4]],{bend:.7});for(let[x,v,y]of[[220,.1,0],[329.6,.085,.02],[440,.07,.04],[554.4,.055,.07],[659.3,.05,.1],[987.8,.03,.14]])for(let S of[-1,1])h(f+y,2.6,x*(1+S*.0022),x*(1+S*.0022),[[.05,v],[.7,v*.55],[2.5,1e-4]],{pan:S*.5,type:x<400?"triangle":"sine"});for(let x=0;x<34;x++){let v=f+.06+Math.pow(Math.random(),1.4)*.95,y=[1318.5,1760,2217.5,2637,3520,4435][Math.random()*6|0];h(v,.3,y,y,[[.004,.022*(1.1-(v-f)*.8)],[.28,1e-4]],{pan:Math.random()*1.8-.9})}};if(t==="gate")Xe.cuts.forEach((f,x)=>{let v=x===Xe.cuts.length-1;d(i+f+.02,x===0?1:.5+x*.06,x%2?.55:-.55,x===0?1.5:.8),h(i+f+.02,.16,x?150:110,48,[[.004,x?.32:.75],[.15,1e-4]]),v&&h(i+Xe.ink,.12,1200,900,[[.002,.1],[.1,1e-4]],{type:"triangle"})}),p(i+Xe.fall,1.1,96,29,1.2),g(i+Xe.fall,.62),u(i+Xe.fall+.1,Xe.out-Xe.fall-.1,180,1500,.7,[[.5,.16],[1.2,.34],[Xe.out-Xe.fall-.12,.85],[Xe.out-Xe.fall-.1,1e-4]],{bend:1}),Ba.forEach((f,x)=>{if(f<Xe.fall+.1)return;let v=(Ba[x+1]||Xe.out)-f,y=Math.min(.34,Math.max(.07,v*1.5)),S=x%2?1:-1,E=.55+.75*x/Ba.length;u(i+f-y*.55,y*1.3,420+x*34,210+x*12,1.1,[[y*.5,E],[y*1.25,1e-4]],{pan:S*.5,bend:1}),h(i+f-.01,Math.max(.07,y*.7),84+x*2,44,[[.01,E*.55],[Math.max(.06,y*.65),1e-4]])}),_(i+Xe.draw,i+Xe.form+.02,.85),m(i+Xe.burst);else if(t==="storm"){u(i,Re.hush,180,620,.6,[[Re.hush*.7,.55],[Re.hush-.02,.8],[Re.hush,1e-4]],{bend:1}),u(i,Re.hush,6200,7400,.5,[[.2,.1],[Re.hush-.02,.17],[Re.hush,1e-4]]),h(i+.05,Re.hush,46,34,[[.3,.5],[Re.hush,1e-4]]);let f=Re.strike-Re.hush;for(let[v,y]of[[2093,.022],[3136,.018],[4699,.013]])h(i+Re.hush+.1,f-.1,v,v*1.5,[[f*.6,y*.5],[f-.13,y*1.7],[f-.1,1e-4]],{bend:1});h(i+Re.hush,f,58,61,[[f*.5,.05],[f-.02,.22],[f,1e-4]],{type:"sawtooth"});for(let v=0;v<46;v++){let y=Math.pow(Math.random(),.45),S=i+Re.hush+.12+y*(f-.14);u(S,.012,5200+Math.random()*3600,3e3,1.5,[[.001,.04+.26*y*Math.random()],[.011,1e-4]],{pan:Math.random()*1.2-.6})}let x=i+Re.strike;u(x,.1,9e3,3200,.4,[[.0015,1.5],[.03,.8],[.095,1e-4]]),[0,.05,.115,.2,.27].forEach((v,y)=>u(x+v,.16,5200-y*600,500,.5,[[.002,1.05-y*.14],[.03,.4],[.15,1e-4]],{pan:y%2?.5:-.4})),p(x,1.35,122,23,1.9),d(x+.01,.7,0,1.8);for(let v=0;v<9;v++)u(x+.16+v*.13+Math.random()*.05,.5,260-v*14,70,.7,[[.05,.62*Math.exp(-v*.24)*(.6+Math.random()*.7)],[.48,1e-4]],{type:"lowpass",pan:Math.random()*1.4-.7});_(i+Re.ride,i+Re.core+.02,.72),h(i+Re.ride,Re.core-Re.ride,60,240,[[.4,.06],[Re.core-Re.ride-.04,.2],[Re.core-Re.ride,1e-4]],{type:"sawtooth",bend:1}),m(i+Re.core)}else if(t==="moon"){u(i,We.lift+.1,420,150,.7,[[.05,.3],[We.lift+.08,1e-4]],{bend:1}),u(i+We.lift-.06,.42,2600,7200,5,[[.04,.16],[.3,.3],[.41,1e-4]],{bend:1});for(let[y,S]of[[2489,.05],[3729,.036],[6271,.02]])h(i+We.lift+.22,.75,y,y*1.004,[[.02,S],[.72,1e-4]]);u(i+We.lift+.25,.34,900,420,1.2,[[.16,.24],[.33,1e-4]],{pan:.4}),h(i+We.aim,.07,1800,1500,[[.002,.1],[.06,1e-4]],{type:"triangle"});let f=i+We.loose,x=We.hit-We.loose;p(f,1.25,116,27,1.1),d(f+.02,1.1,.1,1.3),u(f+.03,x,500,2600,.7,[[.05,.62],[x*.6,.5],[x-.05,.9],[x-.02,1e-4]],{bend:1}),[[.46,.6],[.62,-.6]].forEach(([y,S])=>{u(f+y-.05,.22,1500,380,1,[[.05,.9],[.21,1e-4]],{pan:S}),h(f+y-.02,.16,96,44,[[.01,.5],[.15,1e-4]])});let v=i+We.hit;for(let[y,S]of[[1864.7,.16],[2793.8,.1],[4186,.07],[6644,.04]])h(v,1.1,y,y*.999,[[.002,S],[1.05,1e-4]]);h(v,.3,70,38,[[.004,.7],[.28,1e-4]]),wr.forEach((y,S)=>{let E=i+y,T=.34+S*.17;u(E,.09,6800-S*500,1800,.9,[[.0015,T],[.03,T*.4],[.085,1e-4]],{pan:S%2?.35:-.35}),h(E,.12,140+S*8,60,[[.003,T*.8],[.11,1e-4]]);for(let L=0;L<6+S*4;L++){let Z=2600+Math.random()*5200;h(E+Math.random()*.11,.06,Z,Z,[[.001,.05*T*2],[.055,1e-4]],{pan:Math.random()*1.6-.8})}}),g(i+We.burst,1),g(i+We.burst+.22,.4),m(i+We.burst+.01)}else if(t==="water"){u(i,Ze.drop-.1,240,520,.5,[[.35,.42],[.7,.22],[Ze.drop-.12,1e-4]],{type:"lowpass",bend:1});for(let E=0;E<12;E++){let T=i+.15+Math.random()*.6,L=260+Math.random()*420;h(T,.09,L,L*1.7,[[.01,.05],[.085,1e-4]],{pan:Math.random()*1.2-.6})}let f=i+Ze.drop;h(f,.1,720,1680,[[.003,.55],[.09,1e-4]],{bend:.8}),h(f+.012,.5,1244.5,1240,[[.004,.12],[.48,1e-4]]),h(f+.16,.07,980,1900,[[.003,.2],[.065,1e-4]],{bend:.8,pan:.2});for(let[E,T]of[[622.3,.07],[932.3,.05],[1864.7,.025]])h(f+.02,1.6,E,E,[[.03,T],[1.5,1e-4]]);let x=i+Ze.turn+.3;u(i+Ze.turn,.32,200,900,.8,[[.24,.34],[.31,1e-4]],{bend:1}),u(x,1.1,1700,120,.6,[[.02,.95],[.22,.42],[1.05,1e-4]],{type:"lowpass",bend:.3}),h(x,1.3,78,34,[[.02,.85],[1.25,1e-4]]);let v=Ze.arrive-Ze.turn-.3;h(x,v,55,55,[[.5,.2],[v*.7,.26],[v,1e-4]]),u(x,v,170,240,.8,[[.4,.34],[v*.6,.22],[v,1e-4]],{type:"lowpass"});for(let E=0;E<34;E++){let T=x+.05+Math.pow(Math.random(),1.5)*1.8,L=240+Math.random()*620,Z=.04+Math.random()*.05;h(T,Z,L,L*1.8,[[.006,.1*(1-(T-x)*.4)],[Z,1e-4]],{pan:Math.random()*1.4-.7})}let y=i+Ze.gather+.1,S=Ze.arrive-Ze.gather+1;for(let[E,T,L]of[[110,.13,0],[164.8,.11,.15],[220,.1,.35],[277.2,.07,.6],[329.6,.07,.85],[493.9,.045,1.1],[659.3,.035,1.35]])for(let Z of[-1,1])h(y+L,S-L,E*(1+Z*.0025),E*(1+Z*.0025),[[.7,T*.5],[(S-L)*.62,T],[S-L,1e-4]],{pan:Z*.55,type:E<300?"triangle":"sine"});for(let E=0;E<40;E++){let T=Math.pow(Math.random(),.6),L=y+.1+T*1.7,Z=[1318.5,1760,2217.5,2637,3520][Math.random()*5|0];h(L,.34,Z,Z,[[.01,.008+.018*T],[.32,1e-4]],{pan:Math.random()*1.8-.9})}h(i+Ze.gather+1.62,1.4,88,55,[[.05,.42],[1.3,1e-4]])}else if(t==="eye"){u(i,Ce.cut,320,4200,.8,[[Ce.cut*.5,.22],[Ce.cut-.02,1.15],[Ce.cut,1e-4]],{bend:1}),h(i,Ce.cut,44,130,[[Ce.cut-.03,.7],[Ce.cut,1e-4]],{bend:1}),u(i+Ce.cut+.08,Ce.dive-Ce.cut,340,480,1.4,[[.5,.055],[1.2,.045],[Ce.dive-Ce.cut,1e-4]]),h(i+Ce.open,.04,420,300,[[.003,.05],[.036,1e-4]]),h(i+Ce.open+.083,.05,380,250,[[.003,.08],[.045,1e-4]]);let f=i+Ce.open+.166;h(f,1.1,74,33,[[.006,.95],[1.05,1e-4]]),d(f,.75,0,1.6),u(f,.5,900,260,.6,[[.01,.5],[.48,1e-4]],{type:"lowpass"});for(let[v,y]of[[1760,.045],[2637,.035],[3951,.02]])h(i+Ce.glint,.8,v,v*1.002,[[.1,y],[.78,1e-4]],{pan:.2});let x=i+Ce.snap;u(x-.1,.1,700,6200,1.2,[[.09,.55],[.1,1e-4]],{bend:1}),u(x,.14,7600,1500,.7,[[.002,1],[.13,1e-4]]),h(x,.5,150,40,[[.004,.95],[.48,1e-4]]);for(let[v,y]of[[3322,.06],[4978,.045]])h(x,.9,v,v*1.01,[[.004,y],[.85,1e-4]]);_(i+Ce.dive,i+Ce.inside+.32,.95),m(i+Ce.inside+.3)}else{u(i,ge.still+.06,260,1900,.8,[[ge.still-.04,.42],[ge.still+.05,1e-4]],{bend:1}),h(i+ge.still,.5,64,36,[[.006,.6],[.45,1e-4]]),u(i+ge.still,1.24,130,520,.8,[[.7,.34],[ge.blade-ge.still-.06,.6],[ge.blade-ge.still-.02,1e-4]],{bend:1}),h(i+ge.still,ge.blade-ge.still,33,58,[[.9,.42],[ge.blade-ge.still-.02,1e-4]],{bend:1}),u(i+ge.close+.03,.26,2200,6400,6,[[.03,.16],[.22,.22],[.26,1e-4]],{bend:1});for(let[f,x]of[[2140,.05],[3420,.035],[5230,.02]])h(i+ge.close+.05,.5,f,f*1.01,[[.02,x],[.36,1e-4]]);d(i+ge.blade+.02,1.25,.2,1.9),h(i+ge.blade,.3,130,44,[[.004,.7],[.28,1e-4]]),p(i+ge.wide,1.2,104,25,1.7),u(i+ge.wide,.72,2600,240,.5,[[.01,.8],[.25,.42],[.7,1e-4]],{bend:.8}),u(i+ge.wide+.1,1.1,480,1500,.6,[[.3,.3],[.8,.16],[1.05,1e-4]]);for(let f=0;f<40;f++){let x=i+ge.wide+.1+Math.random()*1.1;u(x,.03,2600+Math.random()*3e3,1600,2,[[.002,.05+.14*Math.random()],[.028,1e-4]],{pan:Math.random()*1.6-.8})}_(i+ge.rise,i+ge.form+.02,.85),m(i+ge.burst)}}function Ad(n){try{Ui=Ui||new(window.AudioContext||window.webkitAudioContext),Ui.resume()}catch{return}Kc();let e=Ui.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=5,e.attack.value=.003,e.release.value=.18,Cs=Ui.createGain(),Cs.gain.value=Uy,e.connect(Cs),Cs.connect(Ui.destination),$c(Ui,e,n,Ui.currentTime+.02)}function Kc(n){if(Cs){let e=Cs;Cs=null,e.gain.setTargetAtTime(0,Ui.currentTime,n?.06:.01),setTimeout(()=>e.disconnect(),500)}}var Fy=`
.leaving .ui,.leaving #song,.leaving #star,.expanding #tone{opacity:0!important;transition:opacity .16s!important}
#gate{position:fixed;inset:0;width:100%;height:100%;z-index:50;display:none;background:#05080d}#gate.on{display:block}`,jc=["gate","expand","storm","moon","water","eye"],Rd="ronin.ways";function Cd({send:n,snap:e,still:t,expand:i,warm:s}){let r=document.createElement("style");r.textContent=Fy,document.head.append(r);let a=_d(i),o="/",l=o,c=!1,u=!1,h="",d="",p="",g=[];try{g=JSON.parse(localStorage.getItem(Rd)||"[]").filter(S=>jc.includes(S))}catch{}let _=()=>{try{localStorage.setItem(Rd,JSON.stringify(g))}catch{}};function m(){if(!g.length){g=[...jc];for(let S=g.length-1;S>0;S--){let E=Math.random()*(S+1)|0;[g[S],g[E]]=[g[E],g[S]]}g[0]===p&&g.push(g.shift())}return g[0]}let f=()=>{u||(u=!0,n({type:"asfaOpen",path:l}))};function x(S){t||c||(h=jc.includes(S)?S:h||m(),d!==h&&(d||a.prepare(),d=h,h!=="gate"&&(i.pick(h),s())))}function v(S=o,E){if(c)return;l=S,l===o?x(E):d||x(),c=!0,u=!1;let T=t||l!==o?"gate":h,L=T==="gate"&&!t?e():null;document.body.classList.add("leaving"),document.body.classList.toggle("expanding",T!=="gate"),n({type:"asfaLoad",path:l===o&&!t?"/?in=expand":l}),l===o&&(p=T,g[0]===T?g.shift():g=g.filter(Z=>Z!==T),_(),h=""),t?f():(Ad(T),T==="gate"?a.play(L,f,l===o):i.pick(T).play(f))}addEventListener("pointerdown",()=>{c&&!u&&(Kc(!0),f())},!0);function y(){c=!1,a.clear(),i.clear(),document.body.classList.remove("leaving","expanding"),setTimeout(()=>x(),1200)}return{enter:v,back:y,sound:$c,warm:x,gate:a,film:i,T:Xe,get way(){return p},get next(){return h}}}var zy=`
#morn{margin-top:1.15em;max-width:min(30vw,440px);text-shadow:0 1px 10px rgba(5,10,14,.95),0 0 3px rgba(5,10,14,.6)}#morn[hidden]{display:none}
#morn h2{font:400 clamp(19px,1.45vw,25px)/1.2 Yuji,serif;margin:0 0 .3em}#morn ul{list-style:none;margin:0;padding:0}
#morn button{all:unset;box-sizing:border-box;cursor:pointer;display:block;width:100%;padding:.28em 0 .28em .85em;position:relative;font-size:clamp(14.5px,1.08vw,18.5px);line-height:1.35}
#morn button::before{content:'';position:absolute;left:0;top:.45em;bottom:.45em;width:3px;background:#f3eee2;opacity:.55;clip-path:polygon(30% 0,100% 6%,70% 100%,0 92%)}#morn .hot::before{background:#e5383b;opacity:1}
#morn span{display:block;opacity:.82;font-size:.92em}#morn button:hover::before,#morn button:focus-visible::before{background:#e5383b;opacity:1}#morn button:hover b{color:#fff}#morn b{font-weight:500}
#morn button:focus-visible{outline:2px solid #f3eee2;outline-offset:2px}
#morn.in li{animation:morn .7s cubic-bezier(.2,.7,.2,1) both;animation-delay:calc(var(--n)*.13s + .3s)}@keyframes morn{from{opacity:0;transform:translateX(-18px)}}
@media (max-aspect-ratio:1/1){#home header{position:relative}#morn{position:absolute;top:36vh;margin:0;width:62vw;max-width:none}.mornon #menu{margin-top:19vh}}
@media (min-aspect-ratio:2/1){#home header{position:relative}#morn{position:absolute;left:18.4vw;top:.25em;margin:0;width:16.4vw;max-width:none}#morn h2{font-size:clamp(22px,1.25vw,34px)}}
@media (min-aspect-ratio:1/1) and (max-aspect-ratio:2/1){.mornon #today3 span{-webkit-line-clamp:1}#morn{margin-top:.5em}#morn h2{position:absolute;clip-path:inset(50%)}#morn button{padding:.08em 0 .08em .85em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#morn button::before{top:.25em;bottom:.25em}#morn span{display:inline;margin-left:.5em}}`,Pd=[5,12];function Ld({open:n}){let e=document.createElement("style");e.textContent=zy,document.head.append(e);let t=document.getElementById("morn"),i=t.querySelector("ul"),s=null,r="",a=!1;function o(){let l=new Date().getHours(),c=new Date,u=`${c.getFullYear()}-${String(c.getMonth()+1).padStart(2,"0")}-${String(c.getDate()).padStart(2,"0")}`,h=!!s?.lines?.length&&(a||s.date===u&&l>=Pd[0]&&l<Pd[1]),d=!t.hidden;if(t.hidden=!h,document.body.classList.toggle("mornon",h),!h)return;let p=JSON.stringify(s.lines);p!==r&&(r=p,i.innerHTML="",s.lines.slice(0,3).forEach((g,_)=>{let m=document.createElement("li"),f=document.createElement("button"),x=document.createElement("b");if(m.style.setProperty("--n",_),x.textContent=g.t,f.append(x),g.d){let v=document.createElement("span");v.textContent=g.d,f.append(v)}g.hot&&(f.className="hot"),f.onclick=()=>n(/^\/(?!\/)/.test(g.page||"")?g.page:"/"),m.append(f),i.append(m)})),d||(t.classList.remove("in"),t.offsetWidth,t.classList.add("in"))}return setInterval(o,3e4),{receive(l){s=l,o()},preview(){a=!0,o()},get on(){return!t.hidden}}}function Id(n){let e=Md(n),{birth:t,mind:i}=e,s=wd(),r={...n,birth:t,mind:i,bolts:s,expand:e},a={expand:e,storm:io(bd(r)),moon:io(Ed(r)),water:io(Sd(r)),eye:io(Td(r))},o=e;return{films:a,mind:i,names:Object.keys(a),pick(l){return o=a[l]||e,this},get film(){return o},get name(){return Object.keys(a).find(l=>a[l]===o)},get X(){return o.X},camera(){o.camera()},tick(l){o.tick(l)},render(l,c){o.render(l,c)},top(l,c){o.top(l,c)},impact:()=>o.impact(),play(l){o.play(l)},seek(l){o.seek(l)},clear(){o.clear()},prepare(l,c){o.prepare(l,c)},pace:()=>o.pace(),free(){o.free()},get t(){return o.t},get active(){return o.active},get solo(){return!!o.solo},get rest(){return o.rest}}}var Je=n=>document.querySelector(n),_t=(n,e,t)=>Math.min(t,Math.max(e,n)),Ny=n=>1-Math.pow(1-n,4),pi=n=>{try{window.webkit.messageHandlers.ronin.postMessage(n)}catch{window.__sent=(window.__sent||[]).concat(n)}};window.addEventListener("error",n=>pi({type:"log",msg:"error: "+n.message}));window.addEventListener("unhandledrejection",n=>pi({type:"log",msg:"reject: "+n.reason}));var os=matchMedia("(prefers-reduced-motion: reduce)").matches,Dt=new ys({canvas:Je("#scene"),antialias:!1,powerPreference:"high-performance"});Dt.toneMapping=si;Dt.outputColorSpace=Xn;var ki=new Mn,dt=new Vt(45,1.6,.05,700);ve.uNoise.value=Nf();var Jd=new yt,fo=Ua(),yn=Gf(),ou=Vf(),lo=id(),ei=sd(),Ga=nd();Jd.add(fo,yn,ou);var rt=qf(ki,dt,{p:new I(1.12,pn(1.12,3.35)+1.5,3.35),q:new pt().setFromEuler(new ri(.06,-.5,.2,"ZYX"))},{ron:yn,tor:fo}),mu=rt.me,rs=jf(ki,dt,pi),Qd,Wa=Zf();ki.add(Wa,Jf(),Wc(52e3,30,5.1,-16,1.25,.42,.98,.0085,4,11),Wc(3e4,120,-13,-56,1.35,.7,1.5,.035,2,23),Qf(900,36,3.4,-22,1.15,31),Qd=ed(300,32,47),rd(),td(150),od(),ad(),lo,ei,Ga,Jd);var Jn=new Nt(4,4,{type:Tn,samples:4}),au=new Nt(4,4,{type:Tn,depthBuffer:!1}),go=()=>new Nt(4,4,{type:Tn,depthBuffer:!1}),Fi=go(),lu=go(),co=go(),cu=go(),uu=go(),Oy="varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",Ja=(n,e)=>new Cn(new nt({uniforms:e,vertexShader:Oy,fragmentShader:n,depthTest:!1,depthWrite:!1})),so=Ja(`uniform sampler2D t; uniform vec2 px,uL; uniform float uAs; varying vec2 v; void main(){ vec3 c=vec3(0.); float sky=0.; for(int i=0;i<4;i++){ vec2 o=vec2(i<2?-1.:1.,mod(float(i),2.)<.5?-1.:1.)*px; vec4 s=texture2D(t,v+o); float l=dot(s.rgb,vec3(.3,.6,.1)); c+=s.rgb*smoothstep(.62,1.5,l); sky+=step(.995,s.a)*min(l,2.5); }
  vec2 d=(v-uL)*vec2(uAs,1.); gl_FragColor=vec4(c*.25,sky*.25*exp(-dot(d,d)*11.)); }`,{t:{value:null},px:{value:new ye},uL:{value:new ye},uAs:{value:1.6}}),ro=Ja("uniform sampler2D t; uniform vec2 d; varying vec2 v; void main(){ vec4 c=texture2D(t,v)*.20; c+=(texture2D(t,v+d*1.4)+texture2D(t,v-d*1.4))*.165; c+=(texture2D(t,v+d*3.3)+texture2D(t,v-d*3.3))*.125; c+=(texture2D(t,v+d*5.2)+texture2D(t,v-d*5.2))*.075; c+=(texture2D(t,v+d*7.1)+texture2D(t,v-d*7.1))*.035; gl_FragColor=c; }",{t:{value:null},d:{value:new ye}}),Jc=Ja(`uniform sampler2D t; uniform vec2 uL; varying vec2 v; float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);} void main(){ vec2 d=(uL-v)/26.; vec2 p=v+d*h(v*700.); float a=0.,w=1.; for(int i=0;i<26;i++){ a+=texture2D(t,p).a*w; w*=.955; p+=d; } gl_FragColor=vec4(a/14.); }`,{t:{value:null},uL:{value:new ye}}),qa={on:!0};var ky=`uniform sampler2D tDiffuse,tB1,tB2,tSh; uniform vec3 uSh; uniform vec2 uDof; uniform float uT,uFade,uExp,uWet,uHz,uAs; uniform vec3 uTint; uniform vec2 uRon; uniform float uImp; uniform vec4 uCutL,uCutS,uCutC; uniform vec2 uRes; uniform sampler2D tVid,tK,tPl; uniform float uVid,uVa; varying vec2 v;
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
  c+=(h(v*900.+fract(uT))-.5)*.022; gl_FragColor=vec4(c*uFade,1.); }`,Ni=Ja(ky,{tDiffuse:{value:null},tB1:{value:null},tB2:{value:null},tSh:{value:null},uSh:{value:new I},uDof:{value:new ye},uT:{value:0},uFade:{value:1},uExp:{value:1.55},uWet:{value:0},uHz:{value:0},uTint:{value:new I(1,1,1)},uAs:{value:1.6},uRon:{value:new ye(-9,-9)},uImp:{value:0},uCutL:{value:new Qe},uCutS:{value:new Qe},uCutC:{value:new Qe},tVid:{value:null},tK:{value:null},tPl:{value:null},uVid:{value:0},uVa:{value:1.54},uRes:{value:new ye(1,1)}}),Tr=1.3,Qt=0,$t=0;function uo(){if(Qt=innerWidth,$t=innerHeight,!Qt||!$t)return;let n=Math.min(devicePixelRatio||1,Tr);Dt.setPixelRatio(n),Dt.setSize(Qt,$t,!1);let e=Math.round(Qt*n),t=Math.round($t*n);Jn.setSize(e,t),au.setSize(e,t);for(let i of[Fi,lu,uu])i.setSize(e>>2,t>>2);for(let i of[co,cu])i.setSize(e>>3,t>>3);dt.aspect=Qt/$t,dt.fov=ep=Qt/$t<1.5?49:45,dt.updateProjectionMatrix()}addEventListener("resize",()=>{uo(),el()});var gn=Id({scene:ki,cam:dt,renderer:Dt,ron:yn,kat:mu,lil:Qd,tor:fo,stars:rs.group}),Qa=!1,ep=45,di={apps:[],menu:[],games:[],insets:{}},kt=[],Oi=null,_n="home",xn=0;var On=0,vu=0,gu=0,Ha=0,Va=0,Ps=1,fi=20,Ar=!1,tp=30,hu=0,po=-1,Dd=new I(0,1.42,6),np=n=>di.apps.find(e=>e.id===n),xu={rain:0,snow:0,cloud:0,temp:12,thunder:!1},fu={lat:51.51,lon:-.13},Qn=null;function ip(n,e,t){let i=Math.PI/180,s=n/864e5+24405875e-1-2451545,r=(280.46+.9856474*s)%360,a=(357.528+.9856003*s)%360*i,o=(r+1.915*Math.sin(a)+.02*Math.sin(2*a))*i,l=(23.439-4e-7*s)*i,c=Math.asin(Math.sin(l)*Math.sin(o)),u=Math.atan2(Math.cos(l)*Math.sin(o),Math.cos(o))/i,h=((280.46061837+360.98564736629*s+t-u)%360+540)%360-180;return{h:Math.asin(Math.sin(e*i)*Math.sin(c)+Math.cos(e*i)*Math.cos(c)*Math.cos(h*i))/i,rising:h<0}}var Bn=n=>new He(n),Ud={night:{moon:16771528,glow:9413542,mist:4939880,zen:726300,ink:857369,amb:[1,1,1],exp:1.55,clk:8327705},dusk:{moon:16759180,glow:11108492,mist:5068404,zen:1186360,ink:1053471,amb:[1.05,.98,1.12],exp:1.5,clk:3803670},sunset:{moon:16725776,glow:15764050,mist:8410730,zen:2763864,ink:1839642,amb:[1.5,1,.84],exp:1.22,clk:3998984},dawn:{moon:16741444,glow:15902864,mist:8159894,zen:2837108,ink:1579039,amb:[1.4,1.12,1.02],exp:1.22,clk:4852240},gold:{moon:16760937,glow:15646860,mist:9407628,zen:3498122,ink:2104346,amb:[1.9,1.55,1.12],exp:1.15,clk:7147528},day:{moon:16770992,glow:11848914,mist:7773356,zen:1923718,ink:1845803,amb:[2.1,2.05,1.75],exp:1.02,clk:9049618}},mt={moon:Bn(16771528),glow:Bn(9413542),mist:Bn(4939880),zen:Bn(726300),ink:Bn(857369),amb:new He(1,1,1),clk:Bn(8327705),exp:1.55,sun:0,day:0,warm:0,y:.262,tint:new I(1,1,1),frost:0,heat:0,wet:0},Fd=[[0,.4,9313554,12076570,0,13220004,14207928,[1,1,1]],[0,.3,9313554,12076570,0,14857917,15847378,[1,1,.98]],[1,.55,15909836,16770278,.55,15243947,16503768,[.94,1.08,.9]],[1,1,15774656,16769252,1,15110052,16569562,[.8,1.16,.72]],[0,.22,5208620,8824900,1,3099174,6257728,[.72,1.22,.6]],[0,.2,5208620,8824900,1,2506783,5139510,[.7,1.2,.58]],[0,.2,5208620,8824900,1,2374686,4875827,[.78,1.16,.6]],[0,.24,5929516,10135620,1,2901024,6254132,[.92,1.1,.66]],[0,.55,10703386,13208106,1,6244896,9071148,[1.08,1.02,.74]],[0,1,9378320,13652506,1,6167056,10239768,[1.16,.98,.74]],[0,1,9376272,12859924,.8,5772302,9384472,[1.1,.97,.82]],[0,.55,9313554,12076570,0,9180944,12076570,[1,1,1]]];function sp(n){let e=n/864e5+24405875e-1-2451545,t=Math.PI/180,i=(357.528+.9856003*e)*t,s=280.46+.9856474*e+1.915*Math.sin(i)+.02*Math.sin(2*i),r=(134.963+13.064993*e)*t,a=(297.85+12.190749*e)*t,l=((218.316+13.176396*e+6.289*Math.sin(r)+1.274*Math.sin(2*a-r)+.658*Math.sin(2*a)-.186*Math.sin(i)+.214*Math.sin(2*r)-s)%360+360)%360;return{angle:l,lit:(1-Math.cos(l*t))/2}}var rp=!1,Xa=6,ui=-1,ho=1,Ds=null;function By(){let n=new Date,e=Qn?.month!=null?Qn.month+.5:n.getMonth()+(n.getDate()-1)/31,t=Math.floor(e+12-.5)%12,i=(t+1)%12,s=(e+12-.5)%1,r=Fd[t],a=Fd[i],o=h=>r[h]+(a[h]-r[h])*s,l=(h,d)=>h.copy(Bn(r[d])).lerp(Bn(a[d]),s),c=s<.5?r[0]:a[0],u=s<.5?r:a;return _r.uPet.value=c,_r.uMuch.value=o(1),_r.cA.value.copy(Bn(u[2])),_r.cB.value.copy(Bn(u[3])),to.uLeaf.value=o(4),l(to.cL1.value,5),l(to.cL2.value,6),ve.uGreen.value.set(...[0,1,2].map(h=>r[7][h]+(a[7][h]-r[7][h])*s)),e}function Hy(n){let e=hi?.wx||xu,t=1-mt.day,i=1-_t(e.rain*3+e.snow*3,0,1),s=By(),r=_t((e.temp-11)/5,0,1)*_t((s-4.4)/.8,0,1)*_t((8.4-s)/.8,0,1);lo.material.uniforms.uAmt.value+=(r*i*(1-mt.sun)-lo.material.uniforms.uAmt.value)*(1-Math.exp(-n*.6)),lo.visible=lo.material.uniforms.uAmt.value>.01;let a=ei.material.uniforms;if(ui<0)Xa-=n,Xa<0&&(mt.sun>.5&&i>.7&&!rt.active&&(ui=0,ho=Math.random()<.7?1:-1,a.uDir.value=ho,ei.userData={y:8.5+Math.random()*5,z:-34-Math.random()*16,v:4.6+Math.random()*1.4}),Xa=(hi?.low?16:45)+Math.random()*(hi?.low?20:60));else{ui+=n;let u=ei.userData,h=-44+ui*u.v;a.uAt.value.set(On+h*ho,u.y+h*.035+Math.sin(ui*.5)*.35,u.z),a.uSz.value=1.05,ei.visible=!0,h>46&&(ui=-1,ei.visible=!1)}let o=new I(yn.position.x,yn.position.y+2.1,yn.position.z);dt.updateMatrixWorld(),o.project(dt),Ds=[(o.x+1)/2*Qt,(1-o.y)/2*$t],Ni.material.uniforms.uRon.value.set((o.x+1)/2,(o.y+1)/2+.012);let l=(vu+1)/2*Qt-Ds[0],c=(gu+1)/2*$t-Ds[1];yn.userData.update(n,{away:!rt.active&&(Qn?.away??rp),wet:e.rain>.05||e.snow>.05,near:rt.active||du>0&&fi-du<4&&!document.body.classList.contains("open"),lx:rt.active?0:_t(l/Qt*1.5,-.75,.75),ly:rt.active?0:_t(c/$t*.5,-.22,.16),lamp:_t(1-mt.day*1.6,0,1)*(1-mt.warm*.35)})}var du=-99,zd=!1,wn={x:0,z:0,s:0,ok:!1},oo=new I;function Vy(n,e){if(_n!=="home"||document.body.classList.contains("open"))return;if(oo.set(n/Qt*2-1,1-e/$t*2,.5).unproject(dt).sub(dt.position).normalize(),oo.y>-.03){wn.ok=!1;return}let t=.3,i=0,s=0;for(let r=0;r<3;r++){let a=(t-dt.position.y)/oo.y;i=dt.position.x+oo.x*a,s=dt.position.z+oo.z*a,t=pn(i,s)+.35}if(dt.position.z-s>22){wn.ok=!1;return}wn.ok&&(wn.s=Math.min(1,wn.s+Math.hypot(i-wn.x,s-wn.z)*.55)),wn.x=i,wn.z=s,wn.ok=!0}var op=(n,e)=>Ds&&_n==="home"&&!document.body.classList.contains("open")&&Math.abs(n-Ds[0])<$t*.045&&Math.abs(e-Ds[1])<$t*.07,hi=null,Nd=!0;function mo(){let n=Qn?.sun!=null?{h:Qn.sun,rising:!!Qn.rising}:ip(Date.now(),fu.lat,fu.lon),e=n.rising?"dawn":"sunset",t=[[-11,"night"],[-5,"dusk"],[-.5,e],[3,e],[7,"gold"],[11,"day"]],i=0;for(;i<t.length-1&&n.h>t[i+1][0];)i++;let s=Ud[t[i][1]],r=Ud[(t[i+1]||t[i])[1]],a=i<t.length-1?_t((n.h-t[i][0])/(t[i+1][0]-t[i][0]),0,1):0,o={sun:n.h>-4?1:0,exp:s.exp+(r.exp-s.exp)*a,day:_t((n.h-2)/8,0,1),warm:_t((n.h+7)/5,0,1)*_t((11-n.h)/6,0,1),low:n.h>-3&&n.h<7},l=Qn?.phase!=null?{angle:Qn.phase,lit:(1-Math.cos(Qn.phase*Math.PI/180))/2}:sp(Date.now());ve.uPhase.value.set(-Math.cos(l.angle*Math.PI/180),Math.sin(l.angle*Math.PI/180)),ve.uLit.value=.3+.7*l.lit;for(let g of["moon","glow","mist","zen","ink","clk"])o[g]=Bn(s[g]).lerp(Bn(r[g]),a);o.amb=new He(...s.amb).lerp(new He(...r.amb),a);let c=[[-11,.262],[-4.01,-.17],[-4,-.17],[-.8,.035],[4,.125],[10,.25],[30,.285]],u=0;for(;u<c.length-2&&n.h>c[u+1][0];)u++;o.y=c[u][1]+(c[u+1][1]-c[u][1])*_t((n.h-c[u][0])/(c[u+1][0]-c[u][0]),0,1);let h=Qn?.wx||xu,d=window.__fightClear?{...h,rain:0,snow:0,cloud:.3,thunder:!1}:h,p=g=>{let _=g.r*.3+g.g*.55+g.b*.15;return g.lerp(new He(_*.93,_*1,_*1.06),_t(d.cloud,0,1)*(.3+.25*o.day)+.15*d.rain)};for(let g of["glow","mist","zen"])p(o[g]);o.zen.lerp(o.mist,d.cloud*.35*o.day),o.exp*=1-.12*d.rain*(.4+.6*o.day)-.05*d.cloud*o.day,o.amb.multiplyScalar(1-.16*d.cloud*o.day-.12*d.rain*o.day),o.frost=_t((3.5-d.temp)/4,0,1),o.heat=_t((d.temp-23)/8,0,1),o.wet=_t(d.rain*1.15,0,1),o.tint=new I(1+.07*o.heat-.05*o.frost,1+.015*o.heat,1-.1*o.heat+.06*o.frost),o.wx=d,hi=o}var Qc=0,eu=0,Od=!1;function Gy(n){!!window.__fightClear!==Od&&(Od=!!window.__fightClear,mo()),hi||mo();let e=Nd?1:1-Math.exp(-n*.9);Nd=!1;for(let s of["moon","glow","mist","zen","ink","clk","amb"])mt[s].lerp(hi[s],e);for(let s of["exp","sun","day","warm","frost","heat","wet"])mt[s]+=(hi[s]-mt[s])*e;mt.y+=(hi.y-mt.y)*e,mt.tint.lerp(hi.tint,e),ve.cMoon.value.copy(mt.moon),ve.cGlow.value.copy(mt.glow),ve.cMist.value.copy(mt.mist),ve.cZen.value.copy(mt.zen),ve.cInk.value.copy(mt.ink),ve.cClk.value.copy(mt.clk),ve.uAmb.value.copy(mt.amb),ve.uSun.value=mt.sun,ve.uDay.value=mt.day,ve.uWarm.value=mt.warm,ve.uFrost.value=mt.frost,ve.uHeat.value=mt.heat,ve.uMoon.value.set(.118,mt.y,-1).normalize();let t=hi.wx;ve.uRain.value+=(t.rain-ve.uRain.value)*e,ve.uSnow.value+=(t.snow-ve.uSnow.value)*e,ve.uCloud.value+=(t.cloud-ve.uCloud.value)*e,t.thunder&&!os?(fi>Qc&&(Qc&&(eu=1),Qc=fi+5+Math.random()*13),eu*=Math.exp(-n*5),ve.uFlash.value=eu*(.55+.45*Math.sin(fi*47))):ve.uFlash.value=0,ve.uFlash.value+=rt.flash;let i=Ni.material.uniforms;i.uExp.value=mt.exp*(1-.24*rt.dim),i.uWet.value=mt.wet,i.uHz.value=mt.heat,i.uTint.value.copy(mt.tint),i.uAs.value=dt.aspect}setInterval(mo,2e4);var Wy=n=>{if(!kt.length)return za;let e=_t(Math.floor(n),0,kt.length-1),t=Math.min(e+1,kt.length-1);return kt[e].x+(kt[t].x-kt[e].x)*(n-e)};function vo(n){let e=rt.tick(n);rs.tick(n,fi,rt.active),n*=e,rt.world(n),Ga.visible=rt.age>=0,Ga.material.uniforms.uAge.value=rt.age,Ga.material.uniforms.uFrom.value.copy(rt.from),rt.hits===1&&!zd&&ui<0&&mt.sun>.5&&ve.uRain.value<.1&&(ho=1,ei.material.uniforms.uDir.value=1,ei.userData={y:9.5,z:-40,v:10},ui=1.1),zd=rt.hits>0,Ni.material.uniforms.uImp.value=rt.impact>2?3+mt.day:rt.impact;{let u=Ni.material.uniforms;u.uCutL.value.copy(rt.L),u.uCutS.value.copy(rt.S),u.uCutC.value.copy(rt.C),u.uRes.value.set(innerWidth,innerHeight)}gn.tick(n),gn.active&&(Ni.material.uniforms.uImp.value=gn.impact()),fi+=n,ve.uTime.value=fi,Ni.material.uniforms.uT.value=fi,Gy(n),wn.s*=Math.exp(-n*1.5);let t=ve.uPtr.value,i=1-Math.exp(-n*14);t.x+=(wn.x-t.x)*i,t.y+=(wn.z-t.y)*i,t.z=os?0:wn.s;let s=1-Math.exp(-n*3.2);{let u=rt.filmOn,h=u?Math.max(s,1-Math.exp(-n*4)):s;Ha+=((u?0:vu)-Ha)*h,Va+=((u?0:gu)-Va)*h}let r=_n==="games"?Wy(xn)-1.25:0;On+=(r-On)*(1-Math.exp(-n*(_n==="games"&&On>za-4?5.5:2.6))),Math.abs(r-On)<5e-4&&(On=r),Ps<1&&(Ps=Math.min(1,Ps+n/3.4));let a=Ny(Ps),o=_t(On/8,0,1),l=Dd.z-o*.35;dt.position.set(On+Ha*.16+(1-a)*.95,Dd.y+Va*-.07+(1-a)*.35+Math.sin(fi*.35)*.012,l-(1-a)*1.75),rt.active&&dt.position.add(rt.camOff),dt.rotation.set(bf.degToRad(5.6+(1-a)*7)-Va*.012+o*.03,-Ha*.022,(1-a)*.05,"YXZ");{let u=rt.zoom;if(ve.uZoom.value=window.__noclock?1:u,u>0){let d=rt.look.clone().sub(dt.position);dt.rotation.x+=(Math.atan2(d.y,Math.hypot(d.x,d.z))-dt.rotation.x)*u,dt.rotation.y+=(Math.atan2(-d.x,-d.z)-dt.rotation.y)*u}let h=ep*(1-(window.__zk||.6)*u);Math.abs(dt.fov-h)>1e-4&&(dt.fov=h,dt.updateProjectionMatrix())}gn.camera(),ve.uCam.value.copy(dt.position),ve.uHillX.value=5+On*.86,ve.uLow.value=o;let c=ve.uHillX.value;fo.position.set(c-2.6,pn(c-2.6,-41)-.15,-41),fo.rotation.y=.34,yn.position.set(c+2.7,pn(c+2.7,-37.5)+.25,-37.5),yn.scale.setScalar(1.35),ou.position.set(c-11.2,pn(c-11.2,-42)-.2,-42),ou.scale.setScalar(1.16),Hy(n),mu.visible=On<6&&rt.shown&&!window.__noclock,yn.visible=!window.__noronin,qy(Ya?rt.hideRonin?0:rt.ronA:1),Oi&&(Oi.visible=On>2.5,Oi.children.forEach((u,h)=>{let d=u.userData.u.uHot;d.value+=((_n==="games"&&(h===po||po<0&&h===Math.round(xn))?1:0)-d.value)*(1-Math.exp(-n*8))}))}var kd=1,tu=[];function qy(n){if(n!==kd){tu.length||yn.traverse(e=>{if(e.isMesh&&!e.userData.lamp){let t=e.material;tu.push([e,t,e.renderOrder,{blending:t.blending,blendSrc:t.blendSrc,blendDst:t.blendDst,blendSrcAlpha:t.blendSrcAlpha,blendDstAlpha:t.blendDstAlpha}])}});for(let[e,t,i,s]of tu)if(e.layers.set(n>0?0:31),n>=1)Object.assign(t,s),e.renderOrder=i;else{let r=s.blendDst===Rt;Object.assign(t,{blending:tn,blendSrc:Cc,blendDst:r?Rt:Pc,blendSrcAlpha:bs,blendDstAlpha:Rt,blendAlpha:n}),e.renderOrder=Math.max(i,1)}kd=n}}var nu=new I,br=null,Er=null,Sr=null,Ya=!1,Bd=new He;function Rr(){let n=Ni.material.uniforms;Dt.setRenderTarget(Jn),gn.solo||Dt.render(ki,dt);let e=gn.active?au:Jn;if(gn.active&&gn.render(Jn,au),qa.on){nu.copy(ve.uMoon.value).multiplyScalar(300).add(dt.position).project(dt);let i=nu.x*.5+.5,s=nu.y*.5+.5,r=(c,u)=>{Dt.setRenderTarget(u),c.render(Dt)};so.material.uniforms.t.value=e.texture,so.material.uniforms.px.value.set(1/Jn.width,1/Jn.height),so.material.uniforms.uL.value.set(i,s),so.material.uniforms.uAs.value=dt.aspect,r(so,Fi);let a=ro.material.uniforms;a.t.value=Fi.texture,a.d.value.set(1/Fi.width,0),r(ro,lu),a.t.value=lu.texture,a.d.value.set(0,1/Fi.height),r(ro,Fi),a.t.value=Fi.texture,a.d.value.set(1/co.width,0),r(ro,co),a.t.value=co.texture,a.d.value.set(0,1/co.height),r(ro,cu),Jc.material.uniforms.t.value=Fi.texture,Jc.material.uniforms.uL.value.set(i,s),r(Jc,uu);let o=(mt.sun>.5?.2+.4*mt.warm:.13*ve.uLit.value)*(1-.85*ve.uCloud.value),l=ve.cMoon.value;n.uSh.value.set(l.r*o,l.g*o,l.b*o),n.uDof.value.set(.0085/dt.aspect,.0085),n.tB1.value=Fi.texture,n.tB2.value=cu.texture,n.tSh.value=uu.texture}else n.uSh.value.set(0,0,0),n.uDof.value.set(0,0),n.tB1.value=n.tB2.value=n.tSh.value=ap;rt.filmOn&&!br&&(br=new pa(rt.vid),br.colorSpace=Gt),Ya=!!(br&&br.version>2&&rt.filmOn),rt.texReady=Ya;let t=Ya?rt.filmA:0;if(n.uVid.value=t,t>0){Er||(Er=new Nt(Math.ceil(Jn.width/2),Math.ceil(Jn.height/2))),Er.width!==Math.ceil(Jn.width/2)&&Er.setSize(Math.ceil(Jn.width/2),Math.ceil(Jn.height/2));let i=rt.vid;i.videoWidth&&(n.uVa.value=i.videoWidth/i.videoHeight),Wa.material.uniforms.uKOnly.value=1,Dt.getClearColor(Bd);let s=Dt.getClearAlpha();Dt.setClearColor(0,1),Dt.setRenderTarget(Er),Dt.clear(),Dt.render(Wa,dt),Dt.setClearColor(Bd,s),Wa.material.uniforms.uKOnly.value=0,n.tVid.value=br,n.tK.value=Er.texture;let r=rt.plate;r&&(!Sr||Sr.image!==r)&&(Sr?.dispose(),Sr=new dn(r),Sr.colorSpace=Gt),n.tPl.value=Sr}n.tDiffuse.value=e.texture,Dt.setRenderTarget(null),Ni.render(Dt),gn.active&&gn.top(Qt,$t)}var ap=new es(new Uint8Array(4),1,1);ap.needsUpdate=!0;var Za=0,$a=0,iu=0,Hd=1.3,kn=[];window.__pace=kn;function lp(n){if(requestAnimationFrame(lp),kn.push(-n),Ar||!Qt||Us.gate.busy||gn.rest)return;let e=gn.active?120:tp;if(n<iu-5)return;iu=Math.max(iu+1e3/e,n);let t=Math.min(.1,(n-hu)/1e3);hu=n;let i=performance.now();vo(t);let s=performance.now();Rr(),kn.push(n,s-i,performance.now()-s),kn.length>4e3&&(kn.length=0),Za++,n-$a>2e3&&(window.__fps=Za/(n-$a)*1e3,Za=0,$a=n)}function yu(n,e,t,i){n.innerHTML="";let s=document.createElement("span");s.className="ink-stroke";let r=document.createElement("span");r.className="lbl",r.textContent=e;let a=r.cloneNode(!0);a.className="lbl over",a.ariaHidden="true",n.append(s,r,a),n._s=t}function _u(n){let e=n.querySelector(".lbl");if(!e)return;let t=parseFloat(getComputedStyle(n).fontSize),i=Math.round(e.offsetWidth+t*1.7),s=Math.round(t*1.95),r=n.querySelector(".ink-stroke");r.style.cssText=`width:${i}px;height:${s}px;left:${-t*.75}px;top:${(n.offsetHeight-s)/2}px`,r.innerHTML=ud(i,s,n._s,n.classList.contains("red")?"#a8171b":"#f3eee2")}function el(){document.querySelectorAll(".ink").forEach(_u)}function zi(n,e,t,i=""){let s=document.createElement("button");return s.className="ink "+i,yu(s,n,e),s.onclick=t,s}function Xy(n,e){if(os)return;let t=Je("#cut");t.style.setProperty("--x",n+"px"),t.style.setProperty("--y",e+"px"),t.classList.remove("go"),t.offsetWidth,t.classList.add("go")}function tl(n,e,t){Xy(e??Qt/2,t??$t/2),setTimeout(()=>pi({type:"launch",id:n}),os?0:170)}var Us=Cd({send:pi,still:os,expand:gn,warm:()=>gn.prepare(vo,Rr),snap:()=>{Rr();let n=document.createElement("canvas"),e=Dt.domElement;return n.width=e.width,n.height=e.height,n.getContext("2d").drawImage(e,0,0),n}}),Yy=()=>{let n=zi("ASFA",45,()=>Us.enter(),"red");return n.addEventListener("pointerenter",()=>Us.warm()),n};setTimeout(()=>Us.warm(),9e3);var Vd=Ld({open:n=>Us.enter(n)});function Gd(){let n=Je("#menu");n.innerHTML="",di.menu.map(np).filter(Boolean).slice(0,8).forEach((r,a)=>n.append(zi(r.name,a+3,o=>tl(r.id,o.clientX||void 0,o.clientY||void 0))));let e=Je("#foot");e.innerHTML="",Qa&&e.append(zi("Games",41,()=>Bi("games"),"red")),e.append(zi("All apps",42,()=>ti(!0),"red"),zi("Notes",44,()=>rs.panel(!0),"red"),Yy(),zi("Power",43,()=>Ka(!0),"red"));let t=Je("#power");t.innerHTML="",[["Lock","lock"],["Sleep","sleep"],["Restart","restart"],["Shut down","shutdown"]].forEach(([r,a],o)=>t.append(zi(r,61+o,()=>{Ka(!1),pi({type:"power",action:a})},"red"))),t.append(zi("Cancel",66,()=>Ka(!1)));let i=document.documentElement.style,s=di.insets||{};for(let r of["top","bottom","left","right"])i.setProperty("--"+r,(s[r]||0)+"px");el()}function Ka(n){document.body.classList.toggle("power",n),el(),Je(n?"#power":"#foot").firstElementChild?.focus({preventScroll:!0}),document.activeElement?.blur()}function Zy(n){let e=Je("#song");if(document.body.classList.toggle("music",!!n),!n)return;let t=n.name||"Nothing playing";Je("#title").textContent!==t&&(Je("#title").textContent=t,e.classList.remove("swap"),e.offsetWidth,e.classList.add("swap")),Je("#artist").textContent=n.artist||n.app||"",e.classList.toggle("paused",!n.playing),e2(!!n.playing)}function $y(n){let e=[];if(n.place&&(fu=n.place),n.weather){e.push(`${Math.round(n.weather.temp)}\xB0 ${n.weather.text}`);let t=n.weather;Object.assign(xu,{rain:t.rain,snow:t.snow,cloud:t.cloud,temp:t.temp,thunder:!!t.thunder})}mo(),n.battery!=null&&e.push(`Battery ${n.battery}%${n.charging?", charging":""}`),Je("#wx").innerHTML="",e.forEach(t=>{let i=document.createElement("p");i.textContent=t,Je("#wx").append(i)})}var Wd=0;async function Ky(){if(!Qa)return;let n=++Wd,e=di.genres||{};kt=di.games.map(np).filter(Boolean).map(s=>({...s,genre:e[s.id]||"Other"})).sort((s,r)=>s.genre.localeCompare(r.genre)),kt.push({name:"Add a game",add:!0});let t=za;kt.forEach((s,r)=>{r&&(t+=ld+(s.genre!==kt[r-1].genre?.75:0)),s.x=t});let i=await cd(kt);n===Wd&&(Oi&&(ki.remove(Oi),Oi.traverse(s=>{s.geometry?.dispose(),s.material&&(s.material.uniforms?.uT?.value?.dispose(),s.material.dispose())})),Oi=i,ki.add(i),xn=_t(xn,0,kt.length-1),nl())}var pu=-9;function nl(){let n=_t(Math.round(xn),0,kt.length-1);if(n===pu&&Je("#gname").dataset.n===kt[n]?.name)return;pu=n;let e=kt[n];if(!e)return;let t=Je("#gname");t.dataset.n=e.name,t.textContent=e.name,t.classList.remove("in"),t.offsetWidth,t.classList.add("in"),Je("#gcount").textContent=e.add?"Choose what hangs here":`${e.genre}, ${n+1} of ${kt.length-1}`,yu(Je("#gplay"),e.add?"Choose a game":"Play "+e.name,77),_u(Je("#gplay"))}function Bi(n){n===_n||n==="games"&&!Qa||(_n=n,document.body.dataset.view=n,po=-1,n==="games"&&(pu=-9,nl(),el()))}function Mu(n,e,t){let i=kt[n];i&&(i.add?pi({type:"settings"}):tl(i.id,e,t))}Je("#gplay").onclick=n=>Mu(Math.round(xn),n.clientX||void 0,n.clientY||void 0);Je("#gback").onclick=()=>Bi("home");yu(Je("#gback"),"Back",88);var Ls=0,Is=[],cp=0,qd=0,jy=document.querySelector(".rod.a"),Jy=document.querySelector(".rod.b");function ss(n,e,t){cp=n;let i=Je("#roll"),s=i.offsetWidth,r=74-34*Math.max(0,n),a=r/2+(s/2-r/2)*n,o=s/2-a,l=(a*1).toFixed(1);i.style.visibility=e>=1?"hidden":"visible",i.style.transform=`translateY(${(-e*46).toFixed(1)}vh) rotate(${(e*-7).toFixed(2)}deg)`,i.style.opacity=_t((1-e)*3,0,1),Je("#sheet").style.clipPath=Je("#under").style.clipPath=`inset(-60px ${o.toFixed(1)}px)`;for(let[u,h,d]of[[jy,o-r/2,-1],[Jy,s-o-r/2,1]])u.style.setProperty("--x",h.toFixed(1)+"px"),u.style.setProperty("--w",r.toFixed(1)+"px"),u.style.setProperty("--o",d*l+"px"),u.style.setProperty("--c",(.35+.65*(1-n)).toFixed(2));let c=Je("#tie").style;c.opacity=n>.02?0:_t((1-t)*2,0,1),c.transform=`translateY(${(t*70).toFixed(1)}px) rotate(${(t*24).toFixed(1)}deg) scaleX(${(1+t*.35).toFixed(2)})`}function Qy(n,e){let t=++qd,i=performance.now(),s=cp,r=d=>d<.5?4*d*d*d:1-Math.pow(-2*d+2,3)/2,a=Je("#roll").style.visibility!=="visible";if(os){ss(n?1:0,n?0:1,1);return}let o=n&&a?e?120:330:0,l=n&&a?e?60:210:0,c=n?(e?420:900)*(1-s*.6):520*Math.max(.3,s),u=n?0:260,h=d=>{if(t!==qd)return;let p=Math.max(0,d-i);if(n)if(p<o)ss(0,Math.pow(1-p/o,3)*.999,0);else if(p<o+l)ss(0,0,(p-o)/l);else{let g=_t((p-o-l)/c,0,1);if(ss(s+(1-s)*(1-Math.pow(1-g,3.4)+Math.sin(g*Math.PI)*0),0,1),g>=1)return}else{let g=_t(p/c,0,1);if(g<1)ss(s*(1-r(g)),0,1);else{let _=_t((p-c)/u,0,1);if(ss(0,_*_,_<1?0:1),_>=1)return}}requestAnimationFrame(h)};h(i)}addEventListener("resize",()=>{document.body.classList.contains("open")&&ss(1,0,1)});function ti(n,e=""){let t=document.body.classList.contains("open");document.body.classList.toggle("open",n),n&&(Je("#find").value=e,up()),n!==t&&Qy(n,!!e),n?Je("#find").focus({preventScroll:!0}):Je("#find").blur()}var Xd=null,su=(n,e,t)=>zi(n,e,()=>pi({type:"music",action:t}));function e2(n){if(n===Xd)return;Xd=n;let e=Je("#sc");e.innerHTML="",e.append(su("Back",71,"previous"),su(n?"Pause":"Play",72,"toggle"),su("Next",73,"next")),e.querySelectorAll(".ink").forEach(_u)}function up(){let n=Je("#find").value.trim().toLowerCase();Is=di.apps.filter(t=>t.name.toLowerCase().includes(n)).sort((t,i)=>n&&i.name.toLowerCase().startsWith(n)-t.name.toLowerCase().startsWith(n)||t.name.localeCompare(i.name)),Ls=0;let e=Je("#grid");e.innerHTML="",Is.forEach((t,i)=>{let s=document.createElement("button");s.className="app";let r=t.icon?Object.assign(new Image,{src:t.icon,alt:"",loading:"lazy"}):Object.assign(document.createElement("i"),{textContent:t.name[0]}),a=document.createElement("span");a.textContent=t.name,s.append(r,a),s.onclick=o=>{ti(!1),tl(t.id,o.clientX||void 0,o.clientY||void 0)},e.append(s)}),Je("#none").hidden=!!Is.length,hp()}function hp(){[...Je("#grid").children].forEach((n,e)=>{n.classList.toggle("sel",e===Ls),e===Ls&&n.scrollIntoView({block:"nearest"})})}Je("#find").oninput=up;Je("#shade").onclick=()=>ti(!1);Je("#close").onclick=()=>ti(!1);addEventListener("keydown",n=>{if(document.body.classList.contains("open")){let e=Math.max(1,getComputedStyle(Je("#grid")).gridTemplateColumns.split(" ").length),t={ArrowRight:1,ArrowLeft:-1,ArrowDown:e,ArrowUp:-e}[n.key];if(n.key==="Escape")ti(!1);else if(t&&Is.length)n.preventDefault(),Ls=_t(Ls+t,0,Is.length-1),hp();else if(n.key==="Enter"&&Is[Ls]&&n.target.id!=="close"){n.preventDefault();let i=Is[Ls];ti(!1),tl(i.id)}return}if(!(n.metaKey||n.ctrlKey)){if(document.body.classList.contains("power")&&n.key==="Escape"){Ka(!1);return}if(_n==="games"){n.key==="ArrowRight"?ja(Math.round(xn)+1):n.key==="ArrowLeft"?ja(Math.round(xn)-1):n.key==="Escape"?Bi("home"):n.key==="Enter"&&n.target.tagName!=="BUTTON"?Mu(Math.round(xn)):/^[a-z0-9]$/i.test(n.key)&&(n.preventDefault(),ti(!0,n.key));return}if(n.key==="ArrowRight")Bi("games");else if(n.key==="ArrowDown"||n.key==="ArrowUp"){n.preventDefault();let e=[...document.querySelectorAll("#menu button,#foot button,#power button")].filter(i=>i.offsetParent&&getComputedStyle(i).visibility!=="hidden"),t=e.indexOf(document.activeElement);e[(t+(n.key==="ArrowDown"?1:-1)+e.length)%e.length]?.focus()}else/^[a-z0-9]$/i.test(n.key)&&(n.preventDefault(),ti(!0,n.key))}});var Yd;function ja(n){xn=_t(n,0,kt.length-1),nl()}var is=0,ao=0,Zd=0,$d=0;addEventListener("wheel",n=>{if(document.body.classList.contains("open"))return;let e=Math.abs(n.deltaX)>Math.abs(n.deltaY)?n.deltaX:n.deltaY,t=performance.now(),i=t-Zd,s=Math.abs(e)>$d*1.6+12;if(Zd=t,$d=Math.abs(e),ao){if(i<130&&!(s&&t-ao>350))return;ao=0}if(_n==="home"){if(!Qa)return;is=e>0?is+e:0,is>60&&(is=0,xn=0,Bi("games"),ao=t);return}if(xn<=0&&e<0){is+=e,is<-160&&(is=0,Bi("home"),ao=t);return}is=0,xn=_t(xn+_t(e,-70,70)*.0024,0,kt.length-1),nl(),clearTimeout(Yd),Yd=setTimeout(()=>ja(Math.round(xn)),170)},{passive:!0});var Kd=new Sa;function fp(n,e){if(_n!=="games"||!Oi)return-1;Kd.setFromCamera(new ye(n/Qt*2-1,1-e/$t*2),dt);let t=Kd.intersectObjects(Oi.children.map(i=>i.userData.hit))[0];return t?t.object.userData.k:-1}var ru=null;function dp(n,e){vu=n/Qt*2-1,gu=e/$t*2-1,du=fi,Vy(n,e);let t=document.elementFromPoint(n,e),i=t&&t.closest&&t.closest(".ink,.app");i!==ru&&(ru?.classList.remove("hot"),ru=i,i?.classList.add("hot")),po=i||document.body.classList.contains("open")?-1:fp(n,e);let s=_n==="home"&&!i?rs.move(n,e):rs.move(-1e5,-1e5),r=i||po>=0||s||op(n,e)||!rt.active&&_n==="home"&&rt.hit(n,e,Qt,$t)?"pointer":"";document.body.style.cursor!==r&&(document.body.style.cursor=r)}addEventListener("pointermove",n=>dp(n.clientX,n.clientY));Je("#scene").addEventListener("click",n=>{if(_n==="home"&&!os&&!document.body.classList.contains("open")&&rt.hit(n.clientX,n.clientY,Qt,$t)){rt.start();return}if(_n==="home"&&rs.click(n.clientX,n.clientY))return;if(op(n.clientX,n.clientY)){yn.userData.bow();return}let e=fp(n.clientX,n.clientY);e>=0&&Mu(e,n.clientX,n.clientY)});addEventListener("contextmenu",n=>n.preventDefault());function pp(){let n=new Date,e=n.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"});Je("#time").textContent=e,Xf(e),Je("#date").textContent=n.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"}),setTimeout(pp,(60-n.getSeconds())*1e3+30)}function jd(){if(Bi("home"),ti(!1),os){Ps=1,document.body.classList.add("ready");return}Ps=0,On=0,document.body.classList.remove("ready","cutting");let n=Je("#intro");n.style.display="block",n.offsetWidth,document.body.classList.add("cutting"),setTimeout(()=>document.body.classList.add("ready"),1500),setTimeout(()=>{n.style.display="none",document.body.classList.remove("cutting")},2300)}window.ronin={async receive(n){if(n.type==="asfaClosed"){Us.back();return}if(n.type==="morning"){Vd.receive(n);return}if(n.type==="vault"||n.type==="noteText"){rs.receive(n);return}if(n.type==="init"){let e=!di.apps.length;di=n,Gd(),await Ky(),e&&(n.intro?jd():(Je("#intro").style.display="none",document.body.classList.add("ready")))}else n.type==="insets"?(di.insets=n.insets,Gd()):n.type==="pause"?(Ar=n.on,Ar||(hu=performance.now()-40,$a=performance.now(),Za=0)):n.type==="power"?(tp=n.low?24:30,Tr=n.low?Math.min(1,Hd):Hd,uo()):n.type==="status"?$y(n):n.type==="away"?rp=n.on:n.type==="preview"?(Qn=n.look,ui=-1,Xa=4,ei.visible=!1,mo(),Je("#pv").textContent=n.label?`Preview: ${n.label}`:""):n.type==="music"?Zy(n.track):n.type==="intro"?jd():n.type==="move"?dp(n.x,n.y):n.type==="home"&&(ti(!1),Bi("home"))},L:{cam:dt,ron:yn,kat:mu,scene:ki},xp:gn,go:Bi,snap:ja,scroll:ti,poseScroll:ss,duel:rt,vault:rs,asfa:Us,morning:Vd,post:qa,grade:Ni,pace(){let n=kn.filter(r=>r<0).map(r=>-r),e=[];for(let r=1;r<n.length;r++)e.push(n[r]-n[r-1]);let t=[];for(let r=0;r<kn.length;r++)kn[r]>0&&kn[r]>1e3&&(t.push([kn[r],kn[r+1],kn[r+2]]),r+=2);let i=[];for(let r=1;r<t.length;r++)i.push(t[r][0]-t[r-1][0]);let s=(r,a)=>(r=[...r].sort((o,l)=>o-l),+(r[Math.floor(r.length*a)]||0).toFixed(1));return JSON.stringify({raf:[s(e,.5),s(e,.95)],frame:[s(i,.5),s(i,.9),s(i,.99)],step:[s(t.map(r=>r[1]),.5),s(t.map(r=>r[1]),.95)],draw:[s(t.map(r=>r[2]),.5),s(t.map(r=>r[2]),.95)],n:i.length})},sunHeight:ip,moonPhase:sp,bow(){yn.userData.bow()},ron:()=>({...yn.userData.S,xy:Ds}),flyNow(){ui=5.5,ho=1,ei.material.uniforms.uDir.value=1,ei.userData={y:10,z:-38,v:5}},step:vo,draw:Rr,bench(){let n=Dt.getContext(),e=new Uint8Array(4),t=["sky","ground","nearGrass","farGrass","plumes","lilies","mist","leaves","wisps","weather","hill","katana"],i=ki.children.slice(0,12);Ar=!0;let s=(o=14)=>{let l=()=>{vo(.01),Rr(),n.readPixels(0,0,1,1,n.RGBA,n.UNSIGNED_BYTE,e)};l(),l();let c=performance.now();for(let u=0;u<o;u++)l();return+((performance.now()-c)/o).toFixed(1)},r={all:s()};i.forEach((o,l)=>{o.visible=!1,r["-"+t[l]]=s(8),o.visible=!0}),qa.on=!1,r["-lens"]=s(8),qa.on=!0;let a=Tr;for(let o of[1,.8])Tr=o,uo(),r["ratio"+o]=s(8);return Tr=a,uo(),r.allAgain=s(),Ar=!1,JSON.stringify(r)},set introT(n){Ps=n},set paused(n){Ar=n},info:()=>({fps:window.__fps,w:Qt,h:$t,view:_n,ratio:Tr,games:kt.length,apps:di.apps.length,calls:Dt.info.render.calls})};(async()=>(uo(),document.body.dataset.view="home",await Promise.all([document.fonts.load("40px Yuji"),Yf().catch(n=>pi({type:"log",msg:""+n}))]),pp(),vo(.001),window.__test||(Rr(),requestAnimationFrame(lp)),pi({type:"ready"})))();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
