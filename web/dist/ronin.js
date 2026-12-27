(()=>{var Dp=0,Fu=1,Up=2;var yf=1,zp=2,bi=3,ji=0,un=1,rt=2,Wn=0,ar=1,mn=2,Nu=3,Ou=4,Bt=5,Si=100,Fp=101,Np=102,ku=103,ta=104,Ss=200,Et=201,Op=202,kp=203,_s=204,qn=205,Bp=206,Hp=207,Vp=208,Gp=209,Wp=210,qp=211,Xp=212,Uc=213,zc=214,Yp=0,Zp=1,$p=2,na=3,Kp=4,jp=5,Jp=6,Qp=7,_f=0,em=1,tm=2,si=0,nm=1,im=2,sm=3,rm=4,om=5,am=6;var Mf=300,hr=301,fr=302,ql=303,Xl=304,Pa=306,Yr=1e3,Vn=1001,Zr=1002,nn=1003,Bu=1004;var zr=1005;var Dt=1006,fl=1007;var Ai=1008;var $i=1009,lm=1010,cm=1011,Fc=1012,wf=1013,Zi=1014,Ti=1015,sn=1016,bf=1017,Ef=1018,gs=1020,um=1021,Gn=1023,hm=1024,fm=1025,xs=1026,dr=1027,dm=1028,Sf=1029,pm=1030,Tf=1031,Af=1033,dl=33776,pl=33777,ml=33778,vl=33779,Hu=35840,Vu=35841,Gu=35842,Wu=35843,Rf=36196,qu=37492,Xu=37496,Yu=37808,Zu=37809,$u=37810,Ku=37811,ju=37812,Ju=37813,Qu=37814,eh=37815,th=37816,nh=37817,ih=37818,sh=37819,rh=37820,oh=37821,gl=36492,ah=36494,lh=36495,mm=36283,ch=36284,uh=36285,hh=36286;var ia=2300,sa=2301,xl=2302,fh=2400,dh=2401,ph=2402;var Cf=3e3,ys=3001,vm=3200,gm=3201,xm=0,ym=1,Wt="",Gt="srgb",Xn="srgb-linear",Nc="display-p3",La="display-p3-linear",ra="linear",Tt="srgb",oa="rec709",aa="p3";var ks=7680;var mh=519,_m=512,Mm=513,wm=514,Pf=515,bm=516,Em=517,Sm=518,Tm=519,vh=35044,Oc=35048;var gh="300 es",Yl=1035,Ri=2e3,la=2001,Ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xh=1234567,Vr=Math.PI/180,$r=180/Math.PI;function Ts(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function Qt(n,e,t){return Math.max(e,Math.min(t,n))}function kc(n,e){return(n%e+e)%e}function Am(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Rm(n,e,t){return n!==e?(t-n)/(e-n):0}function Gr(n,e,t){return(1-t)*n+t*e}function Cm(n,e,t,i){return Gr(n,e,1-Math.exp(-t*i))}function Pm(n,e=1){return e-Math.abs(kc(n,e*2)-e)}function Lm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Im(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Dm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Um(n,e){return n+Math.random()*(e-n)}function zm(n){return n*(.5-Math.random())}function Fm(n){n!==void 0&&(xh=n);let e=xh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Nm(n){return n*Vr}function Om(n){return n*$r}function Zl(n){return(n&n-1)===0&&n!==0}function km(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ca(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Bm(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),h=r((e-i)/2),f=a((e-i)/2),p=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*h,l*f,o*c);break;case"YZY":n.set(l*f,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*f,o*u,o*c);break;case"XZX":n.set(o*u,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*u,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function nr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function dn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Lf={DEG2RAD:Vr,RAD2DEG:$r,generateUUID:Ts,clamp:Qt,euclideanModulo:kc,mapLinear:Am,inverseLerp:Rm,lerp:Gr,damp:Cm,pingpong:Pm,smoothstep:Lm,smootherstep:Im,randInt:Dm,randFloat:Um,randFloatSpread:zm,seededRandom:Fm,degToRad:Nm,radToDeg:Om,isPowerOfTwo:Zl,ceilPowerOfTwo:km,floorPowerOfTwo:ca,setQuaternionFromProperEuler:Bm,normalize:dn,denormalize:nr},be=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ht=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],p=i[5],g=i[8],x=s[0],m=s[3],d=s[6],y=s[1],v=s[4],_=s[7],T=s[2],A=s[5],S=s[8];return r[0]=a*x+o*y+l*T,r[3]=a*m+o*v+l*A,r[6]=a*d+o*_+l*S,r[1]=c*x+u*y+h*T,r[4]=c*m+u*v+h*A,r[7]=c*d+u*_+h*S,r[2]=f*x+p*y+g*T,r[5]=f*m+p*v+g*A,r[8]=f*d+p*_+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,p=c*r-a*l,g=t*h+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*c-u*i)*x,e[2]=(o*i-s*a)*x,e[3]=f*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(yl.makeScale(e,t)),this}rotate(e){return this.premultiply(yl.makeRotation(-e)),this}translate(e,t){return this.premultiply(yl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yl=new ht;function If(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ua(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Hm(){let n=ua("canvas");return n.style.display="block",n}var yh={};function lr(n){n in yh||(yh[n]=!0,console.warn(n))}var _h=new ht().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Mh=new ht().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),To={[Xn]:{transfer:ra,primaries:oa,toReference:n=>n,fromReference:n=>n},[Gt]:{transfer:Tt,primaries:oa,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[La]:{transfer:ra,primaries:aa,toReference:n=>n.applyMatrix3(Mh),fromReference:n=>n.applyMatrix3(_h)},[Nc]:{transfer:Tt,primaries:aa,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Mh),fromReference:n=>n.applyMatrix3(_h).convertLinearToSRGB()}},Vm=new Set([Xn,La]),wt={enabled:!0,_workingColorSpace:Xn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Vm.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=To[e].toReference,s=To[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return To[n].primaries},getTransfer:function(n){return n===Wt?ra:To[n].transfer}};function cr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _l(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Bs,ha=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Bs===void 0&&(Bs=ua("canvas")),Bs.width=e.width,Bs.height=e.height;let i=Bs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Bs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ua("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=cr(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(cr(t[i]/255)*255):t[i]=cr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gm=0,fa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Ts(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ml(s[a].image)):r.push(Ml(s[a]))}else r=Ml(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ml(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ha.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wm=0,Xt=class n extends Ji{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Vn,s=Vn,r=Dt,a=Ai,o=Gn,l=$i,c=n.DEFAULT_ANISOTROPY,u=Wt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=Ts(),this.name="",this.source=new fa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(lr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===ys?Gt:Wt),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yr:e.x=e.x-Math.floor(e.x);break;case Vn:e.x=e.x<0?0:1;break;case Zr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yr:e.y=e.y-Math.floor(e.y);break;case Vn:e.y=e.y<0?0:1;break;case Zr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return lr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Gt?ys:Cf}set encoding(e){lr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===ys?Gt:Wt}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=Mf;Xt.DEFAULT_ANISOTROPY=1;var et=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,_=(p+1)/2,T=(d+1)/2,A=(u+f)/4,S=(h+x)/4,P=(g+m)/4;return v>_&&v>T?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=A/i,r=S/i):_>T?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=A/s,r=P/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=S/r,s=P/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-x)/y,this.z=(f-u)/y,this.w=Math.acos((c+p+d-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$l=class extends Ji{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(lr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===ys?Gt:Wt),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Xt(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new fa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rt=class extends $l{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},da=class extends Xt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kl=class extends Xt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==f||c!==p||u!==g){let m=1-o,d=l*f+c*p+u*g+h*x,y=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let T=Math.sqrt(v),A=Math.atan2(T,d*y);m=Math.sin(m*A)/T,o=Math.sin(o*A)/T}let _=o*y;if(l=l*m+f*_,c=c*m+p*_,u=u*m+g*_,h=h*m+x*_,m===1-o){let T=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=T,c*=T,u*=T,h*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*p-c*f,e[t+1]=l*g+u*f+c*h-o*p,e[t+2]=c*g+u*p+o*f-l*h,e[t+3]=u*g-o*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),f=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"YXZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"ZXY":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"ZYX":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"YZX":this._x=f*u*h+c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h-f*p*g;break;case"XZY":this._x=f*u*h-c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+o+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>h){let p=2*Math.sqrt(1+i-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-i-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=a*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return wl.copy(this).projectOnVector(e),this.sub(wl)}reflect(e){return this.sub(wl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wl=new C,wh=new dt,An=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,kn):kn.fromBufferAttribute(r,a),kn.applyMatrix4(e.matrixWorld),this.expandByPoint(kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ao.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ao.copy(i.boundingBox)),Ao.applyMatrix4(e.matrixWorld),this.union(Ao)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,kn),kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fr),Ro.subVectors(this.max,Fr),Hs.subVectors(e.a,Fr),Vs.subVectors(e.b,Fr),Gs.subVectors(e.c,Fr),Vi.subVectors(Vs,Hs),Gi.subVectors(Gs,Vs),hs.subVectors(Hs,Gs);let t=[0,-Vi.z,Vi.y,0,-Gi.z,Gi.y,0,-hs.z,hs.y,Vi.z,0,-Vi.x,Gi.z,0,-Gi.x,hs.z,0,-hs.x,-Vi.y,Vi.x,0,-Gi.y,Gi.x,0,-hs.y,hs.x,0];return!bl(t,Hs,Vs,Gs,Ro)||(t=[1,0,0,0,1,0,0,0,1],!bl(t,Hs,Vs,Gs,Ro))?!1:(Co.crossVectors(Vi,Gi),t=[Co.x,Co.y,Co.z],bl(t,Hs,Vs,Gs,Ro))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},xi=[new C,new C,new C,new C,new C,new C,new C,new C],kn=new C,Ao=new An,Hs=new C,Vs=new C,Gs=new C,Vi=new C,Gi=new C,hs=new C,Fr=new C,Ro=new C,Co=new C,fs=new C;function bl(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){fs.fromArray(n,r);let o=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),l=e.dot(fs),c=t.dot(fs),u=i.dot(fs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var qm=new An,Nr=new C,El=new C,Ci=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):qm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Nr.subVectors(e,this.center);let t=Nr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Nr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(El.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Nr.copy(e.center).add(El)),this.expandByPoint(Nr.copy(e.center).sub(El))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},yi=new C,Sl=new C,Po=new C,Wi=new C,Tl=new C,Lo=new C,Al=new C,pr=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Sl.copy(e).add(t).multiplyScalar(.5),Po.copy(t).sub(e).normalize(),Wi.copy(this.origin).sub(Sl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Po),o=Wi.dot(this.direction),l=-Wi.dot(Po),c=Wi.lengthSq(),u=Math.abs(1-a*a),h,f,p,g;if(u>0)if(h=a*l-o,f=a*o-l,g=r*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,p=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Sl).addScaledVector(Po,f),p}intersectSphere(e,t){yi.subVectors(e.center,this.origin);let i=yi.dot(this.direction),s=yi.dot(yi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,i,s,r){Tl.subVectors(t,e),Lo.subVectors(i,e),Al.crossVectors(Tl,Lo);let a=this.direction.dot(Al),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Wi.subVectors(this.origin,e);let l=o*this.direction.dot(Lo.crossVectors(Wi,Lo));if(l<0)return null;let c=o*this.direction.dot(Tl.cross(Wi));if(c<0||l+c>a)return null;let u=-o*Wi.dot(Al);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class n{constructor(e,t,i,s,r,a,o,l,c,u,h,f,p,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,h,f,p,g,x,m)}set(e,t,i,s,r,a,o,l,c,u,h,f,p,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Ws.setFromMatrixColumn(e,0).length(),r=1/Ws.setFromMatrixColumn(e,1).length(),a=1/Ws.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,p=a*h,g=o*u,x=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,p=l*h,g=c*u,x=c*h;t[0]=f+x*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,p=l*h,g=c*u,x=c*h;t[0]=f-x*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,p=a*h,g=o*u,x=o*h;t[0]=l*u,t[4]=g*c-p,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=x-f*h,t[8]=g*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=a*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xm,e,Ym)}lookAt(e,t,i){let s=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),qi.crossVectors(i,Sn),qi.lengthSq()===0&&(Math.abs(i.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),qi.crossVectors(i,Sn)),qi.normalize(),Io.crossVectors(Sn,qi),s[0]=qi.x,s[4]=Io.x,s[8]=Sn.x,s[1]=qi.y,s[5]=Io.y,s[9]=Sn.y,s[2]=qi.z,s[6]=Io.z,s[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],p=i[13],g=i[2],x=i[6],m=i[10],d=i[14],y=i[3],v=i[7],_=i[11],T=i[15],A=s[0],S=s[4],P=s[8],Z=s[12],w=s[1],R=s[5],N=s[9],q=s[13],U=s[2],O=s[6],Y=s[10],K=s[14],$=s[3],Q=s[7],se=s[11],ne=s[15];return r[0]=a*A+o*w+l*U+c*$,r[4]=a*S+o*R+l*O+c*Q,r[8]=a*P+o*N+l*Y+c*se,r[12]=a*Z+o*q+l*K+c*ne,r[1]=u*A+h*w+f*U+p*$,r[5]=u*S+h*R+f*O+p*Q,r[9]=u*P+h*N+f*Y+p*se,r[13]=u*Z+h*q+f*K+p*ne,r[2]=g*A+x*w+m*U+d*$,r[6]=g*S+x*R+m*O+d*Q,r[10]=g*P+x*N+m*Y+d*se,r[14]=g*Z+x*q+m*K+d*ne,r[3]=y*A+v*w+_*U+T*$,r[7]=y*S+v*R+_*O+T*Q,r[11]=y*P+v*N+_*Y+T*se,r[15]=y*Z+v*q+_*K+T*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+r*l*h-s*c*h-r*o*f+i*c*f+s*o*p-i*l*p)+x*(+t*l*p-t*c*f+r*a*f-s*a*p+s*c*u-r*l*u)+m*(+t*c*h-t*o*p-r*a*h+i*a*p+r*o*u-i*c*u)+d*(-s*o*u-t*l*h+t*o*f+s*a*h-i*a*f+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],g=e[12],x=e[13],m=e[14],d=e[15],y=h*m*c-x*f*c+x*l*p-o*m*p-h*l*d+o*f*d,v=g*f*c-u*m*c-g*l*p+a*m*p+u*l*d-a*f*d,_=u*x*c-g*h*c+g*o*p-a*x*p-u*o*d+a*h*d,T=g*h*l-u*x*l-g*o*f+a*x*f+u*o*m-a*h*m,A=t*y+i*v+s*_+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/A;return e[0]=y*S,e[1]=(x*f*r-h*m*r-x*s*p+i*m*p+h*s*d-i*f*d)*S,e[2]=(o*m*r-x*l*r+x*s*c-i*m*c-o*s*d+i*l*d)*S,e[3]=(h*l*r-o*f*r-h*s*c+i*f*c+o*s*p-i*l*p)*S,e[4]=v*S,e[5]=(u*m*r-g*f*r+g*s*p-t*m*p-u*s*d+t*f*d)*S,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*d-t*l*d)*S,e[7]=(a*f*r-u*l*r+u*s*c-t*f*c-a*s*p+t*l*p)*S,e[8]=_*S,e[9]=(g*h*r-u*x*r-g*i*p+t*x*p+u*i*d-t*h*d)*S,e[10]=(a*x*r-g*o*r+g*i*c-t*x*c-a*i*d+t*o*d)*S,e[11]=(u*o*r-a*h*r-u*i*c+t*h*c+a*i*p-t*o*p)*S,e[12]=T*S,e[13]=(u*x*s-g*h*s+g*i*f-t*x*f-u*i*m+t*h*m)*S,e[14]=(g*o*s-a*x*s-g*i*l+t*x*l+a*i*m-t*o*m)*S,e[15]=(a*h*s-u*o*s+u*i*l-t*h*l-a*i*f+t*o*f)*S,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,p=r*u,g=r*h,x=a*u,m=a*h,d=o*h,y=l*c,v=l*u,_=l*h,T=i.x,A=i.y,S=i.z;return s[0]=(1-(x+d))*T,s[1]=(p+_)*T,s[2]=(g-v)*T,s[3]=0,s[4]=(p-_)*A,s[5]=(1-(f+d))*A,s[6]=(m+y)*A,s[7]=0,s[8]=(g+v)*S,s[9]=(m-y)*S,s[10]=(1-(f+x))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Ws.set(s[0],s[1],s[2]).length(),a=Ws.set(s[4],s[5],s[6]).length(),o=Ws.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Bn.copy(this);let c=1/r,u=1/a,h=1/o;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=u,Bn.elements[5]*=u,Bn.elements[6]*=u,Bn.elements[8]*=h,Bn.elements[9]*=h,Bn.elements[10]*=h,t.setFromRotationMatrix(Bn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Ri){let l=this.elements,c=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),p,g;if(o===Ri)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===la)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Ri){let l=this.elements,c=1/(t-e),u=1/(i-s),h=1/(a-r),f=(t+e)*c,p=(i+s)*u,g,x;if(o===Ri)g=(a+r)*h,x=-2*h;else if(o===la)g=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ws=new C,Bn=new ft,Xm=new C(0,0,0),Ym=new C(1,1,1),qi=new C,Io=new C,Sn=new C,bh=new ft,Eh=new dt,ri=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return bh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Eh.setFromEuler(this),this.setFromQuaternion(Eh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var Kr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zm=0,Sh=new C,qs=new dt,_i=new ft,Do=new C,Or=new C,$m=new C,Km=new dt,Th=new C(1,0,0),Ah=new C(0,1,0),Rh=new C(0,0,1),jm={type:"added"},Jm={type:"removed"},Rn=class n extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new C,t=new ri,i=new dt,s=new C(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new ht}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.multiply(qs),this}rotateOnWorldAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.premultiply(qs),this}rotateX(e){return this.rotateOnAxis(Th,e)}rotateY(e){return this.rotateOnAxis(Ah,e)}rotateZ(e){return this.rotateOnAxis(Rh,e)}translateOnAxis(e,t){return Sh.copy(e).applyQuaternion(this.quaternion),this.position.add(Sh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Th,e)}translateY(e){return this.translateOnAxis(Ah,e)}translateZ(e){return this.translateOnAxis(Rh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Do.copy(e):Do.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Or,Do,this.up):_i.lookAt(Do,Or,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),qs.setFromRotationMatrix(_i),this.quaternion.premultiply(qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(jm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jm)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,e,$m),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,Km,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Rn.DEFAULT_UP=new C(0,1,0);Rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=new C,Mi=new C,Rl=new C,wi=new C,Xs=new C,Ys=new C,Ch=new C,Cl=new C,Pl=new C,Ll=new C,ir=class n{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Hn.subVectors(e,t),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Hn.subVectors(s,t),Mi.subVectors(i,t),Rl.subVectors(e,t);let a=Hn.dot(Hn),o=Hn.dot(Mi),l=Hn.dot(Rl),c=Mi.dot(Mi),u=Mi.dot(Rl),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(c*l-o*u)*f,g=(a*u-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(a,wi.y),l.addScaledVector(o,wi.z),l)}static isFrontFacing(e,t,i,s){return Hn.subVectors(i,t),Mi.subVectors(e,t),Hn.cross(Mi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Hn.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Xs.subVectors(s,i),Ys.subVectors(r,i),Cl.subVectors(e,i);let l=Xs.dot(Cl),c=Ys.dot(Cl);if(l<=0&&c<=0)return t.copy(i);Pl.subVectors(e,s);let u=Xs.dot(Pl),h=Ys.dot(Pl);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(Xs,a);Ll.subVectors(e,r);let p=Xs.dot(Ll),g=Ys.dot(Ll);if(g>=0&&p<=g)return t.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Ys,o);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return Ch.subVectors(r,s),o=(h-u)/(h-u+(p-g)),t.copy(s).addScaledVector(Ch,o);let d=1/(m+x+f);return a=x*d,o=f*d,t.copy(i).addScaledVector(Xs,a).addScaledVector(Ys,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function Il(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var He=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=i,wt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=wt.workingColorSpace){if(e=kc(e,1),t=Qt(t,0,1),i=Qt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Il(a,r,e+1/3),this.g=Il(a,r,e),this.b=Il(a,r,e-1/3)}return wt.toWorkingColorSpace(this,s),this}setStyle(e,t=Gt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let i=Df[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}copyLinearToSRGB(e){return this.r=_l(e.r),this.g=_l(e.g),this.b=_l(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return wt.fromWorkingColorSpace(cn.copy(this),e),Math.round(Qt(cn.r*255,0,255))*65536+Math.round(Qt(cn.g*255,0,255))*256+Math.round(Qt(cn.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.fromWorkingColorSpace(cn.copy(this),t);let i=cn.r,s=cn.g,r=cn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=wt.workingColorSpace){return wt.fromWorkingColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=Gt){wt.fromWorkingColorSpace(cn.copy(this),e);let t=cn.r,i=cn.g,s=cn.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Xi),this.setHSL(Xi.h+e,Xi.s+t,Xi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Xi),e.getHSL(Uo);let i=Gr(Xi.h,Uo.h,t),s=Gr(Xi.s,Uo.s,t),r=Gr(Xi.l,Uo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new He;He.NAMES=Df;var Qm=0,Qi=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Ts(),this.name="",this.type="Material",this.blending=ar,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_s,this.blendDst=qn,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ar&&(i.blending=this.blending),this.side!==ji&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==_s&&(i.blendSrc=this.blendSrc),this.blendDst!==qn&&(i.blendDst=this.blendDst),this.blendEquation!==Si&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==na&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ks&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ks&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ks&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},mr=class extends Qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=_f,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var kt=new C,zo=new be,qt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=vh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return lr("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)zo.fromBufferAttribute(this,t),zo.applyMatrix3(e),this.setXY(t,zo.x,zo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=nr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=dn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=nr(t,this.array)),t}setX(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=nr(t,this.array)),t}setY(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=nr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=nr(t,this.array)),t}setW(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),i=dn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),i=dn(i,this.array),s=dn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),i=dn(i,this.array),s=dn(s,this.array),r=dn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vh&&(e.usage=this.usage),e}};var pa=class extends qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ma=class extends qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Te=class extends qt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var e0=0,Un=new ft,Dl=new Rn,Zs=new C,Tn=new An,kr=new An,Jt=new C,tt=class n extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=Ts(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(If(e)?ma:pa)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ht().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,i){return Un.makeTranslation(e,t,i),this.applyMatrix4(Un),this}scale(e,t,i){return Un.makeScale(e,t,i),this.applyMatrix4(Un),this}lookAt(e){return Dl.lookAt(e),Dl.updateMatrix(),this.applyMatrix4(Dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Te(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new C,1/0);return}if(e){let i=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];kr.setFromBufferAttribute(o),this.morphTargetsRelative?(Jt.addVectors(Tn.min,kr.min),Tn.expandByPoint(Jt),Jt.addVectors(Tn.max,kr.max),Tn.expandByPoint(Jt)):(Tn.expandByPoint(kr.min),Tn.expandByPoint(kr.max))}Tn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Jt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Jt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Jt.fromBufferAttribute(o,c),l&&(Zs.fromBufferAttribute(e,c),Jt.add(Zs)),s=Math.max(s,i.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],u=[];for(let w=0;w<o;w++)c[w]=new C,u[w]=new C;let h=new C,f=new C,p=new C,g=new be,x=new be,m=new be,d=new C,y=new C;function v(w,R,N){h.fromArray(s,w*3),f.fromArray(s,R*3),p.fromArray(s,N*3),g.fromArray(a,w*2),x.fromArray(a,R*2),m.fromArray(a,N*2),f.sub(h),p.sub(h),x.sub(g),m.sub(g);let q=1/(x.x*m.y-m.x*x.y);isFinite(q)&&(d.copy(f).multiplyScalar(m.y).addScaledVector(p,-x.y).multiplyScalar(q),y.copy(p).multiplyScalar(x.x).addScaledVector(f,-m.x).multiplyScalar(q),c[w].add(d),c[R].add(d),c[N].add(d),u[w].add(y),u[R].add(y),u[N].add(y))}let _=this.groups;_.length===0&&(_=[{start:0,count:i.length}]);for(let w=0,R=_.length;w<R;++w){let N=_[w],q=N.start,U=N.count;for(let O=q,Y=q+U;O<Y;O+=3)v(i[O+0],i[O+1],i[O+2])}let T=new C,A=new C,S=new C,P=new C;function Z(w){S.fromArray(r,w*3),P.copy(S);let R=c[w];T.copy(R),T.sub(S.multiplyScalar(S.dot(R))).normalize(),A.crossVectors(P,R);let q=A.dot(u[w])<0?-1:1;l[w*4]=T.x,l[w*4+1]=T.y,l[w*4+2]=T.z,l[w*4+3]=q}for(let w=0,R=_.length;w<R;++w){let N=_[w],q=N.start,U=N.count;for(let O=q,Y=q+U;O<Y;O+=3)Z(i[O+0]),Z(i[O+1]),Z(i[O+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new C,r=new C,a=new C,o=new C,l=new C,c=new C,u=new C,h=new C;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),p=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*u;for(let d=0;d<u;d++)f[g++]=c[p++]}return new qt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=e(f,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ph=new ft,ds=new pr,Fo=new Ci,Lh=new C,$s=new C,Ks=new C,js=new C,Ul=new C,No=new C,Oo=new be,ko=new be,Bo=new be,Ih=new C,Dh=new C,Uh=new C,Ho=new C,Vo=new C,We=class extends Rn{constructor(e=new tt,t=new mr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){No.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(Ul.fromBufferAttribute(h,e),a?No.addScaledVector(Ul,u):No.addScaledVector(Ul.sub(t),u))}t.add(No)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fo.copy(i.boundingSphere),Fo.applyMatrix4(r),ds.copy(e.ray).recast(e.near),!(Fo.containsPoint(ds.origin)===!1&&(ds.intersectSphere(Fo,Lh)===null||ds.origin.distanceToSquared(Lh)>(e.far-e.near)**2))&&(Ph.copy(r).invert(),ds.copy(e.ray).applyMatrix4(Ph),!(i.boundingBox!==null&&ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=a[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,T=v;_<T;_+=3){let A=o.getX(_),S=o.getX(_+1),P=o.getX(_+2);s=Go(this,d,e,i,c,u,h,A,S,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let y=o.getX(m),v=o.getX(m+1),_=o.getX(m+2);s=Go(this,a,e,i,c,u,h,y,v,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=a[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,T=v;_<T;_+=3){let A=_,S=_+1,P=_+2;s=Go(this,d,e,i,c,u,h,A,S,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let y=m,v=m+1,_=m+2;s=Go(this,a,e,i,c,u,h,y,v,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function t0(n,e,t,i,s,r,a,o){let l;if(e.side===un?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===ji,o),l===null)return null;Vo.copy(o),Vo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Vo);return c<t.near||c>t.far?null:{distance:c,point:Vo.clone(),object:n}}function Go(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,$s),n.getVertexPosition(l,Ks),n.getVertexPosition(c,js);let u=t0(n,e,t,i,$s,Ks,js,Ho);if(u){s&&(Oo.fromBufferAttribute(s,o),ko.fromBufferAttribute(s,l),Bo.fromBufferAttribute(s,c),u.uv=ir.getInterpolation(Ho,$s,Ks,js,Oo,ko,Bo,new be)),r&&(Oo.fromBufferAttribute(r,o),ko.fromBufferAttribute(r,l),Bo.fromBufferAttribute(r,c),u.uv1=ir.getInterpolation(Ho,$s,Ks,js,Oo,ko,Bo,new be),u.uv2=u.uv1),a&&(Ih.fromBufferAttribute(a,o),Dh.fromBufferAttribute(a,l),Uh.fromBufferAttribute(a,c),u.normal=ir.getInterpolation(Ho,$s,Ks,js,Ih,Dh,Uh,new C),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new C,materialIndex:0};ir.getNormal($s,Ks,js,h.normal),u.face=h}return u}var jr=class n extends tt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(u,3)),this.setAttribute("uv",new Te(h,2));function g(x,m,d,y,v,_,T,A,S,P,Z){let w=_/S,R=T/P,N=_/2,q=T/2,U=A/2,O=S+1,Y=P+1,K=0,$=0,Q=new C;for(let se=0;se<Y;se++){let ne=se*R-q;for(let ce=0;ce<O;ce++){let ge=ce*w-N;Q[x]=ge*y,Q[m]=ne*v,Q[d]=U,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[m]=0,Q[d]=A>0?1:-1,u.push(Q.x,Q.y,Q.z),h.push(ce/S),h.push(1-se/P),K+=1}}for(let se=0;se<P;se++)for(let ne=0;ne<S;ne++){let ce=f+ne+O*se,ge=f+ne+O*(se+1),k=f+(ne+1)+O*(se+1),z=f+(ne+1)+O*se;l.push(ce,ge,z),l.push(ge,k,z),$+=6}o.addGroup(p,$,Z),p+=$,f+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function vr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function pn(n){let e={};for(let t=0;t<n.length;t++){let i=vr(n[t]);for(let s in i)e[s]=i[s]}return e}function n0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Uf(n){return n.getRenderTarget()===null?n.outputColorSpace:wt.workingColorSpace}var i0={clone:vr,merge:pn},s0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,r0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Je=class extends Qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=s0,this.fragmentShader=r0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vr(e.uniforms),this.uniformsGroups=n0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},oi=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Ri}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yi=new C,zh=new be,Fh=new be,Pt=class extends oi{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$r*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $r*2*Math.atan(Math.tan(Vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,zh,Fh),t.subVectors(Fh,zh)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Js=-90,Qs=1,jl=class extends Rn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pt(Js,Qs,e,t);s.layers=this.layers,this.add(s);let r=new Pt(Js,Qs,e,t);r.layers=this.layers,this.add(r);let a=new Pt(Js,Qs,e,t);a.layers=this.layers,this.add(a);let o=new Pt(Js,Qs,e,t);o.layers=this.layers,this.add(o);let l=new Pt(Js,Qs,e,t);l.layers=this.layers,this.add(l);let c=new Pt(Js,Qs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===la)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},va=class extends Xt{constructor(e,t,i,s,r,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:hr,super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Jl=class extends Rt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(lr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===ys?Gt:Wt),this.texture=new va(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Dt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jr(5,5,5),r=new Je({name:"CubemapFromEquirect",uniforms:vr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:Wn});r.uniforms.tEquirect.value=t;let a=new We(s,r),o=t.minFilter;return t.minFilter===Ai&&(t.minFilter=Dt),new jl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},zl=new C,o0=new C,a0=new ht,Ei=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=zl.subVectors(i,t).cross(o0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(zl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||a0.getNormalMatrix(e),s=this.coplanarPoint(zl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ps=new Ci,Wo=new C,ga=class{constructor(e=new Ei,t=new Ei,i=new Ei,s=new Ei,r=new Ei,a=new Ei){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ri){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],f=s[7],p=s[8],g=s[9],x=s[10],m=s[11],d=s[12],y=s[13],v=s[14],_=s[15];if(i[0].setComponents(l-r,f-c,m-p,_-d).normalize(),i[1].setComponents(l+r,f+c,m+p,_+d).normalize(),i[2].setComponents(l+a,f+u,m+g,_+y).normalize(),i[3].setComponents(l-a,f-u,m-g,_-y).normalize(),i[4].setComponents(l-o,f-h,m-x,_-v).normalize(),t===Ri)i[5].setComponents(l+o,f+h,m+x,_+v).normalize();else if(t===la)i[5].setComponents(o,h,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){return ps.center.set(0,0,0),ps.radius=.7071067811865476,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Wo.x=s.normal.x>0?e.max.x:e.min.x,Wo.y=s.normal.y>0?e.max.y:e.min.y,Wo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Wo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function zf(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function l0(n,e){let t=e.isWebGL2,i=new WeakMap;function s(c,u){let h=c.array,f=c.usage,p=h.byteLength,g=n.createBuffer();n.bindBuffer(u,g),n.bufferData(u,h,f),c.onUploadCallback();let x;if(h instanceof Float32Array)x=n.FLOAT;else if(h instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=n.SHORT;else if(h instanceof Uint32Array)x=n.UNSIGNED_INT;else if(h instanceof Int32Array)x=n.INT;else if(h instanceof Int8Array)x=n.BYTE;else if(h instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:p}}function r(c,u,h){let f=u.array,p=u._updateRange,g=u.updateRanges;if(n.bindBuffer(h,c),p.count===-1&&g.length===0&&n.bufferSubData(h,0,f),g.length!==0){for(let x=0,m=g.length;x<m;x++){let d=g[x];t?n.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count):n.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f.subarray(d.start,d.start+d.count))}u.clearUpdateRanges()}p.count!==-1&&(t?n.bufferSubData(h,p.offset*f.BYTES_PER_ELEMENT,f,p.offset,p.count):n.bufferSubData(h,p.offset*f.BYTES_PER_ELEMENT,f.subarray(p.offset,p.offset+p.count)),p.count=-1),u.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);u&&(n.deleteBuffer(u.buffer),i.delete(c))}function l(c,u){if(c.isGLBufferAttribute){let f=i.get(c);(!f||f.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);if(h===void 0)i.set(c,s(c,u));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,c,u),h.version=c.version}}return{get:a,remove:o,update:l}}var zt=class n extends tt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,f=t/l,p=[],g=[],x=[],m=[];for(let d=0;d<u;d++){let y=d*f-a;for(let v=0;v<c;v++){let _=v*h-r;g.push(_,-y,0),x.push(0,0,1),m.push(v/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<o;y++){let v=y+c*d,_=y+c*(d+1),T=y+1+c*(d+1),A=y+1+c*d;p.push(v,_,A),p.push(_,T,A)}this.setIndex(p),this.setAttribute("position",new Te(g,3)),this.setAttribute("normal",new Te(x,3)),this.setAttribute("uv",new Te(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},c0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,u0=`#ifdef USE_ALPHAHASH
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
#endif`,h0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,f0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,d0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,p0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,m0=`#ifdef USE_AOMAP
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
#endif`,v0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g0=`#ifdef USE_BATCHING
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
#endif`,x0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,y0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,w0=`#ifdef USE_IRIDESCENCE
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
#endif`,b0=`#ifdef USE_BUMPMAP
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
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,L0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,I0=`#define PI 3.141592653589793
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
} // validated`,D0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,U0=`vec3 transformedNormal = objectNormal;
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
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k0="gl_FragColor = linearToOutputTexel( gl_FragColor );",B0=`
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
}`,H0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,q0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,K0=`#ifdef USE_GRADIENTMAP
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
}`,j0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,J0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Q0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ev=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tv=`uniform bool receiveShadow;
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
#endif`,nv=`#ifdef USE_ENVMAP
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
#endif`,iv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,av=`PhysicalMaterial material;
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
#endif`,lv=`struct PhysicalMaterial {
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
}`,cv=`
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
#endif`,uv=`#if defined( RE_IndirectDiffuse )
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
#endif`,hv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fv=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dv=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,mv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,vv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yv=`#if defined( USE_POINTS_UV )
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
#endif`,_v=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wv=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bv=`#ifdef USE_MORPHNORMALS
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
#endif`,Ev=`#ifdef USE_MORPHTARGETS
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
#endif`,Sv=`#ifdef USE_MORPHTARGETS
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
#endif`,Tv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Av=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lv=`#ifdef USE_NORMALMAP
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
#endif`,Iv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Uv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ov=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yv=`float getShadowMask() {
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
}`,Zv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$v=`#ifdef USE_SKINNING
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
#endif`,Kv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jv=`#ifdef USE_SKINNING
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
#endif`,Jv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ng=`#ifdef USE_TRANSMISSION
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
#endif`,ig=`#ifdef USE_TRANSMISSION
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cg=`uniform sampler2D t2D;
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`#include <common>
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
}`,mg=`#if DEPTH_PACKING == 3200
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
}`,vg=`#define DISTANCE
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
}`,gg=`#define DISTANCE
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_g=`uniform float scale;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,wg=`#include <common>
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
}`,bg=`uniform vec3 diffuse;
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
}`,Eg=`#define LAMBERT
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
}`,Sg=`#define LAMBERT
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
}`,Tg=`#define MATCAP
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
}`,Ag=`#define MATCAP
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
}`,Rg=`#define NORMAL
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
}`,Cg=`#define NORMAL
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
}`,Pg=`#define PHONG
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
}`,Lg=`#define PHONG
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
}`,Ig=`#define STANDARD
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
}`,Dg=`#define STANDARD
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
}`,Ug=`#define TOON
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
}`,zg=`#define TOON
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
}`,Fg=`uniform float size;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Og=`#include <common>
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
}`,kg=`uniform vec3 color;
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
}`,Bg=`uniform float rotation;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:c0,alphahash_pars_fragment:u0,alphamap_fragment:h0,alphamap_pars_fragment:f0,alphatest_fragment:d0,alphatest_pars_fragment:p0,aomap_fragment:m0,aomap_pars_fragment:v0,batching_pars_vertex:g0,batching_vertex:x0,begin_vertex:y0,beginnormal_vertex:_0,bsdfs:M0,iridescence_fragment:w0,bumpmap_pars_fragment:b0,clipping_planes_fragment:E0,clipping_planes_pars_fragment:S0,clipping_planes_pars_vertex:T0,clipping_planes_vertex:A0,color_fragment:R0,color_pars_fragment:C0,color_pars_vertex:P0,color_vertex:L0,common:I0,cube_uv_reflection_fragment:D0,defaultnormal_vertex:U0,displacementmap_pars_vertex:z0,displacementmap_vertex:F0,emissivemap_fragment:N0,emissivemap_pars_fragment:O0,colorspace_fragment:k0,colorspace_pars_fragment:B0,envmap_fragment:H0,envmap_common_pars_fragment:V0,envmap_pars_fragment:G0,envmap_pars_vertex:W0,envmap_physical_pars_fragment:nv,envmap_vertex:q0,fog_vertex:X0,fog_pars_vertex:Y0,fog_fragment:Z0,fog_pars_fragment:$0,gradientmap_pars_fragment:K0,lightmap_fragment:j0,lightmap_pars_fragment:J0,lights_lambert_fragment:Q0,lights_lambert_pars_fragment:ev,lights_pars_begin:tv,lights_toon_fragment:iv,lights_toon_pars_fragment:sv,lights_phong_fragment:rv,lights_phong_pars_fragment:ov,lights_physical_fragment:av,lights_physical_pars_fragment:lv,lights_fragment_begin:cv,lights_fragment_maps:uv,lights_fragment_end:hv,logdepthbuf_fragment:fv,logdepthbuf_pars_fragment:dv,logdepthbuf_pars_vertex:pv,logdepthbuf_vertex:mv,map_fragment:vv,map_pars_fragment:gv,map_particle_fragment:xv,map_particle_pars_fragment:yv,metalnessmap_fragment:_v,metalnessmap_pars_fragment:Mv,morphcolor_vertex:wv,morphnormal_vertex:bv,morphtarget_pars_vertex:Ev,morphtarget_vertex:Sv,normal_fragment_begin:Tv,normal_fragment_maps:Av,normal_pars_fragment:Rv,normal_pars_vertex:Cv,normal_vertex:Pv,normalmap_pars_fragment:Lv,clearcoat_normal_fragment_begin:Iv,clearcoat_normal_fragment_maps:Dv,clearcoat_pars_fragment:Uv,iridescence_pars_fragment:zv,opaque_fragment:Fv,packing:Nv,premultiplied_alpha_fragment:Ov,project_vertex:kv,dithering_fragment:Bv,dithering_pars_fragment:Hv,roughnessmap_fragment:Vv,roughnessmap_pars_fragment:Gv,shadowmap_pars_fragment:Wv,shadowmap_pars_vertex:qv,shadowmap_vertex:Xv,shadowmask_pars_fragment:Yv,skinbase_vertex:Zv,skinning_pars_vertex:$v,skinning_vertex:Kv,skinnormal_vertex:jv,specularmap_fragment:Jv,specularmap_pars_fragment:Qv,tonemapping_fragment:eg,tonemapping_pars_fragment:tg,transmission_fragment:ng,transmission_pars_fragment:ig,uv_pars_fragment:sg,uv_pars_vertex:rg,uv_vertex:og,worldpos_vertex:ag,background_vert:lg,background_frag:cg,backgroundCube_vert:ug,backgroundCube_frag:hg,cube_vert:fg,cube_frag:dg,depth_vert:pg,depth_frag:mg,distanceRGBA_vert:vg,distanceRGBA_frag:gg,equirect_vert:xg,equirect_frag:yg,linedashed_vert:_g,linedashed_frag:Mg,meshbasic_vert:wg,meshbasic_frag:bg,meshlambert_vert:Eg,meshlambert_frag:Sg,meshmatcap_vert:Tg,meshmatcap_frag:Ag,meshnormal_vert:Rg,meshnormal_frag:Cg,meshphong_vert:Pg,meshphong_frag:Lg,meshphysical_vert:Ig,meshphysical_frag:Dg,meshtoon_vert:Ug,meshtoon_frag:zg,points_vert:Fg,points_frag:Ng,shadow_vert:Og,shadow_frag:kg,sprite_vert:Bg,sprite_frag:Hg},De={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},ii={basic:{uniforms:pn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:pn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new He(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:pn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:pn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:pn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new He(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:pn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:pn([De.points,De.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:pn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:pn([De.common,De.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:pn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:pn([De.sprite,De.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:pn([De.common,De.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:pn([De.lights,De.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};ii.physical={uniforms:pn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var qo={r:0,b:0,g:0};function Vg(n,e,t,i,s,r,a){let o=new He(0),l=r===!0?0:1,c,u,h=null,f=0,p=null;function g(m,d){let y=!1,v=d.isScene===!0?d.background:null;v&&v.isTexture&&(v=(d.backgroundBlurriness>0?t:e).get(v)),v===null?x(o,l):v&&v.isColor&&(x(v,1),y=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Pa)?(u===void 0&&(u=new We(new jr(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:vr(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,A,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,u.material.toneMapped=wt.getTransfer(v.colorSpace)!==Tt,(h!==v||f!==v.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=v,f=v.version,p=n.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new We(new zt(2,2),new Je({name:"BackgroundMaterial",uniforms:vr(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,c.material.toneMapped=wt.getTransfer(v.colorSpace)!==Tt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,p=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function x(m,d){m.getRGB(qo,Uf(n)),i.buffers.color.setClear(qo.r,qo.g,qo.b,d,a)}return{getClearColor:function(){return o},setClearColor:function(m,d=1){o.set(m),l=d,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,x(o,l)},render:g}}function Gg(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=m(null),c=l,u=!1;function h(U,O,Y,K,$){let Q=!1;if(a){let se=x(K,Y,O);c!==se&&(c=se,p(c.object)),Q=d(U,K,Y,$),Q&&y(U,K,Y,$)}else{let se=O.wireframe===!0;(c.geometry!==K.id||c.program!==Y.id||c.wireframe!==se)&&(c.geometry=K.id,c.program=Y.id,c.wireframe=se,Q=!0)}$!==null&&t.update($,n.ELEMENT_ARRAY_BUFFER),(Q||u)&&(u=!1,P(U,O,Y,K),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function f(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function p(U){return i.isWebGL2?n.bindVertexArray(U):r.bindVertexArrayOES(U)}function g(U){return i.isWebGL2?n.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function x(U,O,Y){let K=Y.wireframe===!0,$=o[U.id];$===void 0&&($={},o[U.id]=$);let Q=$[O.id];Q===void 0&&(Q={},$[O.id]=Q);let se=Q[K];return se===void 0&&(se=m(f()),Q[K]=se),se}function m(U){let O=[],Y=[],K=[];for(let $=0;$<s;$++)O[$]=0,Y[$]=0,K[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:Y,attributeDivisors:K,object:U,attributes:{},index:null}}function d(U,O,Y,K){let $=c.attributes,Q=O.attributes,se=0,ne=Y.getAttributes();for(let ce in ne)if(ne[ce].location>=0){let k=$[ce],z=Q[ce];if(z===void 0&&(ce==="instanceMatrix"&&U.instanceMatrix&&(z=U.instanceMatrix),ce==="instanceColor"&&U.instanceColor&&(z=U.instanceColor)),k===void 0||k.attribute!==z||z&&k.data!==z.data)return!0;se++}return c.attributesNum!==se||c.index!==K}function y(U,O,Y,K){let $={},Q=O.attributes,se=0,ne=Y.getAttributes();for(let ce in ne)if(ne[ce].location>=0){let k=Q[ce];k===void 0&&(ce==="instanceMatrix"&&U.instanceMatrix&&(k=U.instanceMatrix),ce==="instanceColor"&&U.instanceColor&&(k=U.instanceColor));let z={};z.attribute=k,k&&k.data&&(z.data=k.data),$[ce]=z,se++}c.attributes=$,c.attributesNum=se,c.index=K}function v(){let U=c.newAttributes;for(let O=0,Y=U.length;O<Y;O++)U[O]=0}function _(U){T(U,0)}function T(U,O){let Y=c.newAttributes,K=c.enabledAttributes,$=c.attributeDivisors;Y[U]=1,K[U]===0&&(n.enableVertexAttribArray(U),K[U]=1),$[U]!==O&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,O),$[U]=O)}function A(){let U=c.newAttributes,O=c.enabledAttributes;for(let Y=0,K=O.length;Y<K;Y++)O[Y]!==U[Y]&&(n.disableVertexAttribArray(Y),O[Y]=0)}function S(U,O,Y,K,$,Q,se){se===!0?n.vertexAttribIPointer(U,O,Y,$,Q):n.vertexAttribPointer(U,O,Y,K,$,Q)}function P(U,O,Y,K){if(i.isWebGL2===!1&&(U.isInstancedMesh||K.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();let $=K.attributes,Q=Y.getAttributes(),se=O.defaultAttributeValues;for(let ne in Q){let ce=Q[ne];if(ce.location>=0){let ge=$[ne];if(ge===void 0&&(ne==="instanceMatrix"&&U.instanceMatrix&&(ge=U.instanceMatrix),ne==="instanceColor"&&U.instanceColor&&(ge=U.instanceColor)),ge!==void 0){let k=ge.normalized,z=ge.itemSize,B=t.get(ge);if(B===void 0)continue;let G=B.buffer,ee=B.type,J=B.bytesPerElement,fe=i.isWebGL2===!0&&(ee===n.INT||ee===n.UNSIGNED_INT||ge.gpuType===wf);if(ge.isInterleavedBufferAttribute){let ue=ge.data,M=ue.stride,H=ge.offset;if(ue.isInstancedInterleavedBuffer){for(let I=0;I<ce.locationSize;I++)T(ce.location+I,ue.meshPerAttribute);U.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let I=0;I<ce.locationSize;I++)_(ce.location+I);n.bindBuffer(n.ARRAY_BUFFER,G);for(let I=0;I<ce.locationSize;I++)S(ce.location+I,z/ce.locationSize,ee,k,M*J,(H+z/ce.locationSize*I)*J,fe)}else{if(ge.isInstancedBufferAttribute){for(let ue=0;ue<ce.locationSize;ue++)T(ce.location+ue,ge.meshPerAttribute);U.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let ue=0;ue<ce.locationSize;ue++)_(ce.location+ue);n.bindBuffer(n.ARRAY_BUFFER,G);for(let ue=0;ue<ce.locationSize;ue++)S(ce.location+ue,z/ce.locationSize,ee,k,z*J,z/ce.locationSize*ue*J,fe)}}else if(se!==void 0){let k=se[ne];if(k!==void 0)switch(k.length){case 2:n.vertexAttrib2fv(ce.location,k);break;case 3:n.vertexAttrib3fv(ce.location,k);break;case 4:n.vertexAttrib4fv(ce.location,k);break;default:n.vertexAttrib1fv(ce.location,k)}}}}A()}function Z(){N();for(let U in o){let O=o[U];for(let Y in O){let K=O[Y];for(let $ in K)g(K[$].object),delete K[$];delete O[Y]}delete o[U]}}function w(U){if(o[U.id]===void 0)return;let O=o[U.id];for(let Y in O){let K=O[Y];for(let $ in K)g(K[$].object),delete K[$];delete O[Y]}delete o[U.id]}function R(U){for(let O in o){let Y=o[O];if(Y[U.id]===void 0)continue;let K=Y[U.id];for(let $ in K)g(K[$].object),delete K[$];delete Y[U.id]}}function N(){q(),u=!0,c!==l&&(c=l,p(c.object))}function q(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:N,resetDefaultState:q,dispose:Z,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:_,disableUnusedAttributes:A}}function Wg(n,e,t,i){let s=i.isWebGL2,r;function a(u){r=u}function o(u,h){n.drawArrays(r,u,h),t.update(h,r,1)}function l(u,h,f){if(f===0)return;let p,g;if(s)p=n,g="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](r,u,h,f),t.update(h,r,f)}function c(u,h,f){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<f;g++)this.render(u[g],h[g]);else{p.multiDrawArraysWEBGL(r,u,0,h,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x];t.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function qg(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),d=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=f>0,_=a||e.has("OES_texture_float"),T=v&&_,A=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:d,maxFragmentUniforms:y,vertexTextures:v,floatFragmentTextures:_,floatVertexTextures:T,maxSamples:A}}function Xg(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Ei,o=new ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||i!==0||s;return s=f,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,d=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let y=r?0:i,v=y*4,_=d.clippingState||null;l.value=_,_=u(g,f,v,p);for(let T=0;T!==v;++T)_[T]=t[T];d.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,p,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=p+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let v=0,_=p;v!==x;++v,_+=4)a.copy(h[v]).applyMatrix4(y,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Yg(n){let e=new WeakMap;function t(a,o){return o===ql?a.mapping=hr:o===Xl&&(a.mapping=fr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===ql||o===Xl)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Jl(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Jr=class extends oi{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},sr=4,Nh=[.125,.215,.35,.446,.526,.582],vs=20,Fl=new Jr,Oh=new He,Nl=null,Ol=0,kl=0,ms=(1+Math.sqrt(5))/2,er=1/ms,kh=[new C(1,1,1),new C(-1,1,1),new C(1,1,-1),new C(-1,1,-1),new C(0,ms,er),new C(0,ms,-er),new C(er,0,ms),new C(-er,0,ms),new C(ms,er,0),new C(-ms,er,0)],xa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Nl=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),kl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Nl,Ol,kl),e.scissorTest=!1,Xo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===hr||e.mapping===fr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Nl=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),kl=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Dt,minFilter:Dt,generateMipmaps:!1,type:sn,format:Gn,colorSpace:Xn,depthBuffer:!1},s=Bh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bh(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zg(r)),this._blurMaterial=$g(r,e,t)}return s}_compileMaterial(e){let t=new We(this._lodPlanes[0],e);this._renderer.compile(t,Fl)}_sceneToCubeUV(e,t,i,s){let o=new Pt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Oh),u.toneMapping=si,u.autoClear=!1;let p=new mr({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),g=new We(new jr,p),x=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,x=!0):(p.color.copy(Oh),x=!0);for(let d=0;d<6;d++){let y=d%3;y===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):y===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let v=this._cubeSize;Xo(s,y*v,d>2?v:0,v,v),u.setRenderTarget(s),x&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===hr||e.mapping===fr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new We(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Xo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Fl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=kh[(s-1)%kh.length];this._blur(e,s-1,s,r,a)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new We(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*vs-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):vs;m>vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vs}`);let d=[],y=0;for(let S=0;S<vs;++S){let P=S/x,Z=Math.exp(-P*P/2);d.push(Z),S===0?y+=Z:S<m&&(y+=2*Z)}for(let S=0;S<d.length;S++)d[S]=d[S]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-i;let _=this._sizeLods[s],T=3*_*(s>v-sr?s-v+sr:0),A=4*(this._cubeSize-_);Xo(t,T,A,3*_,2*_),l.setRenderTarget(t),l.render(h,Fl)}};function Zg(n){let e=[],t=[],i=[],s=n,r=n-sr+1+Nh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-sr?l=Nh[a-n+sr-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,x=3,m=2,d=1,y=new Float32Array(x*g*p),v=new Float32Array(m*g*p),_=new Float32Array(d*g*p);for(let A=0;A<p;A++){let S=A%3*2/3-1,P=A>2?0:-1,Z=[S,P,0,S+2/3,P,0,S+2/3,P+1,0,S,P,0,S+2/3,P+1,0,S,P+1,0];y.set(Z,x*g*A),v.set(f,m*g*A);let w=[A,A,A,A,A,A];_.set(w,d*g*A)}let T=new tt;T.setAttribute("position",new qt(y,x)),T.setAttribute("uv",new qt(v,m)),T.setAttribute("faceIndex",new qt(_,d)),e.push(T),s>sr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Bh(n,e,t){let i=new Rt(n,e,t);return i.texture.mapping=Pa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Xo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function $g(n,e,t){let i=new Float32Array(vs),s=new C(0,1,0);return new Je({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bc(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Hh(){return new Je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bc(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Vh(){return new Je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Bc(){return`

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
	`}function Kg(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===ql||l===Xl,u=l===hr||l===fr;if(c||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let h=e.get(o);return t===null&&(t=new xa(n)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),e.set(o,h),h.texture}else{if(e.has(o))return e.get(o).texture;{let h=o.image;if(c&&h&&h.height>0||u&&h&&s(h)){t===null&&(t=new xa(n));let f=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function jg(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Jg(n,e,t,i){let s={},r=new WeakMap;function a(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,d=x.length;m<d;m++)e.remove(x[m])}f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let g in f)e.update(f[g],n.ARRAY_BUFFER);let p=h.morphAttributes;for(let g in p){let x=p[g];for(let m=0,d=x.length;m<d;m++)e.update(x[m],n.ARRAY_BUFFER)}}function c(h){let f=[],p=h.index,g=h.attributes.position,x=0;if(p!==null){let y=p.array;x=p.version;for(let v=0,_=y.length;v<_;v+=3){let T=y[v+0],A=y[v+1],S=y[v+2];f.push(T,A,A,S,S,T)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let T=v+0,A=v+1,S=v+2;f.push(T,A,A,S,S,T)}}else return;let m=new(If(f)?ma:pa)(f,1);m.version=x;let d=r.get(h);d&&e.remove(d),r.set(h,m)}function u(h){let f=r.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function Qg(n,e,t,i){let s=i.isWebGL2,r;function a(p){r=p}let o,l;function c(p){o=p.type,l=p.bytesPerElement}function u(p,g){n.drawElements(r,g,o,p*l),t.update(g,r,1)}function h(p,g,x){if(x===0)return;let m,d;if(s)m=n,d="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[d](r,g,o,p*l,x),t.update(g,r,x)}function f(p,g,x){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<x;d++)this.render(p[d]/l,g[d]);else{m.multiDrawElementsWEBGL(r,g,0,o,p,0,x);let d=0;for(let y=0;y<x;y++)d+=g[y];t.update(d,r,1)}}this.setMode=a,this.setIndex=c,this.render=u,this.renderInstances=h,this.renderMultiDraw=f}function e1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function t1(n,e){return n[0]-e[0]}function n1(n,e){return Math.abs(e[1])-Math.abs(n[1])}function i1(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,a=new et,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,u,h){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let p=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=p!==void 0?p.length:0,x=r.get(u);if(x===void 0||x.count!==g){let U=function(){N.dispose(),r.delete(u),u.removeEventListener("dispose",U)};x!==void 0&&x.texture.dispose();let y=u.morphAttributes.position!==void 0,v=u.morphAttributes.normal!==void 0,_=u.morphAttributes.color!==void 0,T=u.morphAttributes.position||[],A=u.morphAttributes.normal||[],S=u.morphAttributes.color||[],P=0;y===!0&&(P=1),v===!0&&(P=2),_===!0&&(P=3);let Z=u.attributes.position.count*P,w=1;Z>e.maxTextureSize&&(w=Math.ceil(Z/e.maxTextureSize),Z=e.maxTextureSize);let R=new Float32Array(Z*w*4*g),N=new da(R,Z,w,g);N.type=Ti,N.needsUpdate=!0;let q=P*4;for(let O=0;O<g;O++){let Y=T[O],K=A[O],$=S[O],Q=Z*w*4*O;for(let se=0;se<Y.count;se++){let ne=se*q;y===!0&&(a.fromBufferAttribute(Y,se),R[Q+ne+0]=a.x,R[Q+ne+1]=a.y,R[Q+ne+2]=a.z,R[Q+ne+3]=0),v===!0&&(a.fromBufferAttribute(K,se),R[Q+ne+4]=a.x,R[Q+ne+5]=a.y,R[Q+ne+6]=a.z,R[Q+ne+7]=0),_===!0&&(a.fromBufferAttribute($,se),R[Q+ne+8]=a.x,R[Q+ne+9]=a.y,R[Q+ne+10]=a.z,R[Q+ne+11]=$.itemSize===4?a.w:1)}}x={count:g,texture:N,size:new be(Z,w)},r.set(u,x),u.addEventListener("dispose",U)}let m=0;for(let y=0;y<f.length;y++)m+=f[y];let d=u.morphTargetsRelative?1:1-m;h.getUniforms().setValue(n,"morphTargetBaseInfluence",d),h.getUniforms().setValue(n,"morphTargetInfluences",f),h.getUniforms().setValue(n,"morphTargetsTexture",x.texture,t),h.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{let p=f===void 0?0:f.length,g=i[u.id];if(g===void 0||g.length!==p){g=[];for(let v=0;v<p;v++)g[v]=[v,0];i[u.id]=g}for(let v=0;v<p;v++){let _=g[v];_[0]=v,_[1]=f[v]}g.sort(n1);for(let v=0;v<8;v++)v<p&&g[v][1]?(o[v][0]=g[v][0],o[v][1]=g[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(t1);let x=u.morphAttributes.position,m=u.morphAttributes.normal,d=0;for(let v=0;v<8;v++){let _=o[v],T=_[0],A=_[1];T!==Number.MAX_SAFE_INTEGER&&A?(x&&u.getAttribute("morphTarget"+v)!==x[T]&&u.setAttribute("morphTarget"+v,x[T]),m&&u.getAttribute("morphNormal"+v)!==m[T]&&u.setAttribute("morphNormal"+v,m[T]),s[v]=A,d+=A):(x&&u.hasAttribute("morphTarget"+v)===!0&&u.deleteAttribute("morphTarget"+v),m&&u.hasAttribute("morphNormal"+v)===!0&&u.deleteAttribute("morphNormal"+v),s[v]=0)}let y=u.morphTargetsRelative?1:1-d;h.getUniforms().setValue(n,"morphTargetBaseInfluence",y),h.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function s1(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var ya=class extends Xt{constructor(e,t,i,s,r,a,o,l,c,u){if(u=u!==void 0?u:xs,u!==xs&&u!==dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===xs&&(i=Zi),i===void 0&&u===dr&&(i=gs),super(null,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:nn,this.minFilter=l!==void 0?l:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ff=new Xt,Nf=new ya(1,1);Nf.compareFunction=Pf;var Of=new da,kf=new Kl,Bf=new va,Gh=[],Wh=[],qh=new Float32Array(16),Xh=new Float32Array(9),Yh=new Float32Array(4);function br(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Gh[s];if(r===void 0&&(r=new Float32Array(s),Gh[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Yt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ia(n,e){let t=Wh[e];t===void 0&&(t=new Int32Array(e),Wh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function r1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function o1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2fv(this.addr,e),Zt(t,e)}}function a1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;n.uniform3fv(this.addr,e),Zt(t,e)}}function l1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4fv(this.addr,e),Zt(t,e)}}function c1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,i))return;Yh.set(i),n.uniformMatrix2fv(this.addr,!1,Yh),Zt(t,i)}}function u1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,i))return;Xh.set(i),n.uniformMatrix3fv(this.addr,!1,Xh),Zt(t,i)}}function h1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,i))return;qh.set(i),n.uniformMatrix4fv(this.addr,!1,qh),Zt(t,i)}}function f1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function d1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2iv(this.addr,e),Zt(t,e)}}function p1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3iv(this.addr,e),Zt(t,e)}}function m1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4iv(this.addr,e),Zt(t,e)}}function v1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function g1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2uiv(this.addr,e),Zt(t,e)}}function x1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3uiv(this.addr,e),Zt(t,e)}}function y1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4uiv(this.addr,e),Zt(t,e)}}function _1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Nf:Ff;t.setTexture2D(e||r,s)}function M1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||kf,s)}function w1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Bf,s)}function b1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Of,s)}function E1(n){switch(n){case 5126:return r1;case 35664:return o1;case 35665:return a1;case 35666:return l1;case 35674:return c1;case 35675:return u1;case 35676:return h1;case 5124:case 35670:return f1;case 35667:case 35671:return d1;case 35668:case 35672:return p1;case 35669:case 35673:return m1;case 5125:return v1;case 36294:return g1;case 36295:return x1;case 36296:return y1;case 35678:case 36198:case 36298:case 36306:case 35682:return _1;case 35679:case 36299:case 36307:return M1;case 35680:case 36300:case 36308:case 36293:return w1;case 36289:case 36303:case 36311:case 36292:return b1}}function S1(n,e){n.uniform1fv(this.addr,e)}function T1(n,e){let t=br(e,this.size,2);n.uniform2fv(this.addr,t)}function A1(n,e){let t=br(e,this.size,3);n.uniform3fv(this.addr,t)}function R1(n,e){let t=br(e,this.size,4);n.uniform4fv(this.addr,t)}function C1(n,e){let t=br(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function P1(n,e){let t=br(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function L1(n,e){let t=br(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function I1(n,e){n.uniform1iv(this.addr,e)}function D1(n,e){n.uniform2iv(this.addr,e)}function U1(n,e){n.uniform3iv(this.addr,e)}function z1(n,e){n.uniform4iv(this.addr,e)}function F1(n,e){n.uniform1uiv(this.addr,e)}function N1(n,e){n.uniform2uiv(this.addr,e)}function O1(n,e){n.uniform3uiv(this.addr,e)}function k1(n,e){n.uniform4uiv(this.addr,e)}function B1(n,e,t){let i=this.cache,s=e.length,r=Ia(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Ff,r[a])}function H1(n,e,t){let i=this.cache,s=e.length,r=Ia(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||kf,r[a])}function V1(n,e,t){let i=this.cache,s=e.length,r=Ia(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Bf,r[a])}function G1(n,e,t){let i=this.cache,s=e.length,r=Ia(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Of,r[a])}function W1(n){switch(n){case 5126:return S1;case 35664:return T1;case 35665:return A1;case 35666:return R1;case 35674:return C1;case 35675:return P1;case 35676:return L1;case 5124:case 35670:return I1;case 35667:case 35671:return D1;case 35668:case 35672:return U1;case 35669:case 35673:return z1;case 5125:return F1;case 36294:return N1;case 36295:return O1;case 36296:return k1;case 35678:case 36198:case 36298:case 36306:case 35682:return B1;case 35679:case 36299:case 36307:return H1;case 35680:case 36300:case 36308:case 36293:return V1;case 36289:case 36303:case 36311:case 36292:return G1}}var Ql=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=E1(t.type)}},ec=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=W1(t.type)}},tc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Bl=/(\w+)(\])?(\[|\.)?/g;function Zh(n,e){n.seq.push(e),n.map[e.id]=e}function q1(n,e,t){let i=n.name,s=i.length;for(Bl.lastIndex=0;;){let r=Bl.exec(i),a=Bl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Zh(t,c===void 0?new Ql(o,n,e):new ec(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new tc(o),Zh(t,h)),t=h}}}var ur=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);q1(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function $h(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var X1=37297,Y1=0;function Z1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function $1(n){let e=wt.getPrimaries(wt.workingColorSpace),t=wt.getPrimaries(n),i;switch(e===t?i="":e===aa&&t===oa?i="LinearDisplayP3ToLinearSRGB":e===oa&&t===aa&&(i="LinearSRGBToLinearDisplayP3"),n){case Xn:case La:return[i,"LinearTransferOETF"];case Gt:case Nc:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Kh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Z1(n.getShaderSource(e),a)}else return s}function K1(n,e){let t=$1(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function j1(n,e){let t;switch(e){case nm:t="Linear";break;case im:t="Reinhard";break;case sm:t="OptimizedCineon";break;case rm:t="ACESFilmic";break;case am:t="AgX";break;case om:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function J1(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.alphaToCoverage||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(rr).join(`
`)}function Q1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function ex(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function tx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function rr(n){return n!==""}function jh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Jh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function nc(n){return n.replace(nx,sx)}var ix=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function sx(n,e){let t=at[e];if(t===void 0){let i=ix.get(e);if(i!==void 0)t=at[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return nc(t)}var rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qh(n){return n.replace(rx,ox)}function ox(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ef(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function ax(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===yf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===zp?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===bi&&(e="SHADOWMAP_TYPE_VSM"),e}function lx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case hr:case fr:e="ENVMAP_TYPE_CUBE";break;case Pa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function cx(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===fr&&(e="ENVMAP_MODE_REFRACTION"),e}function ux(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case _f:e="ENVMAP_BLENDING_MULTIPLY";break;case em:e="ENVMAP_BLENDING_MIX";break;case tm:e="ENVMAP_BLENDING_ADD";break}return e}function hx(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function fx(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=ax(t),c=lx(t),u=cx(t),h=ux(t),f=hx(t),p=t.isWebGL2?"":J1(t),g=Q1(t),x=ex(r),m=s.createProgram(),d,y,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(rr).join(`
`),d.length>0&&(d+=`
`),y=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(rr).join(`
`),y.length>0&&(y+=`
`)):(d=[ef(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),y=[p,ef(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?at.tonemapping_pars_fragment:"",t.toneMapping!==si?j1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,K1("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rr).join(`
`)),a=nc(a),a=jh(a,t),a=Jh(a,t),o=nc(o),o=jh(o,t),o=Jh(o,t),a=Qh(a),o=Qh(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,d=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let _=v+d+a,T=v+y+o,A=$h(s,s.VERTEX_SHADER,_),S=$h(s,s.FRAGMENT_SHADER,T);s.attachShader(m,A),s.attachShader(m,S),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function P(N){if(n.debug.checkShaderErrors){let q=s.getProgramInfoLog(m).trim(),U=s.getShaderInfoLog(A).trim(),O=s.getShaderInfoLog(S).trim(),Y=!0,K=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,A,S);else{let $=Kh(s,A,"vertex"),Q=Kh(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+q+`
`+$+`
`+Q)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(U===""||O==="")&&(K=!1);K&&(N.diagnostics={runnable:Y,programLog:q,vertexShader:{log:U,prefix:d},fragmentShader:{log:O,prefix:y}})}s.deleteShader(A),s.deleteShader(S),Z=new ur(s,m),w=tx(s,m)}let Z;this.getUniforms=function(){return Z===void 0&&P(this),Z};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,X1)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Y1++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=S,this}var dx=0,ic=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new sc(e),t.set(e,i)),i}},sc=class{constructor(e){this.id=dx++,this.code=e,this.usedTimes=0}};function px(n,e,t,i,s,r,a){let o=new Kr,l=new ic,c=new Set,u=[],h=s.isWebGL2,f=s.logarithmicDepthBuffer,p=s.vertexTextures,g=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(w){return c.add(w),w===0?"uv":`uv${w}`}function d(w,R,N,q,U){let O=q.fog,Y=U.geometry,K=w.isMeshStandardMaterial?q.environment:null,$=(w.isMeshStandardMaterial?t:e).get(w.envMap||K),Q=$&&$.mapping===Pa?$.image.height:null,se=x[w.type];w.precision!==null&&(g=s.getMaxPrecision(w.precision),g!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",g,"instead."));let ne=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ce=ne!==void 0?ne.length:0,ge=0;Y.morphAttributes.position!==void 0&&(ge=1),Y.morphAttributes.normal!==void 0&&(ge=2),Y.morphAttributes.color!==void 0&&(ge=3);let k,z,B,G;if(se){let _t=ii[se];k=_t.vertexShader,z=_t.fragmentShader}else k=w.vertexShader,z=w.fragmentShader,l.update(w),B=l.getVertexShaderID(w),G=l.getFragmentShaderID(w);let ee=n.getRenderTarget(),J=U.isInstancedMesh===!0,fe=U.isBatchedMesh===!0,ue=!!w.map,M=!!w.matcap,H=!!$,I=!!w.aoMap,D=!!w.lightMap,L=!!w.bumpMap,X=!!w.normalMap,j=!!w.displacementMap,b=!!w.emissiveMap,E=!!w.metalnessMap,V=!!w.roughnessMap,ie=w.anisotropy>0,re=w.clearcoat>0,oe=w.iridescence>0,Ee=w.sheen>0,Me=w.transmission>0,Pe=ie&&!!w.anisotropyMap,Ue=re&&!!w.clearcoatMap,Le=re&&!!w.clearcoatNormalMap,te=re&&!!w.clearcoatRoughnessMap,me=oe&&!!w.iridescenceMap,Ce=oe&&!!w.iridescenceThicknessMap,le=Ee&&!!w.sheenColorMap,xe=Ee&&!!w.sheenRoughnessMap,we=!!w.specularMap,Oe=!!w.specularColorMap,Ie=!!w.specularIntensityMap,Fe=Me&&!!w.transmissionMap,Ve=Me&&!!w.thicknessMap,Xe=!!w.gradientMap,W=!!w.alphaMap,Ae=w.alphaTest>0,Re=!!w.alphaHash,Ge=!!w.extensions,ke=si;w.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(ke=n.toneMapping);let ct={isWebGL2:h,shaderID:se,shaderType:w.type,shaderName:w.name,vertexShader:k,fragmentShader:z,defines:w.defines,customVertexShaderID:B,customFragmentShaderID:G,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:g,batching:fe,instancing:J,instancingColor:J&&U.instanceColor!==null,supportsVertexTextures:p,outputColorSpace:ee===null?n.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Xn,alphaToCoverage:!!w.alphaToCoverage,map:ue,matcap:M,envMap:H,envMapMode:H&&$.mapping,envMapCubeUVHeight:Q,aoMap:I,lightMap:D,bumpMap:L,normalMap:X,displacementMap:p&&j,emissiveMap:b,normalMapObjectSpace:X&&w.normalMapType===ym,normalMapTangentSpace:X&&w.normalMapType===xm,metalnessMap:E,roughnessMap:V,anisotropy:ie,anisotropyMap:Pe,clearcoat:re,clearcoatMap:Ue,clearcoatNormalMap:Le,clearcoatRoughnessMap:te,iridescence:oe,iridescenceMap:me,iridescenceThicknessMap:Ce,sheen:Ee,sheenColorMap:le,sheenRoughnessMap:xe,specularMap:we,specularColorMap:Oe,specularIntensityMap:Ie,transmission:Me,transmissionMap:Fe,thicknessMap:Ve,gradientMap:Xe,opaque:w.transparent===!1&&w.blending===ar&&w.alphaToCoverage===!1,alphaMap:W,alphaTest:Ae,alphaHash:Re,combine:w.combine,mapUv:ue&&m(w.map.channel),aoMapUv:I&&m(w.aoMap.channel),lightMapUv:D&&m(w.lightMap.channel),bumpMapUv:L&&m(w.bumpMap.channel),normalMapUv:X&&m(w.normalMap.channel),displacementMapUv:j&&m(w.displacementMap.channel),emissiveMapUv:b&&m(w.emissiveMap.channel),metalnessMapUv:E&&m(w.metalnessMap.channel),roughnessMapUv:V&&m(w.roughnessMap.channel),anisotropyMapUv:Pe&&m(w.anisotropyMap.channel),clearcoatMapUv:Ue&&m(w.clearcoatMap.channel),clearcoatNormalMapUv:Le&&m(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&m(w.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&m(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&m(w.iridescenceThicknessMap.channel),sheenColorMapUv:le&&m(w.sheenColorMap.channel),sheenRoughnessMapUv:xe&&m(w.sheenRoughnessMap.channel),specularMapUv:we&&m(w.specularMap.channel),specularColorMapUv:Oe&&m(w.specularColorMap.channel),specularIntensityMapUv:Ie&&m(w.specularIntensityMap.channel),transmissionMapUv:Fe&&m(w.transmissionMap.channel),thicknessMapUv:Ve&&m(w.thicknessMap.channel),alphaMapUv:W&&m(w.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(X||ie),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!Y.attributes.uv&&(ue||W),fog:!!O,useFog:w.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:U.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:ge,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:ke,useLegacyLights:n._useLegacyLights,decodeVideoTexture:ue&&w.map.isVideoTexture===!0&&wt.getTransfer(w.map.colorSpace)===Tt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===rt,flipSided:w.side===un,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionDerivatives:Ge&&w.extensions.derivatives===!0,extensionFragDepth:Ge&&w.extensions.fragDepth===!0,extensionDrawBuffers:Ge&&w.extensions.drawBuffers===!0,extensionShaderTextureLOD:Ge&&w.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Ge&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:Ge&&w.extensions.multiDraw===!0&&i.has("WEBGL_multi_draw"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ct.vertexUv1s=c.has(1),ct.vertexUv2s=c.has(2),ct.vertexUv3s=c.has(3),c.clear(),ct}function y(w){let R=[];if(w.shaderID?R.push(w.shaderID):(R.push(w.customVertexShaderID),R.push(w.customFragmentShaderID)),w.defines!==void 0)for(let N in w.defines)R.push(N),R.push(w.defines[N]);return w.isRawShaderMaterial===!1&&(v(R,w),_(R,w),R.push(n.outputColorSpace)),R.push(w.customProgramCacheKey),R.join()}function v(w,R){w.push(R.precision),w.push(R.outputColorSpace),w.push(R.envMapMode),w.push(R.envMapCubeUVHeight),w.push(R.mapUv),w.push(R.alphaMapUv),w.push(R.lightMapUv),w.push(R.aoMapUv),w.push(R.bumpMapUv),w.push(R.normalMapUv),w.push(R.displacementMapUv),w.push(R.emissiveMapUv),w.push(R.metalnessMapUv),w.push(R.roughnessMapUv),w.push(R.anisotropyMapUv),w.push(R.clearcoatMapUv),w.push(R.clearcoatNormalMapUv),w.push(R.clearcoatRoughnessMapUv),w.push(R.iridescenceMapUv),w.push(R.iridescenceThicknessMapUv),w.push(R.sheenColorMapUv),w.push(R.sheenRoughnessMapUv),w.push(R.specularMapUv),w.push(R.specularColorMapUv),w.push(R.specularIntensityMapUv),w.push(R.transmissionMapUv),w.push(R.thicknessMapUv),w.push(R.combine),w.push(R.fogExp2),w.push(R.sizeAttenuation),w.push(R.morphTargetsCount),w.push(R.morphAttributeCount),w.push(R.numDirLights),w.push(R.numPointLights),w.push(R.numSpotLights),w.push(R.numSpotLightMaps),w.push(R.numHemiLights),w.push(R.numRectAreaLights),w.push(R.numDirLightShadows),w.push(R.numPointLightShadows),w.push(R.numSpotLightShadows),w.push(R.numSpotLightShadowsWithMaps),w.push(R.numLightProbes),w.push(R.shadowMapType),w.push(R.toneMapping),w.push(R.numClippingPlanes),w.push(R.numClipIntersection),w.push(R.depthPacking)}function _(w,R){o.disableAll(),R.isWebGL2&&o.enable(0),R.supportsVertexTextures&&o.enable(1),R.instancing&&o.enable(2),R.instancingColor&&o.enable(3),R.matcap&&o.enable(4),R.envMap&&o.enable(5),R.normalMapObjectSpace&&o.enable(6),R.normalMapTangentSpace&&o.enable(7),R.clearcoat&&o.enable(8),R.iridescence&&o.enable(9),R.alphaTest&&o.enable(10),R.vertexColors&&o.enable(11),R.vertexAlphas&&o.enable(12),R.vertexUv1s&&o.enable(13),R.vertexUv2s&&o.enable(14),R.vertexUv3s&&o.enable(15),R.vertexTangents&&o.enable(16),R.anisotropy&&o.enable(17),R.alphaHash&&o.enable(18),R.batching&&o.enable(19),w.push(o.mask),o.disableAll(),R.fog&&o.enable(0),R.useFog&&o.enable(1),R.flatShading&&o.enable(2),R.logarithmicDepthBuffer&&o.enable(3),R.skinning&&o.enable(4),R.morphTargets&&o.enable(5),R.morphNormals&&o.enable(6),R.morphColors&&o.enable(7),R.premultipliedAlpha&&o.enable(8),R.shadowMapEnabled&&o.enable(9),R.useLegacyLights&&o.enable(10),R.doubleSided&&o.enable(11),R.flipSided&&o.enable(12),R.useDepthPacking&&o.enable(13),R.dithering&&o.enable(14),R.transmission&&o.enable(15),R.sheen&&o.enable(16),R.opaque&&o.enable(17),R.pointsUvs&&o.enable(18),R.decodeVideoTexture&&o.enable(19),R.alphaToCoverage&&o.enable(20),w.push(o.mask)}function T(w){let R=x[w.type],N;if(R){let q=ii[R];N=i0.clone(q.uniforms)}else N=w.uniforms;return N}function A(w,R){let N;for(let q=0,U=u.length;q<U;q++){let O=u[q];if(O.cacheKey===R){N=O,++N.usedTimes;break}}return N===void 0&&(N=new fx(n,R,w,r),u.push(N)),N}function S(w){if(--w.usedTimes===0){let R=u.indexOf(w);u[R]=u[u.length-1],u.pop(),w.destroy()}}function P(w){l.remove(w)}function Z(){l.dispose()}return{getParameters:d,getProgramCacheKey:y,getUniforms:T,acquireProgram:A,releaseProgram:S,releaseShaderCache:P,programs:u,dispose:Z}}function mx(){let n=new WeakMap;function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function t(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function vx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function tf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function nf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h,f,p,g,x,m){let d=n[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},n[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=x,d.group=m),e++,d}function o(h,f,p,g,x,m){let d=a(h,f,p,g,x,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):t.push(d)}function l(h,f,p,g,x,m){let d=a(h,f,p,g,x,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function c(h,f){t.length>1&&t.sort(h||vx),i.length>1&&i.sort(f||tf),s.length>1&&s.sort(f||tf)}function u(){for(let h=e,f=n.length;h<f;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function gx(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new nf,n.set(i,[a])):s>=r.length?(a=new nf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function xx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new He};break;case"SpotLight":t={position:new C,direction:new C,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new C,halfWidth:new C,halfHeight:new C};break}return n[e.id]=t,t}}}function yx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var _x=0;function Mx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function wx(n,e){let t=new xx,i=yx(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new C);let r=new C,a=new ft,o=new ft;function l(u,h){let f=0,p=0,g=0;for(let N=0;N<9;N++)s.probe[N].set(0,0,0);let x=0,m=0,d=0,y=0,v=0,_=0,T=0,A=0,S=0,P=0,Z=0;u.sort(Mx);let w=h===!0?Math.PI:1;for(let N=0,q=u.length;N<q;N++){let U=u[N],O=U.color,Y=U.intensity,K=U.distance,$=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)f+=O.r*Y*w,p+=O.g*Y*w,g+=O.b*Y*w;else if(U.isLightProbe){for(let Q=0;Q<9;Q++)s.probe[Q].addScaledVector(U.sh.coefficients[Q],Y);Z++}else if(U.isDirectionalLight){let Q=t.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity*w),U.castShadow){let se=U.shadow,ne=i.get(U);ne.shadowBias=se.bias,ne.shadowNormalBias=se.normalBias,ne.shadowRadius=se.radius,ne.shadowMapSize=se.mapSize,s.directionalShadow[x]=ne,s.directionalShadowMap[x]=$,s.directionalShadowMatrix[x]=U.shadow.matrix,_++}s.directional[x]=Q,x++}else if(U.isSpotLight){let Q=t.get(U);Q.position.setFromMatrixPosition(U.matrixWorld),Q.color.copy(O).multiplyScalar(Y*w),Q.distance=K,Q.coneCos=Math.cos(U.angle),Q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Q.decay=U.decay,s.spot[d]=Q;let se=U.shadow;if(U.map&&(s.spotLightMap[S]=U.map,S++,se.updateMatrices(U),U.castShadow&&P++),s.spotLightMatrix[d]=se.matrix,U.castShadow){let ne=i.get(U);ne.shadowBias=se.bias,ne.shadowNormalBias=se.normalBias,ne.shadowRadius=se.radius,ne.shadowMapSize=se.mapSize,s.spotShadow[d]=ne,s.spotShadowMap[d]=$,A++}d++}else if(U.isRectAreaLight){let Q=t.get(U);Q.color.copy(O).multiplyScalar(Y),Q.halfWidth.set(U.width*.5,0,0),Q.halfHeight.set(0,U.height*.5,0),s.rectArea[y]=Q,y++}else if(U.isPointLight){let Q=t.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity*w),Q.distance=U.distance,Q.decay=U.decay,U.castShadow){let se=U.shadow,ne=i.get(U);ne.shadowBias=se.bias,ne.shadowNormalBias=se.normalBias,ne.shadowRadius=se.radius,ne.shadowMapSize=se.mapSize,ne.shadowCameraNear=se.camera.near,ne.shadowCameraFar=se.camera.far,s.pointShadow[m]=ne,s.pointShadowMap[m]=$,s.pointShadowMatrix[m]=U.shadow.matrix,T++}s.point[m]=Q,m++}else if(U.isHemisphereLight){let Q=t.get(U);Q.skyColor.copy(U.color).multiplyScalar(Y*w),Q.groundColor.copy(U.groundColor).multiplyScalar(Y*w),s.hemi[v]=Q,v++}}y>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=De.LTC_FLOAT_1,s.rectAreaLTC2=De.LTC_FLOAT_2):(s.rectAreaLTC1=De.LTC_HALF_1,s.rectAreaLTC2=De.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=De.LTC_FLOAT_1,s.rectAreaLTC2=De.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=De.LTC_HALF_1,s.rectAreaLTC2=De.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=p,s.ambient[2]=g;let R=s.hash;(R.directionalLength!==x||R.pointLength!==m||R.spotLength!==d||R.rectAreaLength!==y||R.hemiLength!==v||R.numDirectionalShadows!==_||R.numPointShadows!==T||R.numSpotShadows!==A||R.numSpotMaps!==S||R.numLightProbes!==Z)&&(s.directional.length=x,s.spot.length=d,s.rectArea.length=y,s.point.length=m,s.hemi.length=v,s.directionalShadow.length=_,s.directionalShadowMap.length=_,s.pointShadow.length=T,s.pointShadowMap.length=T,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=_,s.pointShadowMatrix.length=T,s.spotLightMatrix.length=A+S-P,s.spotLightMap.length=S,s.numSpotLightShadowsWithMaps=P,s.numLightProbes=Z,R.directionalLength=x,R.pointLength=m,R.spotLength=d,R.rectAreaLength=y,R.hemiLength=v,R.numDirectionalShadows=_,R.numPointShadows=T,R.numSpotShadows=A,R.numSpotMaps=S,R.numLightProbes=Z,s.version=_x++)}function c(u,h){let f=0,p=0,g=0,x=0,m=0,d=h.matrixWorldInverse;for(let y=0,v=u.length;y<v;y++){let _=u[y];if(_.isDirectionalLight){let T=s.directional[f];T.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(d),f++}else if(_.isSpotLight){let T=s.spot[g];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(d),T.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(d),g++}else if(_.isRectAreaLight){let T=s.rectArea[x];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(d),o.identity(),a.copy(_.matrixWorld),a.premultiply(d),o.extractRotation(a),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let T=s.point[p];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(d),p++}else if(_.isHemisphereLight){let T=s.hemi[m];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(d),m++}}}return{setup:l,setupView:c,state:s}}function sf(n,e){let t=new wx(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function a(h){i.push(h)}function o(h){s.push(h)}function l(h){t.setup(i,h)}function c(h){t.setupView(i,h)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function bx(n,e){let t=new WeakMap;function i(r,a=0){let o=t.get(r),l;return o===void 0?(l=new sf(n,e),t.set(r,[l])):a>=o.length?(l=new sf(n,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:i,dispose:s}}var rc=class extends Qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},oc=class extends Qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ex=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sx=`uniform sampler2D shadow_pass;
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
}`;function Tx(n,e,t){let i=new ga,s=new be,r=new be,a=new et,o=new rc({depthPacking:gm}),l=new oc,c={},u=t.maxTextureSize,h={[ji]:un,[un]:ji,[rt]:rt},f=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:Ex,fragmentShader:Sx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new tt;g.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new We(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yf;let d=this.type;this.render=function(A,S,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let Z=n.getRenderTarget(),w=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Wn),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let q=d!==bi&&this.type===bi,U=d===bi&&this.type!==bi;for(let O=0,Y=A.length;O<Y;O++){let K=A[O],$=K.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let Q=$.getFrameExtents();if(s.multiply(Q),r.copy($.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,$.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,$.mapSize.y=r.y)),$.map===null||q===!0||U===!0){let ne=this.type!==bi?{minFilter:nn,magFilter:nn}:{};$.map!==null&&$.map.dispose(),$.map=new Rt(s.x,s.y,ne),$.map.texture.name=K.name+".shadowMap",$.camera.updateProjectionMatrix()}n.setRenderTarget($.map),n.clear();let se=$.getViewportCount();for(let ne=0;ne<se;ne++){let ce=$.getViewport(ne);a.set(r.x*ce.x,r.y*ce.y,r.x*ce.z,r.y*ce.w),N.viewport(a),$.updateMatrices(K,ne),i=$.getFrustum(),_(S,P,$.camera,K,this.type)}$.isPointLightShadow!==!0&&this.type===bi&&y($,P),$.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(Z,w,R)};function y(A,S){let P=e.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Rt(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(S,null,P,f,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(S,null,P,p,x,null)}function v(A,S,P,Z){let w=null,R=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)w=R;else if(w=P.isPointLight===!0?l:o,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let N=w.uuid,q=S.uuid,U=c[N];U===void 0&&(U={},c[N]=U);let O=U[q];O===void 0&&(O=w.clone(),U[q]=O,S.addEventListener("dispose",T)),w=O}if(w.visible=S.visible,w.wireframe=S.wireframe,Z===bi?w.side=S.shadowSide!==null?S.shadowSide:S.side:w.side=S.shadowSide!==null?S.shadowSide:h[S.side],w.alphaMap=S.alphaMap,w.alphaTest=S.alphaTest,w.map=S.map,w.clipShadows=S.clipShadows,w.clippingPlanes=S.clippingPlanes,w.clipIntersection=S.clipIntersection,w.displacementMap=S.displacementMap,w.displacementScale=S.displacementScale,w.displacementBias=S.displacementBias,w.wireframeLinewidth=S.wireframeLinewidth,w.linewidth=S.linewidth,P.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let N=n.properties.get(w);N.light=P}return w}function _(A,S,P,Z,w){if(A.visible===!1)return;if(A.layers.test(S.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&w===bi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);let q=e.update(A),U=A.material;if(Array.isArray(U)){let O=q.groups;for(let Y=0,K=O.length;Y<K;Y++){let $=O[Y],Q=U[$.materialIndex];if(Q&&Q.visible){let se=v(A,Q,Z,w);A.onBeforeShadow(n,A,S,P,q,se,$),n.renderBufferDirect(P,null,q,se,A,$),A.onAfterShadow(n,A,S,P,q,se,$)}}}else if(U.visible){let O=v(A,U,Z,w);A.onBeforeShadow(n,A,S,P,q,O,null),n.renderBufferDirect(P,null,q,O,A,null),A.onAfterShadow(n,A,S,P,q,O,null)}}let N=A.children;for(let q=0,U=N.length;q<U;q++)_(N[q],S,P,Z,w)}function T(A){A.target.removeEventListener("dispose",T);for(let P in c){let Z=c[P],w=A.target.uuid;w in Z&&(Z[w].dispose(),delete Z[w])}}}function Ax(n,e,t){let i=t.isWebGL2;function s(){let W=!1,Ae=new et,Re=null,Ge=new et(0,0,0,0);return{setMask:function(ke){Re!==ke&&!W&&(n.colorMask(ke,ke,ke,ke),Re=ke)},setLocked:function(ke){W=ke},setClear:function(ke,ct,_t,Ot,In){In===!0&&(ke*=Ot,ct*=Ot,_t*=Ot),Ae.set(ke,ct,_t,Ot),Ge.equals(Ae)===!1&&(n.clearColor(ke,ct,_t,Ot),Ge.copy(Ae))},reset:function(){W=!1,Re=null,Ge.set(-1,0,0,0)}}}function r(){let W=!1,Ae=null,Re=null,Ge=null;return{setTest:function(ke){ke?J(n.DEPTH_TEST):fe(n.DEPTH_TEST)},setMask:function(ke){Ae!==ke&&!W&&(n.depthMask(ke),Ae=ke)},setFunc:function(ke){if(Re!==ke){switch(ke){case Yp:n.depthFunc(n.NEVER);break;case Zp:n.depthFunc(n.ALWAYS);break;case $p:n.depthFunc(n.LESS);break;case na:n.depthFunc(n.LEQUAL);break;case Kp:n.depthFunc(n.EQUAL);break;case jp:n.depthFunc(n.GEQUAL);break;case Jp:n.depthFunc(n.GREATER);break;case Qp:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Re=ke}},setLocked:function(ke){W=ke},setClear:function(ke){Ge!==ke&&(n.clearDepth(ke),Ge=ke)},reset:function(){W=!1,Ae=null,Re=null,Ge=null}}}function a(){let W=!1,Ae=null,Re=null,Ge=null,ke=null,ct=null,_t=null,Ot=null,In=null;return{setTest:function(St){W||(St?J(n.STENCIL_TEST):fe(n.STENCIL_TEST))},setMask:function(St){Ae!==St&&!W&&(n.stencilMask(St),Ae=St)},setFunc:function(St,fn,ni){(Re!==St||Ge!==fn||ke!==ni)&&(n.stencilFunc(St,fn,ni),Re=St,Ge=fn,ke=ni)},setOp:function(St,fn,ni){(ct!==St||_t!==fn||Ot!==ni)&&(n.stencilOp(St,fn,ni),ct=St,_t=fn,Ot=ni)},setLocked:function(St){W=St},setClear:function(St){In!==St&&(n.clearStencil(St),In=St)},reset:function(){W=!1,Ae=null,Re=null,Ge=null,ke=null,ct=null,_t=null,Ot=null,In=null}}}let o=new s,l=new r,c=new a,u=new WeakMap,h=new WeakMap,f={},p={},g=new WeakMap,x=[],m=null,d=!1,y=null,v=null,_=null,T=null,A=null,S=null,P=null,Z=new He(0,0,0),w=0,R=!1,N=null,q=null,U=null,O=null,Y=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,Q=0,se=n.getParameter(n.VERSION);se.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(se)[1]),$=Q>=1):se.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(se)[1]),$=Q>=2);let ne=null,ce={},ge=n.getParameter(n.SCISSOR_BOX),k=n.getParameter(n.VIEWPORT),z=new et().fromArray(ge),B=new et().fromArray(k);function G(W,Ae,Re,Ge){let ke=new Uint8Array(4),ct=n.createTexture();n.bindTexture(W,ct),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let _t=0;_t<Re;_t++)i&&(W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY)?n.texImage3D(Ae,0,n.RGBA,1,1,Ge,0,n.RGBA,n.UNSIGNED_BYTE,ke):n.texImage2D(Ae+_t,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ke);return ct}let ee={};ee[n.TEXTURE_2D]=G(n.TEXTURE_2D,n.TEXTURE_2D,1),ee[n.TEXTURE_CUBE_MAP]=G(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(ee[n.TEXTURE_2D_ARRAY]=G(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ee[n.TEXTURE_3D]=G(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),J(n.DEPTH_TEST),l.setFunc(na),j(!1),b(Fu),J(n.CULL_FACE),L(Wn);function J(W){f[W]!==!0&&(n.enable(W),f[W]=!0)}function fe(W){f[W]!==!1&&(n.disable(W),f[W]=!1)}function ue(W,Ae){return p[W]!==Ae?(n.bindFramebuffer(W,Ae),p[W]=Ae,i&&(W===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=Ae),W===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=Ae)),!0):!1}function M(W,Ae){let Re=x,Ge=!1;if(W)if(Re=g.get(Ae),Re===void 0&&(Re=[],g.set(Ae,Re)),W.isWebGLMultipleRenderTargets){let ke=W.texture;if(Re.length!==ke.length||Re[0]!==n.COLOR_ATTACHMENT0){for(let ct=0,_t=ke.length;ct<_t;ct++)Re[ct]=n.COLOR_ATTACHMENT0+ct;Re.length=ke.length,Ge=!0}}else Re[0]!==n.COLOR_ATTACHMENT0&&(Re[0]=n.COLOR_ATTACHMENT0,Ge=!0);else Re[0]!==n.BACK&&(Re[0]=n.BACK,Ge=!0);Ge&&(t.isWebGL2?n.drawBuffers(Re):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Re))}function H(W){return m!==W?(n.useProgram(W),m=W,!0):!1}let I={[Si]:n.FUNC_ADD,[Fp]:n.FUNC_SUBTRACT,[Np]:n.FUNC_REVERSE_SUBTRACT};if(i)I[ku]=n.MIN,I[ta]=n.MAX;else{let W=e.get("EXT_blend_minmax");W!==null&&(I[ku]=W.MIN_EXT,I[ta]=W.MAX_EXT)}let D={[Ss]:n.ZERO,[Et]:n.ONE,[Op]:n.SRC_COLOR,[_s]:n.SRC_ALPHA,[Wp]:n.SRC_ALPHA_SATURATE,[Vp]:n.DST_COLOR,[Bp]:n.DST_ALPHA,[kp]:n.ONE_MINUS_SRC_COLOR,[qn]:n.ONE_MINUS_SRC_ALPHA,[Gp]:n.ONE_MINUS_DST_COLOR,[Hp]:n.ONE_MINUS_DST_ALPHA,[qp]:n.CONSTANT_COLOR,[Xp]:n.ONE_MINUS_CONSTANT_COLOR,[Uc]:n.CONSTANT_ALPHA,[zc]:n.ONE_MINUS_CONSTANT_ALPHA};function L(W,Ae,Re,Ge,ke,ct,_t,Ot,In,St){if(W===Wn){d===!0&&(fe(n.BLEND),d=!1);return}if(d===!1&&(J(n.BLEND),d=!0),W!==Bt){if(W!==y||St!==R){if((v!==Si||A!==Si)&&(n.blendEquation(n.FUNC_ADD),v=Si,A=Si),St)switch(W){case ar:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mn:n.blendFunc(n.ONE,n.ONE);break;case Nu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ou:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case ar:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Nu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ou:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}_=null,T=null,S=null,P=null,Z.set(0,0,0),w=0,y=W,R=St}return}ke=ke||Ae,ct=ct||Re,_t=_t||Ge,(Ae!==v||ke!==A)&&(n.blendEquationSeparate(I[Ae],I[ke]),v=Ae,A=ke),(Re!==_||Ge!==T||ct!==S||_t!==P)&&(n.blendFuncSeparate(D[Re],D[Ge],D[ct],D[_t]),_=Re,T=Ge,S=ct,P=_t),(Ot.equals(Z)===!1||In!==w)&&(n.blendColor(Ot.r,Ot.g,Ot.b,In),Z.copy(Ot),w=In),y=W,R=!1}function X(W,Ae){W.side===rt?fe(n.CULL_FACE):J(n.CULL_FACE);let Re=W.side===un;Ae&&(Re=!Re),j(Re),W.blending===ar&&W.transparent===!1?L(Wn):L(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),l.setFunc(W.depthFunc),l.setTest(W.depthTest),l.setMask(W.depthWrite),o.setMask(W.colorWrite);let Ge=W.stencilWrite;c.setTest(Ge),Ge&&(c.setMask(W.stencilWriteMask),c.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),c.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),V(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function j(W){N!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),N=W)}function b(W){W!==Dp?(J(n.CULL_FACE),W!==q&&(W===Fu?n.cullFace(n.BACK):W===Up?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):fe(n.CULL_FACE),q=W}function E(W){W!==U&&($&&n.lineWidth(W),U=W)}function V(W,Ae,Re){W?(J(n.POLYGON_OFFSET_FILL),(O!==Ae||Y!==Re)&&(n.polygonOffset(Ae,Re),O=Ae,Y=Re)):fe(n.POLYGON_OFFSET_FILL)}function ie(W){W?J(n.SCISSOR_TEST):fe(n.SCISSOR_TEST)}function re(W){W===void 0&&(W=n.TEXTURE0+K-1),ne!==W&&(n.activeTexture(W),ne=W)}function oe(W,Ae,Re){Re===void 0&&(ne===null?Re=n.TEXTURE0+K-1:Re=ne);let Ge=ce[Re];Ge===void 0&&(Ge={type:void 0,texture:void 0},ce[Re]=Ge),(Ge.type!==W||Ge.texture!==Ae)&&(ne!==Re&&(n.activeTexture(Re),ne=Re),n.bindTexture(W,Ae||ee[W]),Ge.type=W,Ge.texture=Ae)}function Ee(){let W=ce[ne];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function Me(){try{n.compressedTexImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Pe(){try{n.compressedTexImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ue(){try{n.texSubImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Le(){try{n.texSubImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function te(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function me(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ce(){try{n.texStorage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function le(){try{n.texStorage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function xe(){try{n.texImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function we(){try{n.texImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Oe(W){z.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),z.copy(W))}function Ie(W){B.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),B.copy(W))}function Fe(W,Ae){let Re=h.get(Ae);Re===void 0&&(Re=new WeakMap,h.set(Ae,Re));let Ge=Re.get(W);Ge===void 0&&(Ge=n.getUniformBlockIndex(Ae,W.name),Re.set(W,Ge))}function Ve(W,Ae){let Ge=h.get(Ae).get(W);u.get(Ae)!==Ge&&(n.uniformBlockBinding(Ae,Ge,W.__bindingPointIndex),u.set(Ae,Ge))}function Xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},ne=null,ce={},p={},g=new WeakMap,x=[],m=null,d=!1,y=null,v=null,_=null,T=null,A=null,S=null,P=null,Z=new He(0,0,0),w=0,R=!1,N=null,q=null,U=null,O=null,Y=null,z.set(0,0,n.canvas.width,n.canvas.height),B.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:J,disable:fe,bindFramebuffer:ue,drawBuffers:M,useProgram:H,setBlending:L,setMaterial:X,setFlipSided:j,setCullFace:b,setLineWidth:E,setPolygonOffset:V,setScissorTest:ie,activeTexture:re,bindTexture:oe,unbindTexture:Ee,compressedTexImage2D:Me,compressedTexImage3D:Pe,texImage2D:xe,texImage3D:we,updateUBOMapping:Fe,uniformBlockBinding:Ve,texStorage2D:Ce,texStorage3D:le,texSubImage2D:Ue,texSubImage3D:Le,compressedTexSubImage2D:te,compressedTexSubImage3D:me,scissor:Oe,viewport:Ie,reset:Xe}}function Rx(n,e,t,i,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,E){return p?new OffscreenCanvas(b,E):ua("canvas")}function x(b,E,V,ie){let re=1;if((b.width>ie||b.height>ie)&&(re=ie/Math.max(b.width,b.height)),re<1||E===!0)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap){let oe=E?ca:Math.floor,Ee=oe(re*b.width),Me=oe(re*b.height);h===void 0&&(h=g(Ee,Me));let Pe=V?g(Ee,Me):h;return Pe.width=Ee,Pe.height=Me,Pe.getContext("2d").drawImage(b,0,0,Ee,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+Ee+"x"+Me+")."),Pe}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),b;return b}function m(b){return Zl(b.width)&&Zl(b.height)}function d(b){return o?!1:b.wrapS!==Vn||b.wrapT!==Vn||b.minFilter!==nn&&b.minFilter!==Dt}function y(b,E){return b.generateMipmaps&&E&&b.minFilter!==nn&&b.minFilter!==Dt}function v(b){n.generateMipmap(b)}function _(b,E,V,ie,re=!1){if(o===!1)return E;if(b!==null){if(n[b]!==void 0)return n[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let oe=E;if(E===n.RED&&(V===n.FLOAT&&(oe=n.R32F),V===n.HALF_FLOAT&&(oe=n.R16F),V===n.UNSIGNED_BYTE&&(oe=n.R8)),E===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(oe=n.R8UI),V===n.UNSIGNED_SHORT&&(oe=n.R16UI),V===n.UNSIGNED_INT&&(oe=n.R32UI),V===n.BYTE&&(oe=n.R8I),V===n.SHORT&&(oe=n.R16I),V===n.INT&&(oe=n.R32I)),E===n.RG&&(V===n.FLOAT&&(oe=n.RG32F),V===n.HALF_FLOAT&&(oe=n.RG16F),V===n.UNSIGNED_BYTE&&(oe=n.RG8)),E===n.RGBA){let Ee=re?ra:wt.getTransfer(ie);V===n.FLOAT&&(oe=n.RGBA32F),V===n.HALF_FLOAT&&(oe=n.RGBA16F),V===n.UNSIGNED_BYTE&&(oe=Ee===Tt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(oe=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(oe=n.RGB5_A1)}return(oe===n.R16F||oe===n.R32F||oe===n.RG16F||oe===n.RG32F||oe===n.RGBA16F||oe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function T(b,E,V){return y(b,V)===!0||b.isFramebufferTexture&&b.minFilter!==nn&&b.minFilter!==Dt?Math.log2(Math.max(E.width,E.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?E.mipmaps.length:1}function A(b){return b===nn||b===Bu||b===zr?n.NEAREST:n.LINEAR}function S(b){let E=b.target;E.removeEventListener("dispose",S),Z(E),E.isVideoTexture&&u.delete(E)}function P(b){let E=b.target;E.removeEventListener("dispose",P),R(E)}function Z(b){let E=i.get(b);if(E.__webglInit===void 0)return;let V=b.source,ie=f.get(V);if(ie){let re=ie[E.__cacheKey];re.usedTimes--,re.usedTimes===0&&w(b),Object.keys(ie).length===0&&f.delete(V)}i.remove(b)}function w(b){let E=i.get(b);n.deleteTexture(E.__webglTexture);let V=b.source,ie=f.get(V);delete ie[E.__cacheKey],a.memory.textures--}function R(b){let E=b.texture,V=i.get(b),ie=i.get(E);if(ie.__webglTexture!==void 0&&(n.deleteTexture(ie.__webglTexture),a.memory.textures--),b.depthTexture&&b.depthTexture.dispose(),b.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(V.__webglFramebuffer[re]))for(let oe=0;oe<V.__webglFramebuffer[re].length;oe++)n.deleteFramebuffer(V.__webglFramebuffer[re][oe]);else n.deleteFramebuffer(V.__webglFramebuffer[re]);V.__webglDepthbuffer&&n.deleteRenderbuffer(V.__webglDepthbuffer[re])}else{if(Array.isArray(V.__webglFramebuffer))for(let re=0;re<V.__webglFramebuffer.length;re++)n.deleteFramebuffer(V.__webglFramebuffer[re]);else n.deleteFramebuffer(V.__webglFramebuffer);if(V.__webglDepthbuffer&&n.deleteRenderbuffer(V.__webglDepthbuffer),V.__webglMultisampledFramebuffer&&n.deleteFramebuffer(V.__webglMultisampledFramebuffer),V.__webglColorRenderbuffer)for(let re=0;re<V.__webglColorRenderbuffer.length;re++)V.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(V.__webglColorRenderbuffer[re]);V.__webglDepthRenderbuffer&&n.deleteRenderbuffer(V.__webglDepthRenderbuffer)}if(b.isWebGLMultipleRenderTargets)for(let re=0,oe=E.length;re<oe;re++){let Ee=i.get(E[re]);Ee.__webglTexture&&(n.deleteTexture(Ee.__webglTexture),a.memory.textures--),i.remove(E[re])}i.remove(E),i.remove(b)}let N=0;function q(){N=0}function U(){let b=N;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),N+=1,b}function O(b){let E=[];return E.push(b.wrapS),E.push(b.wrapT),E.push(b.wrapR||0),E.push(b.magFilter),E.push(b.minFilter),E.push(b.anisotropy),E.push(b.internalFormat),E.push(b.format),E.push(b.type),E.push(b.generateMipmaps),E.push(b.premultiplyAlpha),E.push(b.flipY),E.push(b.unpackAlignment),E.push(b.colorSpace),E.join()}function Y(b,E){let V=i.get(b);if(b.isVideoTexture&&X(b),b.isRenderTargetTexture===!1&&b.version>0&&V.__version!==b.version){let ie=b.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(V,b,E);return}}t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+E)}function K(b,E){let V=i.get(b);if(b.version>0&&V.__version!==b.version){z(V,b,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+E)}function $(b,E){let V=i.get(b);if(b.version>0&&V.__version!==b.version){z(V,b,E);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+E)}function Q(b,E){let V=i.get(b);if(b.version>0&&V.__version!==b.version){B(V,b,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+E)}let se={[Yr]:n.REPEAT,[Vn]:n.CLAMP_TO_EDGE,[Zr]:n.MIRRORED_REPEAT},ne={[nn]:n.NEAREST,[Bu]:n.NEAREST_MIPMAP_NEAREST,[zr]:n.NEAREST_MIPMAP_LINEAR,[Dt]:n.LINEAR,[fl]:n.LINEAR_MIPMAP_NEAREST,[Ai]:n.LINEAR_MIPMAP_LINEAR},ce={[_m]:n.NEVER,[Tm]:n.ALWAYS,[Mm]:n.LESS,[Pf]:n.LEQUAL,[wm]:n.EQUAL,[Sm]:n.GEQUAL,[bm]:n.GREATER,[Em]:n.NOTEQUAL};function ge(b,E,V){if(E.type===Ti&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Dt||E.magFilter===fl||E.magFilter===zr||E.magFilter===Ai||E.minFilter===Dt||E.minFilter===fl||E.minFilter===zr||E.minFilter===Ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),V?(n.texParameteri(b,n.TEXTURE_WRAP_S,se[E.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,se[E.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,se[E.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,ne[E.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,ne[E.minFilter])):(n.texParameteri(b,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(b,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(E.wrapS!==Vn||E.wrapT!==Vn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(b,n.TEXTURE_MAG_FILTER,A(E.magFilter)),n.texParameteri(b,n.TEXTURE_MIN_FILTER,A(E.minFilter)),E.minFilter!==nn&&E.minFilter!==Dt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,ce[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ie=e.get("EXT_texture_filter_anisotropic");if(E.magFilter===nn||E.minFilter!==zr&&E.minFilter!==Ai||E.type===Ti&&e.has("OES_texture_float_linear")===!1||o===!1&&E.type===sn&&e.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||i.get(E).__currentAnisotropy)&&(n.texParameterf(b,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy)}}function k(b,E){let V=!1;b.__webglInit===void 0&&(b.__webglInit=!0,E.addEventListener("dispose",S));let ie=E.source,re=f.get(ie);re===void 0&&(re={},f.set(ie,re));let oe=O(E);if(oe!==b.__cacheKey){re[oe]===void 0&&(re[oe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),re[oe].usedTimes++;let Ee=re[b.__cacheKey];Ee!==void 0&&(re[b.__cacheKey].usedTimes--,Ee.usedTimes===0&&w(E)),b.__cacheKey=oe,b.__webglTexture=re[oe].texture}return V}function z(b,E,V){let ie=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ie=n.TEXTURE_3D);let re=k(b,E),oe=E.source;t.bindTexture(ie,b.__webglTexture,n.TEXTURE0+V);let Ee=i.get(oe);if(oe.version!==Ee.__version||re===!0){t.activeTexture(n.TEXTURE0+V);let Me=wt.getPrimaries(wt.workingColorSpace),Pe=E.colorSpace===Wt?null:wt.getPrimaries(E.colorSpace),Ue=E.colorSpace===Wt||Me===Pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let Le=d(E)&&m(E.image)===!1,te=x(E.image,Le,!1,s.maxTextureSize);te=j(E,te);let me=m(te)||o,Ce=r.convert(E.format,E.colorSpace),le=r.convert(E.type),xe=_(E.internalFormat,Ce,le,E.colorSpace,E.isVideoTexture);ge(ie,E,me);let we,Oe=E.mipmaps,Ie=o&&E.isVideoTexture!==!0&&xe!==Rf,Fe=Ee.__version===void 0||re===!0,Ve=oe.dataReady,Xe=T(E,te,me);if(E.isDepthTexture)xe=n.DEPTH_COMPONENT,o?E.type===Ti?xe=n.DEPTH_COMPONENT32F:E.type===Zi?xe=n.DEPTH_COMPONENT24:E.type===gs?xe=n.DEPTH24_STENCIL8:xe=n.DEPTH_COMPONENT16:E.type===Ti&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===xs&&xe===n.DEPTH_COMPONENT&&E.type!==Fc&&E.type!==Zi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=Zi,le=r.convert(E.type)),E.format===dr&&xe===n.DEPTH_COMPONENT&&(xe=n.DEPTH_STENCIL,E.type!==gs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=gs,le=r.convert(E.type))),Fe&&(Ie?t.texStorage2D(n.TEXTURE_2D,1,xe,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,xe,te.width,te.height,0,Ce,le,null));else if(E.isDataTexture)if(Oe.length>0&&me){Ie&&Fe&&t.texStorage2D(n.TEXTURE_2D,Xe,xe,Oe[0].width,Oe[0].height);for(let W=0,Ae=Oe.length;W<Ae;W++)we=Oe[W],Ie?Ve&&t.texSubImage2D(n.TEXTURE_2D,W,0,0,we.width,we.height,Ce,le,we.data):t.texImage2D(n.TEXTURE_2D,W,xe,we.width,we.height,0,Ce,le,we.data);E.generateMipmaps=!1}else Ie?(Fe&&t.texStorage2D(n.TEXTURE_2D,Xe,xe,te.width,te.height),Ve&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,te.width,te.height,Ce,le,te.data)):t.texImage2D(n.TEXTURE_2D,0,xe,te.width,te.height,0,Ce,le,te.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ie&&Fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,xe,Oe[0].width,Oe[0].height,te.depth);for(let W=0,Ae=Oe.length;W<Ae;W++)we=Oe[W],E.format!==Gn?Ce!==null?Ie?Ve&&t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,we.width,we.height,te.depth,Ce,we.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,W,xe,we.width,we.height,te.depth,0,we.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?Ve&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,we.width,we.height,te.depth,Ce,le,we.data):t.texImage3D(n.TEXTURE_2D_ARRAY,W,xe,we.width,we.height,te.depth,0,Ce,le,we.data)}else{Ie&&Fe&&t.texStorage2D(n.TEXTURE_2D,Xe,xe,Oe[0].width,Oe[0].height);for(let W=0,Ae=Oe.length;W<Ae;W++)we=Oe[W],E.format!==Gn?Ce!==null?Ie?Ve&&t.compressedTexSubImage2D(n.TEXTURE_2D,W,0,0,we.width,we.height,Ce,we.data):t.compressedTexImage2D(n.TEXTURE_2D,W,xe,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?Ve&&t.texSubImage2D(n.TEXTURE_2D,W,0,0,we.width,we.height,Ce,le,we.data):t.texImage2D(n.TEXTURE_2D,W,xe,we.width,we.height,0,Ce,le,we.data)}else if(E.isDataArrayTexture)Ie?(Fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,xe,te.width,te.height,te.depth),Ve&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,Ce,le,te.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,xe,te.width,te.height,te.depth,0,Ce,le,te.data);else if(E.isData3DTexture)Ie?(Fe&&t.texStorage3D(n.TEXTURE_3D,Xe,xe,te.width,te.height,te.depth),Ve&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,Ce,le,te.data)):t.texImage3D(n.TEXTURE_3D,0,xe,te.width,te.height,te.depth,0,Ce,le,te.data);else if(E.isFramebufferTexture){if(Fe)if(Ie)t.texStorage2D(n.TEXTURE_2D,Xe,xe,te.width,te.height);else{let W=te.width,Ae=te.height;for(let Re=0;Re<Xe;Re++)t.texImage2D(n.TEXTURE_2D,Re,xe,W,Ae,0,Ce,le,null),W>>=1,Ae>>=1}}else if(Oe.length>0&&me){Ie&&Fe&&t.texStorage2D(n.TEXTURE_2D,Xe,xe,Oe[0].width,Oe[0].height);for(let W=0,Ae=Oe.length;W<Ae;W++)we=Oe[W],Ie?Ve&&t.texSubImage2D(n.TEXTURE_2D,W,0,0,Ce,le,we):t.texImage2D(n.TEXTURE_2D,W,xe,Ce,le,we);E.generateMipmaps=!1}else Ie?(Fe&&t.texStorage2D(n.TEXTURE_2D,Xe,xe,te.width,te.height),Ve&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ce,le,te)):t.texImage2D(n.TEXTURE_2D,0,xe,Ce,le,te);y(E,me)&&v(ie),Ee.__version=oe.version,E.onUpdate&&E.onUpdate(E)}b.__version=E.version}function B(b,E,V){if(E.image.length!==6)return;let ie=k(b,E),re=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+V);let oe=i.get(re);if(re.version!==oe.__version||ie===!0){t.activeTexture(n.TEXTURE0+V);let Ee=wt.getPrimaries(wt.workingColorSpace),Me=E.colorSpace===Wt?null:wt.getPrimaries(E.colorSpace),Pe=E.colorSpace===Wt||Ee===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let Ue=E.isCompressedTexture||E.image[0].isCompressedTexture,Le=E.image[0]&&E.image[0].isDataTexture,te=[];for(let W=0;W<6;W++)!Ue&&!Le?te[W]=x(E.image[W],!1,!0,s.maxCubemapSize):te[W]=Le?E.image[W].image:E.image[W],te[W]=j(E,te[W]);let me=te[0],Ce=m(me)||o,le=r.convert(E.format,E.colorSpace),xe=r.convert(E.type),we=_(E.internalFormat,le,xe,E.colorSpace),Oe=o&&E.isVideoTexture!==!0,Ie=oe.__version===void 0||ie===!0,Fe=re.dataReady,Ve=T(E,me,Ce);ge(n.TEXTURE_CUBE_MAP,E,Ce);let Xe;if(Ue){Oe&&Ie&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ve,we,me.width,me.height);for(let W=0;W<6;W++){Xe=te[W].mipmaps;for(let Ae=0;Ae<Xe.length;Ae++){let Re=Xe[Ae];E.format!==Gn?le!==null?Oe?Fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ae,0,0,Re.width,Re.height,le,Re.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ae,we,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?Fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ae,0,0,Re.width,Re.height,le,xe,Re.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ae,we,Re.width,Re.height,0,le,xe,Re.data)}}}else{Xe=E.mipmaps,Oe&&Ie&&(Xe.length>0&&Ve++,t.texStorage2D(n.TEXTURE_CUBE_MAP,Ve,we,te[0].width,te[0].height));for(let W=0;W<6;W++)if(Le){Oe?Fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,te[W].width,te[W].height,le,xe,te[W].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,we,te[W].width,te[W].height,0,le,xe,te[W].data);for(let Ae=0;Ae<Xe.length;Ae++){let Ge=Xe[Ae].image[W].image;Oe?Fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ae+1,0,0,Ge.width,Ge.height,le,xe,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ae+1,we,Ge.width,Ge.height,0,le,xe,Ge.data)}}else{Oe?Fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,le,xe,te[W]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,we,le,xe,te[W]);for(let Ae=0;Ae<Xe.length;Ae++){let Re=Xe[Ae];Oe?Fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ae+1,0,0,le,xe,Re.image[W]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ae+1,we,le,xe,Re.image[W])}}}y(E,Ce)&&v(n.TEXTURE_CUBE_MAP),oe.__version=re.version,E.onUpdate&&E.onUpdate(E)}b.__version=E.version}function G(b,E,V,ie,re,oe){let Ee=r.convert(V.format,V.colorSpace),Me=r.convert(V.type),Pe=_(V.internalFormat,Ee,Me,V.colorSpace);if(!i.get(E).__hasExternalTextures){let Le=Math.max(1,E.width>>oe),te=Math.max(1,E.height>>oe);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,oe,Pe,Le,te,E.depth,0,Ee,Me,null):t.texImage2D(re,oe,Pe,Le,te,0,Ee,Me,null)}t.bindFramebuffer(n.FRAMEBUFFER,b),L(E)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,re,i.get(V).__webglTexture,0,D(E)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,re,i.get(V).__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(b,E,V){if(n.bindRenderbuffer(n.RENDERBUFFER,b),E.depthBuffer&&!E.stencilBuffer){let ie=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(V||L(E)){let re=E.depthTexture;re&&re.isDepthTexture&&(re.type===Ti?ie=n.DEPTH_COMPONENT32F:re.type===Zi&&(ie=n.DEPTH_COMPONENT24));let oe=D(E);L(E)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe,ie,E.width,E.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,ie,E.width,E.height)}else n.renderbufferStorage(n.RENDERBUFFER,ie,E.width,E.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,b)}else if(E.depthBuffer&&E.stencilBuffer){let ie=D(E);V&&L(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,n.DEPTH24_STENCIL8,E.width,E.height):L(E)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ie,n.DEPTH24_STENCIL8,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,b)}else{let ie=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let re=0;re<ie.length;re++){let oe=ie[re],Ee=r.convert(oe.format,oe.colorSpace),Me=r.convert(oe.type),Pe=_(oe.internalFormat,Ee,Me,oe.colorSpace),Ue=D(E);V&&L(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue,Pe,E.width,E.height):L(E)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ue,Pe,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Pe,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function J(b,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,b),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),Y(E.depthTexture,0);let ie=i.get(E.depthTexture).__webglTexture,re=D(E);if(E.depthTexture.format===xs)L(E)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(E.depthTexture.format===dr)L(E)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function fe(b){let E=i.get(b),V=b.isWebGLCubeRenderTarget===!0;if(b.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");J(E.__webglFramebuffer,b)}else if(V){E.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ie]),E.__webglDepthbuffer[ie]=n.createRenderbuffer(),ee(E.__webglDepthbuffer[ie],b,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=n.createRenderbuffer(),ee(E.__webglDepthbuffer,b,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(b,E,V){let ie=i.get(b);E!==void 0&&G(ie.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&fe(b)}function M(b){let E=b.texture,V=i.get(b),ie=i.get(E);b.addEventListener("dispose",P),b.isWebGLMultipleRenderTargets!==!0&&(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=E.version,a.memory.textures++);let re=b.isWebGLCubeRenderTarget===!0,oe=b.isWebGLMultipleRenderTargets===!0,Ee=m(b)||o;if(re){V.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(o&&E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[Me]=[];for(let Pe=0;Pe<E.mipmaps.length;Pe++)V.__webglFramebuffer[Me][Pe]=n.createFramebuffer()}else V.__webglFramebuffer[Me]=n.createFramebuffer()}else{if(o&&E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let Me=0;Me<E.mipmaps.length;Me++)V.__webglFramebuffer[Me]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(oe)if(s.drawBuffers){let Me=b.texture;for(let Pe=0,Ue=Me.length;Pe<Ue;Pe++){let Le=i.get(Me[Pe]);Le.__webglTexture===void 0&&(Le.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&b.samples>0&&L(b)===!1){let Me=oe?E:[E];V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Pe=0;Pe<Me.length;Pe++){let Ue=Me[Pe];V.__webglColorRenderbuffer[Pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[Pe]);let Le=r.convert(Ue.format,Ue.colorSpace),te=r.convert(Ue.type),me=_(Ue.internalFormat,Le,te,Ue.colorSpace,b.isXRRenderTarget===!0),Ce=D(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce,me,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,V.__webglColorRenderbuffer[Pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),ee(V.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(re){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),ge(n.TEXTURE_CUBE_MAP,E,Ee);for(let Me=0;Me<6;Me++)if(o&&E.mipmaps&&E.mipmaps.length>0)for(let Pe=0;Pe<E.mipmaps.length;Pe++)G(V.__webglFramebuffer[Me][Pe],b,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Pe);else G(V.__webglFramebuffer[Me],b,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);y(E,Ee)&&v(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(oe){let Me=b.texture;for(let Pe=0,Ue=Me.length;Pe<Ue;Pe++){let Le=Me[Pe],te=i.get(Le);t.bindTexture(n.TEXTURE_2D,te.__webglTexture),ge(n.TEXTURE_2D,Le,Ee),G(V.__webglFramebuffer,b,Le,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,0),y(Le,Ee)&&v(n.TEXTURE_2D)}t.unbindTexture()}else{let Me=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(o?Me=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Me,ie.__webglTexture),ge(Me,E,Ee),o&&E.mipmaps&&E.mipmaps.length>0)for(let Pe=0;Pe<E.mipmaps.length;Pe++)G(V.__webglFramebuffer[Pe],b,E,n.COLOR_ATTACHMENT0,Me,Pe);else G(V.__webglFramebuffer,b,E,n.COLOR_ATTACHMENT0,Me,0);y(E,Ee)&&v(Me),t.unbindTexture()}b.depthBuffer&&fe(b)}function H(b){let E=m(b)||o,V=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let ie=0,re=V.length;ie<re;ie++){let oe=V[ie];if(y(oe,E)){let Ee=b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Me=i.get(oe).__webglTexture;t.bindTexture(Ee,Me),v(Ee),t.unbindTexture()}}}function I(b){if(o&&b.samples>0&&L(b)===!1){let E=b.isWebGLMultipleRenderTargets?b.texture:[b.texture],V=b.width,ie=b.height,re=n.COLOR_BUFFER_BIT,oe=[],Ee=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=i.get(b),Pe=b.isWebGLMultipleRenderTargets===!0;if(Pe)for(let Ue=0;Ue<E.length;Ue++)t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Ue=0;Ue<E.length;Ue++){oe.push(n.COLOR_ATTACHMENT0+Ue),b.depthBuffer&&oe.push(Ee);let Le=Me.__ignoreDepthValues!==void 0?Me.__ignoreDepthValues:!1;if(Le===!1&&(b.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),Pe&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Me.__webglColorRenderbuffer[Ue]),Le===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Ee]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Ee])),Pe){let te=i.get(E[Ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,te,0)}n.blitFramebuffer(0,0,V,ie,0,0,V,ie,re,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,oe)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Pe)for(let Ue=0;Ue<E.length;Ue++){t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,Me.__webglColorRenderbuffer[Ue]);let Le=i.get(E[Ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,Le,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}}function D(b){return Math.min(s.maxSamples,b.samples)}function L(b){let E=i.get(b);return o&&b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function X(b){let E=a.render.frame;u.get(b)!==E&&(u.set(b,E),b.update())}function j(b,E){let V=b.colorSpace,ie=b.format,re=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||b.format===Yl||V!==Xn&&V!==Wt&&(wt.getTransfer(V)===Tt?o===!1?e.has("EXT_sRGB")===!0&&ie===Gn?(b.format=Yl,b.minFilter=Dt,b.generateMipmaps=!1):E=ha.sRGBToLinear(E):(ie!==Gn||re!==$i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}this.allocateTextureUnit=U,this.resetTextureUnits=q,this.setTexture2D=Y,this.setTexture2DArray=K,this.setTexture3D=$,this.setTextureCube=Q,this.rebindTextures=ue,this.setupRenderTarget=M,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=I,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=G,this.useMultisampledRTT=L}function Cx(n,e,t){let i=t.isWebGL2;function s(r,a=Wt){let o,l=wt.getTransfer(a);if(r===$i)return n.UNSIGNED_BYTE;if(r===bf)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Ef)return n.UNSIGNED_SHORT_5_5_5_1;if(r===lm)return n.BYTE;if(r===cm)return n.SHORT;if(r===Fc)return n.UNSIGNED_SHORT;if(r===wf)return n.INT;if(r===Zi)return n.UNSIGNED_INT;if(r===Ti)return n.FLOAT;if(r===sn)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===um)return n.ALPHA;if(r===Gn)return n.RGBA;if(r===hm)return n.LUMINANCE;if(r===fm)return n.LUMINANCE_ALPHA;if(r===xs)return n.DEPTH_COMPONENT;if(r===dr)return n.DEPTH_STENCIL;if(r===Yl)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===dm)return n.RED;if(r===Sf)return n.RED_INTEGER;if(r===pm)return n.RG;if(r===Tf)return n.RG_INTEGER;if(r===Af)return n.RGBA_INTEGER;if(r===dl||r===pl||r===ml||r===vl)if(l===Tt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===dl)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===pl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ml)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===vl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===dl)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===pl)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ml)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===vl)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Hu||r===Vu||r===Gu||r===Wu)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Hu)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Vu)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Gu)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Wu)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Rf)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===qu||r===Xu)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===qu)return l===Tt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Xu)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Yu||r===Zu||r===$u||r===Ku||r===ju||r===Ju||r===Qu||r===eh||r===th||r===nh||r===ih||r===sh||r===rh||r===oh)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Yu)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Zu)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===$u)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ku)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ju)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ju)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Qu)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===eh)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===th)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===nh)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===ih)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===sh)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===rh)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===oh)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===gl||r===ah||r===lh)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===gl)return l===Tt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===ah)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===lh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===mm||r===ch||r===uh||r===hh)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===gl)return o.COMPRESSED_RED_RGTC1_EXT;if(r===ch)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===uh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===hh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===gs?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var ac=class extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},vt=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Px={type:"move"},Wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Px)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new vt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ix=`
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

}`,lc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Xt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}render(e,t){if(this.texture!==null){if(this.mesh===null){let i=t.cameras[0].viewport,s=new Je({extensions:{fragDepth:!0},vertexShader:Lx,fragmentShader:Ix,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new We(new zt(20,20),s)}e.render(this.mesh,t)}}reset(){this.texture=null,this.mesh=null}},cc=class extends Ji{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,g=null,x=new lc,m=t.getContextAttributes(),d=null,y=null,v=[],_=[],T=new be,A=null,S=new Pt;S.layers.enable(1),S.viewport=new et;let P=new Pt;P.layers.enable(2),P.viewport=new et;let Z=[S,P],w=new ac;w.layers.enable(1),w.layers.enable(2);let R=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let z=v[k];return z===void 0&&(z=new Wr,v[k]=z),z.getTargetRaySpace()},this.getControllerGrip=function(k){let z=v[k];return z===void 0&&(z=new Wr,v[k]=z),z.getGripSpace()},this.getHand=function(k){let z=v[k];return z===void 0&&(z=new Wr,v[k]=z),z.getHandSpace()};function q(k){let z=_.indexOf(k.inputSource);if(z===-1)return;let B=v[z];B!==void 0&&(B.update(k.inputSource,k.frame,c||a),B.dispatchEvent({type:k.type,data:k.inputSource}))}function U(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",O);for(let k=0;k<v.length;k++){let z=_[k];z!==null&&(_[k]=null,v[k].disconnect(z))}R=null,N=null,x.reset(),e.setRenderTarget(d),p=null,f=null,h=null,s=null,y=null,ge.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",U),s.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(T),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let z={antialias:s.renderState.layers===void 0?m.antialias:!0,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,z),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Rt(p.framebufferWidth,p.framebufferHeight,{format:Gn,type:$i,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let z=null,B=null,G=null;m.depth&&(G=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,z=m.stencil?dr:xs,B=m.stencil?gs:Zi);let ee={colorFormat:t.RGBA8,depthFormat:G,scaleFactor:r};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(ee),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Rt(f.textureWidth,f.textureHeight,{format:Gn,type:$i,depthTexture:new ya(f.textureWidth,f.textureHeight,B,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0});let J=e.properties.get(y);J.__ignoreDepthValues=f.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ge.setContext(s),ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function O(k){for(let z=0;z<k.removed.length;z++){let B=k.removed[z],G=_.indexOf(B);G>=0&&(_[G]=null,v[G].disconnect(B))}for(let z=0;z<k.added.length;z++){let B=k.added[z],G=_.indexOf(B);if(G===-1){for(let J=0;J<v.length;J++)if(J>=_.length){_.push(B),G=J;break}else if(_[J]===null){_[J]=B,G=J;break}if(G===-1)break}let ee=v[G];ee&&ee.connect(B)}}let Y=new C,K=new C;function $(k,z,B){Y.setFromMatrixPosition(z.matrixWorld),K.setFromMatrixPosition(B.matrixWorld);let G=Y.distanceTo(K),ee=z.projectionMatrix.elements,J=B.projectionMatrix.elements,fe=ee[14]/(ee[10]-1),ue=ee[14]/(ee[10]+1),M=(ee[9]+1)/ee[5],H=(ee[9]-1)/ee[5],I=(ee[8]-1)/ee[0],D=(J[8]+1)/J[0],L=fe*I,X=fe*D,j=G/(-I+D),b=j*-I;z.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(b),k.translateZ(j),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert();let E=fe+j,V=ue+j,ie=L-b,re=X+(G-b),oe=M*ue/V*E,Ee=H*ue/V*E;k.projectionMatrix.makePerspective(ie,re,oe,Ee,E,V),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}function Q(k,z){z===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(z.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;x.texture!==null&&(k.near=x.depthNear,k.far=x.depthFar),w.near=P.near=S.near=k.near,w.far=P.far=S.far=k.far,(R!==w.near||N!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),R=w.near,N=w.far,S.near=R,S.far=N,P.near=R,P.far=N,S.updateProjectionMatrix(),P.updateProjectionMatrix(),k.updateProjectionMatrix());let z=k.parent,B=w.cameras;Q(w,z);for(let G=0;G<B.length;G++)Q(B[G],z);B.length===2?$(w,S,P):w.projectionMatrix.copy(S.projectionMatrix),se(k,w,z)};function se(k,z,B){B===null?k.matrix.copy(z.matrixWorld):(k.matrix.copy(B.matrixWorld),k.matrix.invert(),k.matrix.multiply(z.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(z.projectionMatrix),k.projectionMatrixInverse.copy(z.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=$r*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(k){l=k,f!==null&&(f.fixedFoveation=k),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=k)},this.hasDepthSensing=function(){return x.texture!==null};let ne=null;function ce(k,z){if(u=z.getViewerPose(c||a),g=z,u!==null){let B=u.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let G=!1;B.length!==w.cameras.length&&(w.cameras.length=0,G=!0);for(let J=0;J<B.length;J++){let fe=B[J],ue=null;if(p!==null)ue=p.getViewport(fe);else{let H=h.getViewSubImage(f,fe);ue=H.viewport,J===0&&(e.setRenderTargetTextures(y,H.colorTexture,f.ignoreDepthValues?void 0:H.depthStencilTexture),e.setRenderTarget(y))}let M=Z[J];M===void 0&&(M=new Pt,M.layers.enable(J),M.viewport=new et,Z[J]=M),M.matrix.fromArray(fe.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.projectionMatrix.fromArray(fe.projectionMatrix),M.projectionMatrixInverse.copy(M.projectionMatrix).invert(),M.viewport.set(ue.x,ue.y,ue.width,ue.height),J===0&&(w.matrix.copy(M.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),G===!0&&w.cameras.push(M)}let ee=s.enabledFeatures;if(ee&&ee.includes("depth-sensing")){let J=h.getDepthInformation(B[0]);J&&J.isValid&&J.texture&&x.init(e,J,s.renderState)}}for(let B=0;B<v.length;B++){let G=_[B],ee=v[B];G!==null&&ee!==void 0&&ee.update(G,z,c||a)}x.render(e,w),ne&&ne(k,z),z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:z}),g=null}let ge=new zf;ge.setAnimationLoop(ce),this.setAnimationLoop=function(k){ne=k},this.dispose=function(){}}};function Dx(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Uf(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,y,v,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),h(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,_)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,y,v):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===un&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===un&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let y=e.get(d).envMap;if(y&&(m.envMap.value=y,m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap){m.lightMap.value=d.lightMap;let v=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=d.lightMapIntensity*v,t(d.lightMap,m.lightMapTransform)}d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,y,v){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=v*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),e.get(d).envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,y){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===un&&m.clearcoatNormalScale.value.negate())),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let y=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ux(n,e,t,i){let s={},r={},a=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,v){let _=v.program;i.uniformBlockBinding(y,_)}function c(y,v){let _=s[y.id];_===void 0&&(g(y),_=u(y),s[y.id]=_,y.addEventListener("dispose",m));let T=v.program;i.updateUBOMapping(y,T);let A=e.render.frame;r[y.id]!==A&&(f(y),r[y.id]=A)}function u(y){let v=h();y.__bindingPointIndex=v;let _=n.createBuffer(),T=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,T,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,_),_}function h(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let v=s[y.id],_=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let A=0,S=_.length;A<S;A++){let P=Array.isArray(_[A])?_[A]:[_[A]];for(let Z=0,w=P.length;Z<w;Z++){let R=P[Z];if(p(R,A,Z,T)===!0){let N=R.__offset,q=Array.isArray(R.value)?R.value:[R.value],U=0;for(let O=0;O<q.length;O++){let Y=q[O],K=x(Y);typeof Y=="number"||typeof Y=="boolean"?(R.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,N+U,R.__data)):Y.isMatrix3?(R.__data[0]=Y.elements[0],R.__data[1]=Y.elements[1],R.__data[2]=Y.elements[2],R.__data[3]=0,R.__data[4]=Y.elements[3],R.__data[5]=Y.elements[4],R.__data[6]=Y.elements[5],R.__data[7]=0,R.__data[8]=Y.elements[6],R.__data[9]=Y.elements[7],R.__data[10]=Y.elements[8],R.__data[11]=0):(Y.toArray(R.__data,U),U+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,v,_,T){let A=y.value,S=v+"_"+_;if(T[S]===void 0)return typeof A=="number"||typeof A=="boolean"?T[S]=A:T[S]=A.clone(),!0;{let P=T[S];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return T[S]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(y){let v=y.uniforms,_=0,T=16;for(let S=0,P=v.length;S<P;S++){let Z=Array.isArray(v[S])?v[S]:[v[S]];for(let w=0,R=Z.length;w<R;w++){let N=Z[w],q=Array.isArray(N.value)?N.value:[N.value];for(let U=0,O=q.length;U<O;U++){let Y=q[U],K=x(Y),$=_%T;$!==0&&T-$<K.boundary&&(_+=T-$),N.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=K.storage}}}let A=_%T;return A>0&&(_+=T-A),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let _=a.indexOf(v.__bindingPointIndex);a.splice(_,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function d(){for(let y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Ms=class{constructor(e={}){let{canvas:t=Hm(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=a;let p=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,d=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Gt,this._useLegacyLights=!1,this.toneMapping=si,this.toneMappingExposure=1;let v=this,_=!1,T=0,A=0,S=null,P=-1,Z=null,w=new et,R=new et,N=null,q=new He(0),U=0,O=t.width,Y=t.height,K=1,$=null,Q=null,se=new et(0,0,O,Y),ne=new et(0,0,O,Y),ce=!1,ge=new ga,k=!1,z=!1,B=null,G=new ft,ee=new be,J=new C,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ue(){return S===null?K:1}let M=i;function H(F,ae){for(let de=0;de<F.length;de++){let pe=F[de],he=t.getContext(pe,ae);if(he!==null)return he}return null}try{let F={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r161"),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",W,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),M===null){let ae=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&ae.shift(),M=H(ae,F),M===null)throw H(ae)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&M instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),M.getShaderPrecisionFormat===void 0&&(M.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let I,D,L,X,j,b,E,V,ie,re,oe,Ee,Me,Pe,Ue,Le,te,me,Ce,le,xe,we,Oe,Ie;function Fe(){I=new jg(M),D=new qg(M,I,e),I.init(D),we=new Cx(M,I,D),L=new Ax(M,I,D),X=new e1(M),j=new mx,b=new Rx(M,I,L,j,D,we,X),E=new Yg(v),V=new Kg(v),ie=new l0(M,D),Oe=new Gg(M,I,ie,D),re=new Jg(M,ie,X,Oe),oe=new s1(M,re,ie,X),Ce=new i1(M,D,b),Le=new Xg(j),Ee=new px(v,E,V,I,D,Oe,Le),Me=new Dx(v,j),Pe=new gx,Ue=new bx(I,D),me=new Vg(v,E,V,L,oe,f,l),te=new Tx(v,oe,D),Ie=new Ux(M,X,D,L),le=new Wg(M,I,X,D),xe=new Qg(M,I,X,D),X.programs=Ee.programs,v.capabilities=D,v.extensions=I,v.properties=j,v.renderLists=Pe,v.shadowMap=te,v.state=L,v.info=X}Fe();let Ve=new cc(v,M);this.xr=Ve,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let F=I.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=I.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(F){F!==void 0&&(K=F,this.setSize(O,Y,!1))},this.getSize=function(F){return F.set(O,Y)},this.setSize=function(F,ae,de=!0){if(Ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=F,Y=ae,t.width=Math.floor(F*K),t.height=Math.floor(ae*K),de===!0&&(t.style.width=F+"px",t.style.height=ae+"px"),this.setViewport(0,0,F,ae)},this.getDrawingBufferSize=function(F){return F.set(O*K,Y*K).floor()},this.setDrawingBufferSize=function(F,ae,de){O=F,Y=ae,K=de,t.width=Math.floor(F*de),t.height=Math.floor(ae*de),this.setViewport(0,0,F,ae)},this.getCurrentViewport=function(F){return F.copy(w)},this.getViewport=function(F){return F.copy(se)},this.setViewport=function(F,ae,de,pe){F.isVector4?se.set(F.x,F.y,F.z,F.w):se.set(F,ae,de,pe),L.viewport(w.copy(se).multiplyScalar(K).floor())},this.getScissor=function(F){return F.copy(ne)},this.setScissor=function(F,ae,de,pe){F.isVector4?ne.set(F.x,F.y,F.z,F.w):ne.set(F,ae,de,pe),L.scissor(R.copy(ne).multiplyScalar(K).floor())},this.getScissorTest=function(){return ce},this.setScissorTest=function(F){L.setScissorTest(ce=F)},this.setOpaqueSort=function(F){$=F},this.setTransparentSort=function(F){Q=F},this.getClearColor=function(F){return F.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor.apply(me,arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha.apply(me,arguments)},this.clear=function(F=!0,ae=!0,de=!0){let pe=0;if(F){let he=!1;if(S!==null){let Be=S.texture.format;he=Be===Af||Be===Tf||Be===Sf}if(he){let Be=S.texture.type,$e=Be===$i||Be===Zi||Be===Fc||Be===gs||Be===bf||Be===Ef,Ke=me.getClearColor(),Qe=me.getClearAlpha(),lt=Ke.r,it=Ke.g,st=Ke.b;$e?(p[0]=lt,p[1]=it,p[2]=st,p[3]=Qe,M.clearBufferuiv(M.COLOR,0,p)):(g[0]=lt,g[1]=it,g[2]=st,g[3]=Qe,M.clearBufferiv(M.COLOR,0,g))}else pe|=M.COLOR_BUFFER_BIT}ae&&(pe|=M.DEPTH_BUFFER_BIT),de&&(pe|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),M.clear(pe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",W,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Pe.dispose(),Ue.dispose(),j.dispose(),E.dispose(),V.dispose(),oe.dispose(),Oe.dispose(),Ie.dispose(),Ee.dispose(),Ve.dispose(),Ve.removeEventListener("sessionstart",In),Ve.removeEventListener("sessionend",St),B&&(B.dispose(),B=null),fn.stop()};function Xe(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function W(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let F=X.autoReset,ae=te.enabled,de=te.autoUpdate,pe=te.needsUpdate,he=te.type;Fe(),X.autoReset=F,te.enabled=ae,te.autoUpdate=de,te.needsUpdate=pe,te.type=he}function Ae(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function Re(F){let ae=F.target;ae.removeEventListener("dispose",Re),Ge(ae)}function Ge(F){ke(F),j.remove(F)}function ke(F){let ae=j.get(F).programs;ae!==void 0&&(ae.forEach(function(de){Ee.releaseProgram(de)}),F.isShaderMaterial&&Ee.releaseShaderCache(F))}this.renderBufferDirect=function(F,ae,de,pe,he,Be){ae===null&&(ae=fe);let $e=he.isMesh&&he.matrixWorld.determinant()<0,Ke=Cp(F,ae,de,pe,he);L.setMaterial(pe,$e);let Qe=de.index,lt=1;if(pe.wireframe===!0){if(Qe=re.getWireframeAttribute(de),Qe===void 0)return;lt=2}let it=de.drawRange,st=de.attributes.position,Ut=it.start*lt,En=(it.start+it.count)*lt;Be!==null&&(Ut=Math.max(Ut,Be.start*lt),En=Math.min(En,(Be.start+Be.count)*lt)),Qe!==null?(Ut=Math.max(Ut,0),En=Math.min(En,Qe.count)):st!=null&&(Ut=Math.max(Ut,0),En=Math.min(En,st.count));let jt=En-Ut;if(jt<0||jt===1/0)return;Oe.setup(he,pe,Ke,de,Qe);let gi,Ct=le;if(Qe!==null&&(gi=ie.get(Qe),Ct=xe,Ct.setIndex(gi)),he.isMesh)pe.wireframe===!0?(L.setLineWidth(pe.wireframeLinewidth*ue()),Ct.setMode(M.LINES)):Ct.setMode(M.TRIANGLES);else if(he.isLine){let ut=pe.linewidth;ut===void 0&&(ut=1),L.setLineWidth(ut*ue()),he.isLineSegments?Ct.setMode(M.LINES):he.isLineLoop?Ct.setMode(M.LINE_LOOP):Ct.setMode(M.LINE_STRIP)}else he.isPoints?Ct.setMode(M.POINTS):he.isSprite&&Ct.setMode(M.TRIANGLES);if(he.isBatchedMesh)Ct.renderMultiDraw(he._multiDrawStarts,he._multiDrawCounts,he._multiDrawCount);else if(he.isInstancedMesh)Ct.renderInstances(Ut,jt,he.count);else if(de.isInstancedBufferGeometry){let ut=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,ll=Math.min(de.instanceCount,ut);Ct.renderInstances(Ut,jt,ll)}else Ct.render(Ut,jt)};function ct(F,ae,de){F.transparent===!0&&F.side===rt&&F.forceSinglePass===!1?(F.side=un,F.needsUpdate=!0,So(F,ae,de),F.side=ji,F.needsUpdate=!0,So(F,ae,de),F.side=rt):So(F,ae,de)}this.compile=function(F,ae,de=null){de===null&&(de=F),m=Ue.get(de),m.init(),y.push(m),de.traverseVisible(function(he){he.isLight&&he.layers.test(ae.layers)&&(m.pushLight(he),he.castShadow&&m.pushShadow(he))}),F!==de&&F.traverseVisible(function(he){he.isLight&&he.layers.test(ae.layers)&&(m.pushLight(he),he.castShadow&&m.pushShadow(he))}),m.setupLights(v._useLegacyLights);let pe=new Set;return F.traverse(function(he){let Be=he.material;if(Be)if(Array.isArray(Be))for(let $e=0;$e<Be.length;$e++){let Ke=Be[$e];ct(Ke,de,he),pe.add(Ke)}else ct(Be,de,he),pe.add(Be)}),y.pop(),m=null,pe},this.compileAsync=function(F,ae,de=null){let pe=this.compile(F,ae,de);return new Promise(he=>{function Be(){if(pe.forEach(function($e){j.get($e).currentProgram.isReady()&&pe.delete($e)}),pe.size===0){he(F);return}setTimeout(Be,10)}I.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let _t=null;function Ot(F){_t&&_t(F)}function In(){fn.stop()}function St(){fn.start()}let fn=new zf;fn.setAnimationLoop(Ot),typeof self<"u"&&fn.setContext(self),this.setAnimationLoop=function(F){_t=F,Ve.setAnimationLoop(F),F===null?fn.stop():fn.start()},Ve.addEventListener("sessionstart",In),Ve.addEventListener("sessionend",St),this.render=function(F,ae){if(ae!==void 0&&ae.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ae.parent===null&&ae.matrixWorldAutoUpdate===!0&&ae.updateMatrixWorld(),Ve.enabled===!0&&Ve.isPresenting===!0&&(Ve.cameraAutoUpdate===!0&&Ve.updateCamera(ae),ae=Ve.getCamera()),F.isScene===!0&&F.onBeforeRender(v,F,ae,S),m=Ue.get(F,y.length),m.init(),y.push(m),G.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),ge.setFromProjectionMatrix(G),z=this.localClippingEnabled,k=Le.init(this.clippingPlanes,z),x=Pe.get(F,d.length),x.init(),d.push(x),ni(F,ae,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort($,Q),this.info.render.frame++,k===!0&&Le.beginShadows();let de=m.state.shadowsArray;if(te.render(de,F,ae),k===!0&&Le.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Ve.enabled===!1||Ve.isPresenting===!1||Ve.hasDepthSensing()===!1)&&me.render(x,F),m.setupLights(v._useLegacyLights),ae.isArrayCamera){let pe=ae.cameras;for(let he=0,Be=pe.length;he<Be;he++){let $e=pe[he];Pu(x,F,$e,$e.viewport)}}else Pu(x,F,ae);S!==null&&(b.updateMultisampleRenderTarget(S),b.updateRenderTargetMipmap(S)),F.isScene===!0&&F.onAfterRender(v,F,ae),Oe.resetDefaultState(),P=-1,Z=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,d.pop(),d.length>0?x=d[d.length-1]:x=null};function ni(F,ae,de,pe){if(F.visible===!1)return;if(F.layers.test(ae.layers)){if(F.isGroup)de=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(ae);else if(F.isLight)m.pushLight(F),F.castShadow&&m.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||ge.intersectsSprite(F)){pe&&J.setFromMatrixPosition(F.matrixWorld).applyMatrix4(G);let $e=oe.update(F),Ke=F.material;Ke.visible&&x.push(F,$e,Ke,de,J.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||ge.intersectsObject(F))){let $e=oe.update(F),Ke=F.material;if(pe&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),J.copy(F.boundingSphere.center)):($e.boundingSphere===null&&$e.computeBoundingSphere(),J.copy($e.boundingSphere.center)),J.applyMatrix4(F.matrixWorld).applyMatrix4(G)),Array.isArray(Ke)){let Qe=$e.groups;for(let lt=0,it=Qe.length;lt<it;lt++){let st=Qe[lt],Ut=Ke[st.materialIndex];Ut&&Ut.visible&&x.push(F,$e,Ut,de,J.z,st)}}else Ke.visible&&x.push(F,$e,Ke,de,J.z,null)}}let Be=F.children;for(let $e=0,Ke=Be.length;$e<Ke;$e++)ni(Be[$e],ae,de,pe)}function Pu(F,ae,de,pe){let he=F.opaque,Be=F.transmissive,$e=F.transparent;m.setupLightsView(de),k===!0&&Le.setGlobalState(v.clippingPlanes,de),Be.length>0&&Rp(he,Be,ae,de),pe&&L.viewport(w.copy(pe)),he.length>0&&Eo(he,ae,de),Be.length>0&&Eo(Be,ae,de),$e.length>0&&Eo($e,ae,de),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function Rp(F,ae,de,pe){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;let Be=D.isWebGL2;B===null&&(B=new Rt(1,1,{generateMipmaps:!0,type:I.has("EXT_color_buffer_half_float")?sn:$i,minFilter:Ai,samples:Be?4:0})),v.getDrawingBufferSize(ee),Be?B.setSize(ee.x,ee.y):B.setSize(ca(ee.x),ca(ee.y));let $e=v.getRenderTarget();v.setRenderTarget(B),v.getClearColor(q),U=v.getClearAlpha(),U<1&&v.setClearColor(16777215,.5),v.clear();let Ke=v.toneMapping;v.toneMapping=si,Eo(F,de,pe),b.updateMultisampleRenderTarget(B),b.updateRenderTargetMipmap(B);let Qe=!1;for(let lt=0,it=ae.length;lt<it;lt++){let st=ae[lt],Ut=st.object,En=st.geometry,jt=st.material,gi=st.group;if(jt.side===rt&&Ut.layers.test(pe.layers)){let Ct=jt.side;jt.side=un,jt.needsUpdate=!0,Lu(Ut,de,pe,En,jt,gi),jt.side=Ct,jt.needsUpdate=!0,Qe=!0}}Qe===!0&&(b.updateMultisampleRenderTarget(B),b.updateRenderTargetMipmap(B)),v.setRenderTarget($e),v.setClearColor(q,U),v.toneMapping=Ke}function Eo(F,ae,de){let pe=ae.isScene===!0?ae.overrideMaterial:null;for(let he=0,Be=F.length;he<Be;he++){let $e=F[he],Ke=$e.object,Qe=$e.geometry,lt=pe===null?$e.material:pe,it=$e.group;Ke.layers.test(de.layers)&&Lu(Ke,ae,de,Qe,lt,it)}}function Lu(F,ae,de,pe,he,Be){F.onBeforeRender(v,ae,de,pe,he,Be),F.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),he.onBeforeRender(v,ae,de,pe,F,Be),he.transparent===!0&&he.side===rt&&he.forceSinglePass===!1?(he.side=un,he.needsUpdate=!0,v.renderBufferDirect(de,ae,pe,he,F,Be),he.side=ji,he.needsUpdate=!0,v.renderBufferDirect(de,ae,pe,he,F,Be),he.side=rt):v.renderBufferDirect(de,ae,pe,he,F,Be),F.onAfterRender(v,ae,de,pe,he,Be)}function So(F,ae,de){ae.isScene!==!0&&(ae=fe);let pe=j.get(F),he=m.state.lights,Be=m.state.shadowsArray,$e=he.state.version,Ke=Ee.getParameters(F,he.state,Be,ae,de),Qe=Ee.getProgramCacheKey(Ke),lt=pe.programs;pe.environment=F.isMeshStandardMaterial?ae.environment:null,pe.fog=ae.fog,pe.envMap=(F.isMeshStandardMaterial?V:E).get(F.envMap||pe.environment),lt===void 0&&(F.addEventListener("dispose",Re),lt=new Map,pe.programs=lt);let it=lt.get(Qe);if(it!==void 0){if(pe.currentProgram===it&&pe.lightsStateVersion===$e)return Du(F,Ke),it}else Ke.uniforms=Ee.getUniforms(F),F.onBuild(de,Ke,v),F.onBeforeCompile(Ke,v),it=Ee.acquireProgram(Ke,Qe),lt.set(Qe,it),pe.uniforms=Ke.uniforms;let st=pe.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(st.clippingPlanes=Le.uniform),Du(F,Ke),pe.needsLights=Lp(F),pe.lightsStateVersion=$e,pe.needsLights&&(st.ambientLightColor.value=he.state.ambient,st.lightProbe.value=he.state.probe,st.directionalLights.value=he.state.directional,st.directionalLightShadows.value=he.state.directionalShadow,st.spotLights.value=he.state.spot,st.spotLightShadows.value=he.state.spotShadow,st.rectAreaLights.value=he.state.rectArea,st.ltc_1.value=he.state.rectAreaLTC1,st.ltc_2.value=he.state.rectAreaLTC2,st.pointLights.value=he.state.point,st.pointLightShadows.value=he.state.pointShadow,st.hemisphereLights.value=he.state.hemi,st.directionalShadowMap.value=he.state.directionalShadowMap,st.directionalShadowMatrix.value=he.state.directionalShadowMatrix,st.spotShadowMap.value=he.state.spotShadowMap,st.spotLightMatrix.value=he.state.spotLightMatrix,st.spotLightMap.value=he.state.spotLightMap,st.pointShadowMap.value=he.state.pointShadowMap,st.pointShadowMatrix.value=he.state.pointShadowMatrix),pe.currentProgram=it,pe.uniformsList=null,it}function Iu(F){if(F.uniformsList===null){let ae=F.currentProgram.getUniforms();F.uniformsList=ur.seqWithValue(ae.seq,F.uniforms)}return F.uniformsList}function Du(F,ae){let de=j.get(F);de.outputColorSpace=ae.outputColorSpace,de.batching=ae.batching,de.instancing=ae.instancing,de.instancingColor=ae.instancingColor,de.skinning=ae.skinning,de.morphTargets=ae.morphTargets,de.morphNormals=ae.morphNormals,de.morphColors=ae.morphColors,de.morphTargetsCount=ae.morphTargetsCount,de.numClippingPlanes=ae.numClippingPlanes,de.numIntersection=ae.numClipIntersection,de.vertexAlphas=ae.vertexAlphas,de.vertexTangents=ae.vertexTangents,de.toneMapping=ae.toneMapping}function Cp(F,ae,de,pe,he){ae.isScene!==!0&&(ae=fe),b.resetTextureUnits();let Be=ae.fog,$e=pe.isMeshStandardMaterial?ae.environment:null,Ke=S===null?v.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Xn,Qe=(pe.isMeshStandardMaterial?V:E).get(pe.envMap||$e),lt=pe.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,it=!!de.attributes.tangent&&(!!pe.normalMap||pe.anisotropy>0),st=!!de.morphAttributes.position,Ut=!!de.morphAttributes.normal,En=!!de.morphAttributes.color,jt=si;pe.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(jt=v.toneMapping);let gi=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,Ct=gi!==void 0?gi.length:0,ut=j.get(pe),ll=m.state.lights;if(k===!0&&(z===!0||F!==Z)){let Dn=F===Z&&pe.id===P;Le.setState(pe,F,Dn)}let It=!1;pe.version===ut.__version?(ut.needsLights&&ut.lightsStateVersion!==ll.state.version||ut.outputColorSpace!==Ke||he.isBatchedMesh&&ut.batching===!1||!he.isBatchedMesh&&ut.batching===!0||he.isInstancedMesh&&ut.instancing===!1||!he.isInstancedMesh&&ut.instancing===!0||he.isSkinnedMesh&&ut.skinning===!1||!he.isSkinnedMesh&&ut.skinning===!0||he.isInstancedMesh&&ut.instancingColor===!0&&he.instanceColor===null||he.isInstancedMesh&&ut.instancingColor===!1&&he.instanceColor!==null||ut.envMap!==Qe||pe.fog===!0&&ut.fog!==Be||ut.numClippingPlanes!==void 0&&(ut.numClippingPlanes!==Le.numPlanes||ut.numIntersection!==Le.numIntersection)||ut.vertexAlphas!==lt||ut.vertexTangents!==it||ut.morphTargets!==st||ut.morphNormals!==Ut||ut.morphColors!==En||ut.toneMapping!==jt||D.isWebGL2===!0&&ut.morphTargetsCount!==Ct)&&(It=!0):(It=!0,ut.__version=pe.version);let cs=ut.currentProgram;It===!0&&(cs=So(pe,ae,he));let Uu=!1,Ur=!1,cl=!1,an=cs.getUniforms(),us=ut.uniforms;if(L.useProgram(cs.program)&&(Uu=!0,Ur=!0,cl=!0),pe.id!==P&&(P=pe.id,Ur=!0),Uu||Z!==F){an.setValue(M,"projectionMatrix",F.projectionMatrix),an.setValue(M,"viewMatrix",F.matrixWorldInverse);let Dn=an.map.cameraPosition;Dn!==void 0&&Dn.setValue(M,J.setFromMatrixPosition(F.matrixWorld)),D.logarithmicDepthBuffer&&an.setValue(M,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(pe.isMeshPhongMaterial||pe.isMeshToonMaterial||pe.isMeshLambertMaterial||pe.isMeshBasicMaterial||pe.isMeshStandardMaterial||pe.isShaderMaterial)&&an.setValue(M,"isOrthographic",F.isOrthographicCamera===!0),Z!==F&&(Z=F,Ur=!0,cl=!0)}if(he.isSkinnedMesh){an.setOptional(M,he,"bindMatrix"),an.setOptional(M,he,"bindMatrixInverse");let Dn=he.skeleton;Dn&&(D.floatVertexTextures?(Dn.boneTexture===null&&Dn.computeBoneTexture(),an.setValue(M,"boneTexture",Dn.boneTexture,b)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}he.isBatchedMesh&&(an.setOptional(M,he,"batchingTexture"),an.setValue(M,"batchingTexture",he._matricesTexture,b));let ul=de.morphAttributes;if((ul.position!==void 0||ul.normal!==void 0||ul.color!==void 0&&D.isWebGL2===!0)&&Ce.update(he,de,cs),(Ur||ut.receiveShadow!==he.receiveShadow)&&(ut.receiveShadow=he.receiveShadow,an.setValue(M,"receiveShadow",he.receiveShadow)),pe.isMeshGouraudMaterial&&pe.envMap!==null&&(us.envMap.value=Qe,us.flipEnvMap.value=Qe.isCubeTexture&&Qe.isRenderTargetTexture===!1?-1:1),Ur&&(an.setValue(M,"toneMappingExposure",v.toneMappingExposure),ut.needsLights&&Pp(us,cl),Be&&pe.fog===!0&&Me.refreshFogUniforms(us,Be),Me.refreshMaterialUniforms(us,pe,K,Y,B),ur.upload(M,Iu(ut),us,b)),pe.isShaderMaterial&&pe.uniformsNeedUpdate===!0&&(ur.upload(M,Iu(ut),us,b),pe.uniformsNeedUpdate=!1),pe.isSpriteMaterial&&an.setValue(M,"center",he.center),an.setValue(M,"modelViewMatrix",he.modelViewMatrix),an.setValue(M,"normalMatrix",he.normalMatrix),an.setValue(M,"modelMatrix",he.matrixWorld),pe.isShaderMaterial||pe.isRawShaderMaterial){let Dn=pe.uniformsGroups;for(let hl=0,Ip=Dn.length;hl<Ip;hl++)if(D.isWebGL2){let zu=Dn[hl];Ie.update(zu,cs),Ie.bind(zu,cs)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return cs}function Pp(F,ae){F.ambientLightColor.needsUpdate=ae,F.lightProbe.needsUpdate=ae,F.directionalLights.needsUpdate=ae,F.directionalLightShadows.needsUpdate=ae,F.pointLights.needsUpdate=ae,F.pointLightShadows.needsUpdate=ae,F.spotLights.needsUpdate=ae,F.spotLightShadows.needsUpdate=ae,F.rectAreaLights.needsUpdate=ae,F.hemisphereLights.needsUpdate=ae}function Lp(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(F,ae,de){j.get(F.texture).__webglTexture=ae,j.get(F.depthTexture).__webglTexture=de;let pe=j.get(F);pe.__hasExternalTextures=!0,pe.__hasExternalTextures&&(pe.__autoAllocateDepthBuffer=de===void 0,pe.__autoAllocateDepthBuffer||I.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),pe.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(F,ae){let de=j.get(F);de.__webglFramebuffer=ae,de.__useDefaultFramebuffer=ae===void 0},this.setRenderTarget=function(F,ae=0,de=0){S=F,T=ae,A=de;let pe=!0,he=null,Be=!1,$e=!1;if(F){let Qe=j.get(F);Qe.__useDefaultFramebuffer!==void 0?(L.bindFramebuffer(M.FRAMEBUFFER,null),pe=!1):Qe.__webglFramebuffer===void 0?b.setupRenderTarget(F):Qe.__hasExternalTextures&&b.rebindTextures(F,j.get(F.texture).__webglTexture,j.get(F.depthTexture).__webglTexture);let lt=F.texture;(lt.isData3DTexture||lt.isDataArrayTexture||lt.isCompressedArrayTexture)&&($e=!0);let it=j.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(it[ae])?he=it[ae][de]:he=it[ae],Be=!0):D.isWebGL2&&F.samples>0&&b.useMultisampledRTT(F)===!1?he=j.get(F).__webglMultisampledFramebuffer:Array.isArray(it)?he=it[de]:he=it,w.copy(F.viewport),R.copy(F.scissor),N=F.scissorTest}else w.copy(se).multiplyScalar(K).floor(),R.copy(ne).multiplyScalar(K).floor(),N=ce;if(L.bindFramebuffer(M.FRAMEBUFFER,he)&&D.drawBuffers&&pe&&L.drawBuffers(F,he),L.viewport(w),L.scissor(R),L.setScissorTest(N),Be){let Qe=j.get(F.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Qe.__webglTexture,de)}else if($e){let Qe=j.get(F.texture),lt=ae||0;M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,Qe.__webglTexture,de||0,lt)}P=-1},this.readRenderTargetPixels=function(F,ae,de,pe,he,Be,$e){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ke=j.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&$e!==void 0&&(Ke=Ke[$e]),Ke){L.bindFramebuffer(M.FRAMEBUFFER,Ke);try{let Qe=F.texture,lt=Qe.format,it=Qe.type;if(lt!==Gn&&we.convert(lt)!==M.getParameter(M.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let st=it===sn&&(I.has("EXT_color_buffer_half_float")||D.isWebGL2&&I.has("EXT_color_buffer_float"));if(it!==$i&&we.convert(it)!==M.getParameter(M.IMPLEMENTATION_COLOR_READ_TYPE)&&!(it===Ti&&(D.isWebGL2||I.has("OES_texture_float")||I.has("WEBGL_color_buffer_float")))&&!st){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ae>=0&&ae<=F.width-pe&&de>=0&&de<=F.height-he&&M.readPixels(ae,de,pe,he,we.convert(lt),we.convert(it),Be)}finally{let Qe=S!==null?j.get(S).__webglFramebuffer:null;L.bindFramebuffer(M.FRAMEBUFFER,Qe)}}},this.copyFramebufferToTexture=function(F,ae,de=0){let pe=Math.pow(2,-de),he=Math.floor(ae.image.width*pe),Be=Math.floor(ae.image.height*pe);b.setTexture2D(ae,0),M.copyTexSubImage2D(M.TEXTURE_2D,de,0,0,F.x,F.y,he,Be),L.unbindTexture()},this.copyTextureToTexture=function(F,ae,de,pe=0){let he=ae.image.width,Be=ae.image.height,$e=we.convert(de.format),Ke=we.convert(de.type);b.setTexture2D(de,0),M.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,de.flipY),M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,de.premultiplyAlpha),M.pixelStorei(M.UNPACK_ALIGNMENT,de.unpackAlignment),ae.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,pe,F.x,F.y,he,Be,$e,Ke,ae.image.data):ae.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,pe,F.x,F.y,ae.mipmaps[0].width,ae.mipmaps[0].height,$e,ae.mipmaps[0].data):M.texSubImage2D(M.TEXTURE_2D,pe,F.x,F.y,$e,Ke,ae.image),pe===0&&de.generateMipmaps&&M.generateMipmap(M.TEXTURE_2D),L.unbindTexture()},this.copyTextureToTexture3D=function(F,ae,de,pe,he=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Be=F.max.x-F.min.x+1,$e=F.max.y-F.min.y+1,Ke=F.max.z-F.min.z+1,Qe=we.convert(pe.format),lt=we.convert(pe.type),it;if(pe.isData3DTexture)b.setTexture3D(pe,0),it=M.TEXTURE_3D;else if(pe.isDataArrayTexture||pe.isCompressedArrayTexture)b.setTexture2DArray(pe,0),it=M.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}M.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,pe.flipY),M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pe.premultiplyAlpha),M.pixelStorei(M.UNPACK_ALIGNMENT,pe.unpackAlignment);let st=M.getParameter(M.UNPACK_ROW_LENGTH),Ut=M.getParameter(M.UNPACK_IMAGE_HEIGHT),En=M.getParameter(M.UNPACK_SKIP_PIXELS),jt=M.getParameter(M.UNPACK_SKIP_ROWS),gi=M.getParameter(M.UNPACK_SKIP_IMAGES),Ct=de.isCompressedTexture?de.mipmaps[he]:de.image;M.pixelStorei(M.UNPACK_ROW_LENGTH,Ct.width),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,Ct.height),M.pixelStorei(M.UNPACK_SKIP_PIXELS,F.min.x),M.pixelStorei(M.UNPACK_SKIP_ROWS,F.min.y),M.pixelStorei(M.UNPACK_SKIP_IMAGES,F.min.z),de.isDataTexture||de.isData3DTexture?M.texSubImage3D(it,he,ae.x,ae.y,ae.z,Be,$e,Ke,Qe,lt,Ct.data):de.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),M.compressedTexSubImage3D(it,he,ae.x,ae.y,ae.z,Be,$e,Ke,Qe,Ct.data)):M.texSubImage3D(it,he,ae.x,ae.y,ae.z,Be,$e,Ke,Qe,lt,Ct),M.pixelStorei(M.UNPACK_ROW_LENGTH,st),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,Ut),M.pixelStorei(M.UNPACK_SKIP_PIXELS,En),M.pixelStorei(M.UNPACK_SKIP_ROWS,jt),M.pixelStorei(M.UNPACK_SKIP_IMAGES,gi),he===0&&pe.generateMipmaps&&M.generateMipmap(it),L.unbindTexture()},this.initTexture=function(F){F.isCubeTexture?b.setTextureCube(F,0):F.isData3DTexture?b.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?b.setTexture2DArray(F,0):b.setTexture2D(F,0),L.unbindTexture()},this.resetState=function(){T=0,A=0,S=null,L.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Nc?"display-p3":"srgb",t.unpackColorSpace=wt.workingColorSpace===La?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Gt?ys:Cf}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===ys?Gt:Xn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},uc=class extends Ms{};uc.prototype.isWebGL1Renderer=!0;var hn=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var es=class extends Xt{constructor(e=null,t=1,i=1,s,r,a,o,l,c=nn,u=nn,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bt=class extends qt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},tr=new ft,rf=new ft,Yo=[],of=new An,zx=new ft,Br=new We,Hr=new Ci,gr=class extends We{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bt(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,zx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new An),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,tr),of.copy(e.boundingBox).applyMatrix4(tr),this.boundingBox.union(of)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ci),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,tr),Hr.copy(e.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(Hr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Br.geometry=this.geometry,Br.material=this.material,Br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hr.copy(this.boundingSphere),Hr.applyMatrix4(i),e.ray.intersectsSphere(Hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,tr),rf.multiplyMatrices(i,tr),Br.matrixWorld=rf,Br.raycast(e,Yo);for(let a=0,o=Yo.length;a<o;a++){let l=Yo[a];l.instanceId=r,l.object=this,t.push(l)}Yo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new bt(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var hc=class extends Qi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},af=new C,lf=new C,cf=new ft,Hl=new pr,Zo=new Ci,fc=class extends Rn{constructor(e=new tt,t=new hc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)af.fromBufferAttribute(t,s-1),lf.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=af.distanceTo(lf);e.setAttribute("lineDistance",new Te(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zo.copy(i.boundingSphere),Zo.applyMatrix4(s),Zo.radius+=r,e.ray.intersectsSphere(Zo)===!1)return;cf.copy(s).invert(),Hl.copy(e.ray).applyMatrix4(cf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new C,u=new C,h=new C,f=new C,p=this.isLineSegments?2:1,g=i.index,m=i.attributes.position;if(g!==null){let d=Math.max(0,a.start),y=Math.min(g.count,a.start+a.count);for(let v=d,_=y-1;v<_;v+=p){let T=g.getX(v),A=g.getX(v+1);if(c.fromBufferAttribute(m,T),u.fromBufferAttribute(m,A),Hl.distanceSqToSegment(c,u,f,h)>l)continue;f.applyMatrix4(this.matrixWorld);let P=e.ray.origin.distanceTo(f);P<e.near||P>e.far||t.push({distance:P,point:h.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{let d=Math.max(0,a.start),y=Math.min(m.count,a.start+a.count);for(let v=d,_=y-1;v<_;v+=p){if(c.fromBufferAttribute(m,v),u.fromBufferAttribute(m,v+1),Hl.distanceSqToSegment(c,u,f,h)>l)continue;f.applyMatrix4(this.matrixWorld);let A=e.ray.origin.distanceTo(f);A<e.near||A>e.far||t.push({distance:A,point:h.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},uf=new C,hf=new C,xr=class extends fc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)uf.fromBufferAttribute(t,s),hf.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+uf.distanceTo(hf);e.setAttribute("lineDistance",new Te(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var dc=class extends Qi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ff=new ft,pc=new pr,$o=new Ci,Ko=new C,Pi=class extends Rn{constructor(e=new tt,t=new dc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$o.copy(i.boundingSphere),$o.applyMatrix4(s),$o.radius+=r,e.ray.intersectsSphere($o)===!1)return;ff.copy(s).invert(),pc.copy(e.ray).applyMatrix4(ff);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=f,x=p;g<x;g++){let m=c.getX(g);Ko.fromBufferAttribute(h,m),df(Ko,m,l,s,e,t,this)}}else{let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=f,x=p;g<x;g++)Ko.fromBufferAttribute(h,g),df(Ko,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function df(n,e,t,i,s,r,a){let o=pc.distanceSqToPoint(n);if(o<t){let l=new C;pc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var _a=class extends Xt{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:Dt,this.magFilter=r!==void 0?r:Dt,this.generateMipmaps=!1;let u=this;function h(){u.needsUpdate=!0,e.requestVideoFrameCallback(h)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(h)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var vn=class extends Xt{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],f=i[s+1]-u,p=(a-u)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new be:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new C,s=[],r=[],a=[],o=new C,l=new ft;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Qt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Qt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Qr=class extends zn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new be,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*h+this.aX,c=f*h+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},mc=class extends Qr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Hc(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,p*=u,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var jo=new C,Vl=new Hc,Gl=new Hc,Wl=new Hc,Yn=class extends zn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new C){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(jo.subVectors(s[0],s[1]).add(s[0]),c=jo);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(jo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=jo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),p),x=Math.pow(h.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(u),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Vl.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,x,m),Gl.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,x,m),Wl.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(Vl.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Gl.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Wl.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(Vl.calc(l),Gl.calc(l),Wl.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function pf(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Fx(n,e){let t=1-n;return t*t*e}function Nx(n,e){return 2*(1-n)*n*e}function Ox(n,e){return n*n*e}function qr(n,e,t,i){return Fx(n,e)+Nx(n,t)+Ox(n,i)}function kx(n,e){let t=1-n;return t*t*t*e}function Bx(n,e){let t=1-n;return 3*t*t*n*e}function Hx(n,e){return 3*(1-n)*n*n*e}function Vx(n,e){return n*n*n*e}function Xr(n,e,t,i,s){return kx(n,e)+Bx(n,t)+Hx(n,i)+Vx(n,s)}var Ma=class extends zn{constructor(e=new be,t=new be,i=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new be){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Xr(e,s.x,r.x,a.x,o.x),Xr(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vc=class extends zn{constructor(e=new C,t=new C,i=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new C){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Xr(e,s.x,r.x,a.x,o.x),Xr(e,s.y,r.y,a.y,o.y),Xr(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wa=class extends zn{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gc=class extends zn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends zn{constructor(e=new be,t=new be,i=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new be){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(qr(e,s.x,r.x,a.x),qr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ea=class extends zn{constructor(e=new C,t=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new C){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(qr(e,s.x,r.x,a.x),qr(e,s.y,r.y,a.y),qr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(pf(o,l.x,c.x,u.x,h.x),pf(o,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new be().fromArray(s))}return this}},Ta=Object.freeze({__proto__:null,ArcCurve:mc,CatmullRomCurve3:Yn,CubicBezierCurve:Ma,CubicBezierCurve3:vc,EllipseCurve:Qr,LineCurve:wa,LineCurve3:gc,QuadraticBezierCurve:ba,QuadraticBezierCurve3:Ea,SplineCurve:Sa}),xc=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ta[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Ta[s.type]().fromJSON(s))}return this}},ts=class extends xc{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new wa(this.currentPoint.clone(),new be(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new ba(this.currentPoint.clone(),new be(e,t),new be(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Ma(this.currentPoint.clone(),new be(e,t),new be(i,s),new be(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Sa(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Qr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},yc=class n extends tt{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Qt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,h=new C,f=new be,p=new C,g=new C,x=new C,m=0,d=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,d=e[y+1].y-e[y].y,p.x=d*1,p.y=-m,p.z=d*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[y+1].x-e[y].x,d=e[y+1].y-e[y].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(g)}for(let y=0;y<=t;y++){let v=i+y*u*s,_=Math.sin(v),T=Math.cos(v);for(let A=0;A<=e.length-1;A++){h.x=e[A].x*_,h.y=e[A].y,h.z=e[A].x*T,a.push(h.x,h.y,h.z),f.x=y/t,f.y=A/(e.length-1),o.push(f.x,f.y);let S=l[3*A+0]*_,P=l[3*A+1],Z=l[3*A+0]*T;c.push(S,P,Z)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){let _=v+y*e.length,T=_,A=_+e.length,S=_+e.length+1,P=_+1;r.push(T,A,P),r.push(S,P,A)}this.setIndex(r),this.setAttribute("position",new Te(a,3)),this.setAttribute("uv",new Te(o,2)),this.setAttribute("normal",new Te(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Aa=class n extends yc{constructor(e=1,t=1,i=4,s=8){let r=new ts;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}};var Zn=class n extends tt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],p=[],g=0,x=[],m=i/2,d=0;y(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Te(h,3)),this.setAttribute("normal",new Te(f,3)),this.setAttribute("uv",new Te(p,2));function y(){let _=new C,T=new C,A=0,S=(t-e)/i;for(let P=0;P<=r;P++){let Z=[],w=P/r,R=w*(t-e)+e;for(let N=0;N<=s;N++){let q=N/s,U=q*l+o,O=Math.sin(U),Y=Math.cos(U);T.x=R*O,T.y=-w*i+m,T.z=R*Y,h.push(T.x,T.y,T.z),_.set(O,S,Y).normalize(),f.push(_.x,_.y,_.z),p.push(q,1-w),Z.push(g++)}x.push(Z)}for(let P=0;P<s;P++)for(let Z=0;Z<r;Z++){let w=x[Z][P],R=x[Z+1][P],N=x[Z+1][P+1],q=x[Z][P+1];u.push(w,R,q),u.push(R,N,q),A+=6}c.addGroup(d,A,0),d+=A}function v(_){let T=g,A=new be,S=new C,P=0,Z=_===!0?e:t,w=_===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,m*w,0),f.push(0,w,0),p.push(.5,.5),g++;let R=g;for(let N=0;N<=s;N++){let U=N/s*l+o,O=Math.cos(U),Y=Math.sin(U);S.x=Z*Y,S.y=m*w,S.z=Z*O,h.push(S.x,S.y,S.z),f.push(0,w,0),A.x=O*.5+.5,A.y=Y*.5*w+.5,p.push(A.x,A.y),g++}for(let N=0;N<s;N++){let q=T+N,U=R+N;_===!0?u.push(U,U+1,q):u.push(U+1,U,q),P+=3}c.addGroup(d,P,_===!0?1:2),d+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var _c=class n extends tt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new Te(r,3)),this.setAttribute("normal",new Te(r.slice(),3)),this.setAttribute("uv",new Te(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let v=new C,_=new C,T=new C;for(let A=0;A<t.length;A+=3)p(t[A+0],v),p(t[A+1],_),p(t[A+2],T),l(v,_,T,y)}function l(y,v,_,T){let A=T+1,S=[];for(let P=0;P<=A;P++){S[P]=[];let Z=y.clone().lerp(_,P/A),w=v.clone().lerp(_,P/A),R=A-P;for(let N=0;N<=R;N++)N===0&&P===A?S[P][N]=Z:S[P][N]=Z.clone().lerp(w,N/R)}for(let P=0;P<A;P++)for(let Z=0;Z<2*(A-P)-1;Z++){let w=Math.floor(Z/2);Z%2===0?(f(S[P][w+1]),f(S[P+1][w]),f(S[P][w])):(f(S[P][w+1]),f(S[P+1][w+1]),f(S[P+1][w]))}}function c(y){let v=new C;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(y),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function u(){let y=new C;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let _=m(y)/2/Math.PI+.5,T=d(y)/Math.PI+.5;a.push(_,1-T)}g(),h()}function h(){for(let y=0;y<a.length;y+=6){let v=a[y+0],_=a[y+2],T=a[y+4],A=Math.max(v,_,T),S=Math.min(v,_,T);A>.9&&S<.1&&(v<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),T<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function p(y,v){let _=y*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function g(){let y=new C,v=new C,_=new C,T=new C,A=new be,S=new be,P=new be;for(let Z=0,w=0;Z<r.length;Z+=9,w+=6){y.set(r[Z+0],r[Z+1],r[Z+2]),v.set(r[Z+3],r[Z+4],r[Z+5]),_.set(r[Z+6],r[Z+7],r[Z+8]),A.set(a[w+0],a[w+1]),S.set(a[w+2],a[w+3]),P.set(a[w+4],a[w+5]),T.copy(y).add(v).add(_).divideScalar(3);let R=m(T);x(A,w+0,y,R),x(S,w+2,v,R),x(P,w+4,_,R)}}function x(y,v,_,T){T<0&&y.x===1&&(a[v]=y.x-1),_.x===0&&_.z===0&&(a[v]=T/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Li=class extends ts{constructor(e){super(e),this.uuid=Ts(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new ts().fromJSON(s))}return this}},Gx={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Hf(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,u,h,f,p;if(i&&(r=Zx(n,e,r,t)),n.length>80*t){o=c=n[0],l=u=n[1];for(let g=t;g<s;g+=t)h=n[g],f=n[g+1],h<o&&(o=h),f<l&&(l=f),h>c&&(c=h),f>u&&(u=f);p=Math.max(c-o,u-l),p=p!==0?32767/p:0}return eo(r,a,t,o,l,p,0),a}};function Hf(n,e,t,i,s){let r,a;if(s===ry(n,e,t,i)>0)for(r=e;r<t;r+=i)a=mf(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=mf(r,n[r],n[r+1],a);return a&&Da(a,a.next)&&(no(a),a=a.next),a}function ws(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Da(t,t.next)||Lt(t.prev,t,t.next)===0)){if(no(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function eo(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Qx(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?qx(n,i,s,r):Wx(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),no(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Xx(ws(n),e,t),eo(n,e,t,i,s,r,2)):a===2&&Yx(n,e,t,i,s,r):eo(ws(n),e,t,i,s,r,1);break}}}function Wx(n){let e=n.prev,t=n,i=n.next;if(Lt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=s<r?s<a?s:a:r<a?r:a,h=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=p&&or(s,o,r,l,a,c,g.x,g.y)&&Lt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function qx(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Lt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,f=a.y,p=o<l?o<c?o:c:l<c?l:c,g=u<h?u<f?u:f:h<f?h:f,x=o>l?o>c?o:c:l>c?l:c,m=u>h?u>f?u:f:h>f?h:f,d=Mc(p,g,e,t,i),y=Mc(x,m,e,t,i),v=n.prevZ,_=n.nextZ;for(;v&&v.z>=d&&_&&_.z<=y;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&or(o,u,l,h,c,f,v.x,v.y)&&Lt(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&or(o,u,l,h,c,f,_.x,_.y)&&Lt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=d;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&or(o,u,l,h,c,f,v.x,v.y)&&Lt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&or(o,u,l,h,c,f,_.x,_.y)&&Lt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Xx(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!Da(s,r)&&Vf(s,i,i.next,r)&&to(s,r)&&to(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),no(i),no(i.next),i=n=r),i=i.next}while(i!==n);return ws(i)}function Yx(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ny(a,o)){let l=Gf(a,o);a=ws(a,a.next),l=ws(l,l.next),eo(a,e,t,i,s,r,0),eo(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Zx(n,e,t,i){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Hf(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(ty(c));for(s.sort($x),r=0;r<s.length;r++)t=Kx(s[r],t);return t}function $x(n,e){return n.x-e.x}function Kx(n,e){let t=jx(n,e);if(!t)return e;let i=Gf(t,n);return ws(i,i.next),ws(t,t.next)}function jx(n,e){let t=e,i=-1/0,s,r=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let f=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>i&&(i=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,u=1/0,h;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&or(a<c?r:i,a,l,c,a<c?i:r,a,t.x,t.y)&&(h=Math.abs(a-t.y)/(r-t.x),to(t,n)&&(h<u||h===u&&(t.x>s.x||t.x===s.x&&Jx(s,t)))&&(s=t,u=h)),t=t.next;while(t!==o);return s}function Jx(n,e){return Lt(n.prev,n,e.prev)<0&&Lt(e.next,n,n.next)<0}function Qx(n,e,t,i){let s=n;do s.z===0&&(s.z=Mc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,ey(s)}function ey(n){let e,t,i,s,r,a,o,l,c=1;do{for(t=n,n=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(a>1);return n}function Mc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function ty(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function or(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function ny(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!iy(n,e)&&(to(n,e)&&to(e,n)&&sy(n,e)&&(Lt(n.prev,n,e.prev)||Lt(n,e.prev,e))||Da(n,e)&&Lt(n.prev,n,n.next)>0&&Lt(e.prev,e,e.next)>0)}function Lt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Da(n,e){return n.x===e.x&&n.y===e.y}function Vf(n,e,t,i){let s=Qo(Lt(n,e,t)),r=Qo(Lt(n,e,i)),a=Qo(Lt(t,i,n)),o=Qo(Lt(t,i,e));return!!(s!==r&&a!==o||s===0&&Jo(n,t,e)||r===0&&Jo(n,i,e)||a===0&&Jo(t,n,i)||o===0&&Jo(t,e,i))}function Jo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Qo(n){return n>0?1:n<0?-1:0}function iy(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Vf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function to(n,e){return Lt(n.prev,n,n.next)<0?Lt(n,e,n.next)>=0&&Lt(n,n.prev,e)>=0:Lt(n,e,n.prev)<0||Lt(n,n.next,e)<0}function sy(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Gf(n,e){let t=new wc(n.i,n.x,n.y),i=new wc(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function mf(n,e,t,i){let s=new wc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function no(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function wc(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ry(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Ki=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];vf(e),gf(i,e);let a=e.length;t.forEach(vf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,gf(i,t[l]);let o=Gx.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function vf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function gf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var yr=class n extends tt{constructor(e=new Li([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Te(s,3)),this.setAttribute("uv",new Te(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:oy,v,_=!1,T,A,S,P;d&&(v=d.getSpacedPoints(u),_=!0,f=!1,T=d.computeFrenetFrames(u,!1),A=new C,S=new C,P=new C),f||(m=0,p=0,g=0,x=0);let Z=o.extractPoints(c),w=Z.shape,R=Z.holes;if(!Ki.isClockWise(w)){w=w.reverse();for(let M=0,H=R.length;M<H;M++){let I=R[M];Ki.isClockWise(I)&&(R[M]=I.reverse())}}let q=Ki.triangulateShape(w,R),U=w;for(let M=0,H=R.length;M<H;M++){let I=R[M];w=w.concat(I)}function O(M,H,I){return H||console.error("THREE.ExtrudeGeometry: vec does not exist"),M.clone().addScaledVector(H,I)}let Y=w.length,K=q.length;function $(M,H,I){let D,L,X,j=M.x-H.x,b=M.y-H.y,E=I.x-M.x,V=I.y-M.y,ie=j*j+b*b,re=j*V-b*E;if(Math.abs(re)>Number.EPSILON){let oe=Math.sqrt(ie),Ee=Math.sqrt(E*E+V*V),Me=H.x-b/oe,Pe=H.y+j/oe,Ue=I.x-V/Ee,Le=I.y+E/Ee,te=((Ue-Me)*V-(Le-Pe)*E)/(j*V-b*E);D=Me+j*te-M.x,L=Pe+b*te-M.y;let me=D*D+L*L;if(me<=2)return new be(D,L);X=Math.sqrt(me/2)}else{let oe=!1;j>Number.EPSILON?E>Number.EPSILON&&(oe=!0):j<-Number.EPSILON?E<-Number.EPSILON&&(oe=!0):Math.sign(b)===Math.sign(V)&&(oe=!0),oe?(D=-b,L=j,X=Math.sqrt(ie)):(D=j,L=b,X=Math.sqrt(ie/2))}return new be(D/X,L/X)}let Q=[];for(let M=0,H=U.length,I=H-1,D=M+1;M<H;M++,I++,D++)I===H&&(I=0),D===H&&(D=0),Q[M]=$(U[M],U[I],U[D]);let se=[],ne,ce=Q.concat();for(let M=0,H=R.length;M<H;M++){let I=R[M];ne=[];for(let D=0,L=I.length,X=L-1,j=D+1;D<L;D++,X++,j++)X===L&&(X=0),j===L&&(j=0),ne[D]=$(I[D],I[X],I[j]);se.push(ne),ce=ce.concat(ne)}for(let M=0;M<m;M++){let H=M/m,I=p*Math.cos(H*Math.PI/2),D=g*Math.sin(H*Math.PI/2)+x;for(let L=0,X=U.length;L<X;L++){let j=O(U[L],Q[L],D);G(j.x,j.y,-I)}for(let L=0,X=R.length;L<X;L++){let j=R[L];ne=se[L];for(let b=0,E=j.length;b<E;b++){let V=O(j[b],ne[b],D);G(V.x,V.y,-I)}}}let ge=g+x;for(let M=0;M<Y;M++){let H=f?O(w[M],ce[M],ge):w[M];_?(S.copy(T.normals[0]).multiplyScalar(H.x),A.copy(T.binormals[0]).multiplyScalar(H.y),P.copy(v[0]).add(S).add(A),G(P.x,P.y,P.z)):G(H.x,H.y,0)}for(let M=1;M<=u;M++)for(let H=0;H<Y;H++){let I=f?O(w[H],ce[H],ge):w[H];_?(S.copy(T.normals[M]).multiplyScalar(I.x),A.copy(T.binormals[M]).multiplyScalar(I.y),P.copy(v[M]).add(S).add(A),G(P.x,P.y,P.z)):G(I.x,I.y,h/u*M)}for(let M=m-1;M>=0;M--){let H=M/m,I=p*Math.cos(H*Math.PI/2),D=g*Math.sin(H*Math.PI/2)+x;for(let L=0,X=U.length;L<X;L++){let j=O(U[L],Q[L],D);G(j.x,j.y,h+I)}for(let L=0,X=R.length;L<X;L++){let j=R[L];ne=se[L];for(let b=0,E=j.length;b<E;b++){let V=O(j[b],ne[b],D);_?G(V.x,V.y+v[u-1].y,v[u-1].x+I):G(V.x,V.y,h+I)}}}k(),z();function k(){let M=s.length/3;if(f){let H=0,I=Y*H;for(let D=0;D<K;D++){let L=q[D];ee(L[2]+I,L[1]+I,L[0]+I)}H=u+m*2,I=Y*H;for(let D=0;D<K;D++){let L=q[D];ee(L[0]+I,L[1]+I,L[2]+I)}}else{for(let H=0;H<K;H++){let I=q[H];ee(I[2],I[1],I[0])}for(let H=0;H<K;H++){let I=q[H];ee(I[0]+Y*u,I[1]+Y*u,I[2]+Y*u)}}i.addGroup(M,s.length/3-M,0)}function z(){let M=s.length/3,H=0;B(U,H),H+=U.length;for(let I=0,D=R.length;I<D;I++){let L=R[I];B(L,H),H+=L.length}i.addGroup(M,s.length/3-M,1)}function B(M,H){let I=M.length;for(;--I>=0;){let D=I,L=I-1;L<0&&(L=M.length-1);for(let X=0,j=u+m*2;X<j;X++){let b=Y*X,E=Y*(X+1),V=H+D+b,ie=H+L+b,re=H+L+E,oe=H+D+E;J(V,ie,re,oe)}}}function G(M,H,I){l.push(M),l.push(H),l.push(I)}function ee(M,H,I){fe(M),fe(H),fe(I);let D=s.length/3,L=y.generateTopUV(i,s,D-3,D-2,D-1);ue(L[0]),ue(L[1]),ue(L[2])}function J(M,H,I,D){fe(M),fe(H),fe(D),fe(H),fe(I),fe(D);let L=s.length/3,X=y.generateSideWallUV(i,s,L-6,L-3,L-2,L-1);ue(X[0]),ue(X[1]),ue(X[3]),ue(X[1]),ue(X[2]),ue(X[3])}function fe(M){s.push(l[M*3+0]),s.push(l[M*3+1]),s.push(l[M*3+2])}function ue(M){r.push(M.x),r.push(M.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return ay(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ta[s.type]().fromJSON(s)),new n(i,e.options)}},oy={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new be(r,a),new be(o,l),new be(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[s*3],p=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],d=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new be(a,1-l),new be(c,1-h),new be(f,1-g),new be(x,1-d)]:[new be(o,1-l),new be(u,1-h),new be(p,1-g),new be(m,1-d)]}};function ay(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var _r=class n extends _c{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Ra=class n extends tt{constructor(e=new Li([new be(0,.5),new be(-.5,-.5),new be(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Te(s,3)),this.setAttribute("normal",new Te(r,3)),this.setAttribute("uv",new Te(a,2));function c(u){let h=s.length/3,f=u.extractPoints(t),p=f.shape,g=f.holes;Ki.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,d=g.length;m<d;m++){let y=g[m];Ki.isClockWise(y)===!0&&(g[m]=y.reverse())}let x=Ki.triangulateShape(p,g);for(let m=0,d=g.length;m<d;m++){let y=g[m];p=p.concat(y)}for(let m=0,d=p.length;m<d;m++){let y=p[m];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,d=x.length;m<d;m++){let y=x[m],v=y[0]+h,_=y[1]+h,T=y[2]+h;i.push(v,_,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return ly(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function ly(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var ai=class n extends tt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new C,f=new C,p=[],g=[],x=[],m=[];for(let d=0;d<=i;d++){let y=[],v=d/i,_=0;d===0&&a===0?_=.5/t:d===i&&l===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){let A=T/t;h.x=-e*Math.cos(s+A*r)*Math.sin(a+v*o),h.y=e*Math.cos(a+v*o),h.z=e*Math.sin(s+A*r)*Math.sin(a+v*o),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(A+_,1-v),y.push(c++)}u.push(y)}for(let d=0;d<i;d++)for(let y=0;y<t;y++){let v=u[d][y+1],_=u[d][y],T=u[d+1][y],A=u[d+1][y+1];(d!==0||a>0)&&p.push(v,_,A),(d!==i-1||l<Math.PI)&&p.push(_,T,A)}this.setIndex(p),this.setAttribute("position",new Te(g,3)),this.setAttribute("normal",new Te(x,3)),this.setAttribute("uv",new Te(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Mr=class n extends tt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],u=new C,h=new C,f=new C;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){let x=g/s*r,m=p/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,y=(s+1)*p+g;a.push(x,m,y),a.push(m,d,y)}this.setIndex(a),this.setAttribute("position",new Te(o,3)),this.setAttribute("normal",new Te(l,3)),this.setAttribute("uv",new Te(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var li=class n extends tt{constructor(e=new Ea(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,l=new C,c=new be,u=new C,h=[],f=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Te(h,3)),this.setAttribute("normal",new Te(f,3)),this.setAttribute("uv",new Te(p,2));function x(){for(let v=0;v<t;v++)m(v);m(r===!1?t:0),y(),d()}function m(v){u=e.getPointAt(v/t,u);let _=a.normals[v],T=a.binormals[v];for(let A=0;A<=s;A++){let S=A/s*Math.PI*2,P=Math.sin(S),Z=-Math.cos(S);l.x=Z*_.x+P*T.x,l.y=Z*_.y+P*T.y,l.z=Z*_.z+P*T.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,h.push(o.x,o.y,o.z)}}function d(){for(let v=1;v<=t;v++)for(let _=1;_<=s;_++){let T=(s+1)*(v-1)+(_-1),A=(s+1)*v+(_-1),S=(s+1)*v+_,P=(s+1)*(v-1)+_;g.push(T,A,P),g.push(A,S,P)}}function y(){for(let v=0;v<=t;v++)for(let _=0;_<=s;_++)c.x=v/t,c.y=_/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Ta[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ea(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function cy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var wr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bc=class extends wr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fh,endingEnd:fh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case dh:r=e,o=2*t-i;break;case ph:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case dh:a=e,l=2*i-t;break;case ph:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),x=g*g,m=x*g,d=-f*m+2*f*x-f*g,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-p)*m+(1.5+p)*x+.5*g,_=p*m-p*x;for(let T=0;T!==o;++T)r[T]=d*a[u+T]+y*a[c+T]+v*a[l+T]+_*a[h+T];return r}},Ec=class extends wr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},Sc=class extends wr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},$n=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ea(t,this.TimeBufferType),this.values=ea(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ea(e.times,Array),values:ea(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ia:t=this.InterpolantFactoryMethodDiscrete;break;case sa:t=this.InterpolantFactoryMethodLinear;break;case xl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ia;case this.InterpolantFactoryMethodLinear:return sa;case this.InterpolantFactoryMethodSmooth:return xl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&cy(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===xl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*i,f=h-i,p=h+i;for(let g=0;g!==i;++g){let x=t[h+g];if(x!==t[f+g]||x!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,f=a*i;for(let p=0;p!==i;++p)t[f+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=sa;var bs=class extends $n{};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=ia;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Tc=class extends $n{};Tc.prototype.ValueTypeName="color";var Ac=class extends $n{};Ac.prototype.ValueTypeName="number";var Rc=class extends wr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)dt.slerpFlat(r,0,a,c-o,a,c,l);return r}},io=class extends $n{InterpolantFactoryMethodLinear(e){return new Rc(this.times,this.values,this.getValueSize(),e)}};io.prototype.ValueTypeName="quaternion";io.prototype.DefaultInterpolation=sa;io.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends $n{};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=ia;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Cc=class extends $n{};Cc.prototype.ValueTypeName="vector";var Pc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}},uy=new Pc,Lc=class{constructor(e){this.manager=e!==void 0?e:uy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Lc.DEFAULT_MATERIAL_NAME="__DEFAULT";var $t=class extends tt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Vc="\\[\\]\\.:\\/",hy=new RegExp("["+Vc+"]","g"),Gc="[^"+Vc+"]",fy="[^"+Vc.replace("\\.","")+"]",dy=/((?:WC+[\/:])*)/.source.replace("WC",Gc),py=/(WCOD+)?/.source.replace("WCOD",fy),my=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gc),vy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gc),gy=new RegExp("^"+dy+py+my+vy+"$"),xy=["material","materials","bones","map"],Ic=class{constructor(e,t,i){let s=i||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},At=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hy,"")}static parseTrackName(e){let t=gy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);xy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=Ic;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var g2=new Float32Array(1);var Ca=class{constructor(e,t,i=0,s=1/0){this.ray=new pr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,i=[]){return Dc(e,this,i,t),i.sort(xf),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Dc(e[s],this,i,t);return i.sort(xf),i}};function xf(n,e){return n.distance-e.distance}function Dc(n,e,t,i){if(n.layers.test(e.layers)&&n.raycast(e,t),i===!0){let s=n.children;for(let r=0,a=s.length;r<a;r++)Dc(s[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"161"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="161");var yy=new Jr(-1,1,1,-1,0,1),Wc=class extends tt{constructor(){super(),this.setAttribute("position",new Te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Te([0,2,0,0,2,0],2))}},_y=new Wc,Cn=class{constructor(e){this._mesh=new We(_y,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,yy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Er=n=>new He(n),My=new C(.118,.262,-1).normalize(),ve={uTime:{value:0},uZoom:{value:0},uCam:{value:new C},uHillX:{value:5},uLow:{value:0},uRain:{value:0},uSnow:{value:0},uCloud:{value:0},uSun:{value:0},uDay:{value:0},uWarm:{value:0},uFrost:{value:0},uHeat:{value:0},uFlash:{value:0},uLit:{value:1},uPhase:{value:new be(1,0)},uGreen:{value:new C(1,1,1)},uPtr:{value:new et(0,0,0,0)},uShock:{value:new et(0,0,-99,0)},uCalm:{value:0},uBlast:{value:[0,1,2,3].map(()=>new et(0,0,-99,0))},uBlastOn:{value:0},uSpark:{value:new et(0,0,-40,0)},cSpark:{value:new He(1,.62,.3)},uAmb:{value:new He(1,1,1)},cClk:{value:Er(8327705)},uNoise:{value:null},uMoon:{value:My},cMoon:{value:Er(16771528)},cGlow:{value:Er(9413542)},cMist:{value:Er(4939880)},cZen:{value:Er(726300)},cInk:{value:Er(857369)}};function qf(){let e=new Uint8Array(262144),t=7,i=()=>(t=t*16807%2147483647)/2147483647;for(let r=0;r<e.length;r++)e[r]=i()*255;let s=new es(e,256,256);return s.wrapS=s.wrapT=Yr,s.magFilter=s.minFilter=Dt,s.needsUpdate=!0,s}var Wf=`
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
`,gn=(n,e,t=ve.uHillX.value)=>{let i=(s,r,a)=>(a=Math.min(1,Math.max(0,(a-s)/(r-s))),a*a*(3-2*a));return .22*Math.sin(n*.35+1.3)*Math.cos(e*.3)+.1*Math.sin(n*.9+e*.7)+2.4*i(-14,-62,e)+4.3*Math.exp(-((n-t)**2/190+(e+42)**2/150))};function gt(n){let e=!!n.transparent,t=n.blending===mn,i=new Je({...n,uniforms:{...n.uniforms||{}},vertexShader:Wf+n.vertexShader,fragmentShader:Wf+n.fragmentShader.replace(/}\s*$/," vec4 q_=gl_FragColor; gl_FragColor=(q_.r>=0.&&q_.g>=0.&&q_.b>=0.&&q_.a>=0.)?min(q_,vec4(40.)):vec4(0.);"+(e?"":" gl_FragColor.a=clamp(35./(700.-gl_FragCoord.z*699.95)/60.,0.,1.);")+" }")});return e&&(i.blending=Bt,i.blendSrc=_s,i.blendDst=t?Et:qn,i.blendSrcAlpha=Ss,i.blendDstAlpha=Et),Object.assign(i.uniforms,ve),i}var Kn=n=>()=>(n=n*16807%2147483647)/2147483647;function so(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new tt,c=0;for(let u=0;u<n.length;++u){let h=n[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.morphAttributes[p])}if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,h=[];for(let f=0;f<n.length;++f){let p=n[f].index;for(let g=0;g<p.count;++g)h.push(p.getX(g)+u);u+=n[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Xf(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let p=[];for(let x=0;x<a[u].length;++x)p.push(a[u][x][f]);let g=Xf(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function Xf(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new qt(a,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,p=u.count;f<p;f++)for(let g=0;g<t;g++){let x=u.getComponent(f,g);o.setComponent(f+h,g,x)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var qc=(n,e,t)=>{let i=new tt;return i.setAttribute("position",new Te(n,3)),i.setAttribute("g",new Te(e,4)),i.setIndex(t),i.computeVertexNormals(),i.toNonIndexed()};function ro(n,e,t,i,s=0,r=44){let a=[],o=[],l=[],c=n.length;return n.forEach(([h,f],p)=>{for(let g=0;g<=r;g++){let x=Math.PI/2+(g/r-.5)*Math.PI*2,m=i?0:.0035*Math.sin(x*7+f*1.3+t)+.0025*Math.sin(x*13-f*2.1);if(a.push(e+Math.cos(x)*(h+m)-s*(f-2.85),f,Math.sin(x)*(h+m)),o.push(f,(g/r-.5)*Math.PI*2*n[0][0],t,i),p<c-1&&g<r){let d=p*(r+1)+g;l.push(d,d+r+1,d+1,d+1,d+r+1,d+r+2)}}}),qc(a,o,l)}function As({L:n,h:e,d:t,x:i=0,y:s=0,z:r=0,up:a=0,seed:o=0,kind:l=0,n:c=1,b:u=.018,flare:h=0,roof:f=0,stand:p=!1}){let g=e/2,x=t/2,m=f?[[x,-g],[x,-g+.05],[0,g],[-x,-g+.05],[-x,-g]]:[[x,-g+u],[x,g-u],[x-u,g],[-x+u,g],[-x,g-u],[-x,-g+u],[-x+u,-g],[x-u,-g]],d=[],y=0,v=(_,T)=>{let A=_*n/2+Math.sign(_)*Math.pow(Math.abs(_),8)*h*T[1]/g,S=T[1]+a*Math.pow(Math.abs(_),2.6);return p?[i+T[1],s+A,r+T[0]]:[i+A,s+S,r+T[0]]};m.forEach((_,T)=>{let A=m[(T+1)%m.length],S=[],P=[],Z=[],w=Math.hypot(A[0]-_[0],A[1]-_[1]);for(let R=0;R<=c;R++){let N=R/c*2-1;if(S.push(...v(N,_),...v(N,A)),P.push(N*n/2,y,o,l,N*n/2,y+w,o,l),R<c){let q=R*2;p?Z.push(q,q+1,q+2,q+1,q+3,q+2):Z.push(q,q+2,q+1,q+1,q+2,q+3)}}y+=w,d.push(qc(S,P,Z))});for(let _ of[-1,1]){let T=[],A=[],S=[];m.forEach(P=>{T.push(...v(_,P)),A.push(P[0],P[1],o,l===3?3:5)});for(let P=1;P<m.length-1;P++)_>0!==p?S.push(0,P+1,P):S.push(0,P,P+1);d.push(qc(T,A,S))}return d}function Yf(){let n=[],e=[];for(let t=0;t<=22;t++){let i=t/22;e.push([.262-.05*i+.008*Math.sin(i*3.14),.2+i*5.2])}for(let t of[-1,1]){let i=t*2.15,s=t*.035;n.push(ro(e,i,t*3.7+9,0,s),ro([[.284,.24],[.29,.27],[.283,.98],[.274,1],[.256,1]],i,t+20,1,s),ro([[.292,.86],[.3,.865],[.3,.905],[.29,.91]],i,t+30,1,s)),n.push(ro([[.5,-.1],[.5,.06],[.47,.15],[.4,.22],[.31,.255],[.2,.26]],t*2.245,t+2,2),ro([[.215,5.3],[.3,5.33],[.315,5.36],[.315,5.41],[.29,5.44],[.1,5.44]],i,t+5,0,s));for(let r of[-1,1])n.push(...As({L:.2,h:.075,d:.25,x:t*2.09+r*.31,y:4.735,seed:t*2+r*.7+40,flare:-r*0}),...As({L:.17,h:.05,d:.24,x:t*2.09+r*.3,y:4.375,seed:t*3+r+50}))}return n.push(...As({L:5.95,h:.3,d:.2,y:4.55,seed:1.3,n:4}),...As({L:.72,h:.34,d:.17,y:5.07,seed:4.1,stand:!0})),n.push(...As({L:6.5,h:.3,d:.38,y:5.59,up:.3,seed:6.6,n:36,flare:.07,b:.022}),...As({L:7,h:.17,d:.5,y:5.83,up:.345,seed:8.2,n:36,flare:.06}),...As({L:7.22,h:.2,d:.68,y:6.01,up:.36,seed:11,n:36,flare:.05,kind:3,roof:1})),so(n)}function Zf(){let n=t=>new C(t*2.02,4.2-.42*(1-t*t),.2),e=[];for(let t=0;t<3;t++){let i=[];for(let s=0;s<=110;s++){let r=s/55-1,a=r*31+t*2.0944,o=.046*(1.12-.35*Math.abs(r)),l=n(r);i.push(l.add(new C(0,Math.sin(a)*o,Math.cos(a)*o)))}e.push(new li(new Yn(i),220,.047,7))}return so(e)}var Ua=(()=>{let n=new Image,e=new Xt(n);return e.colorSpace=Wt,e.generateMipmaps=!0,n.onload=()=>{e.needsUpdate=!0},n.src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAADQCAAAAADdOTuRAAAOm0lEQVR4Xu1beXhURRKvOZKQSUgiSQiQcEREiAorK0YOAVkERAE/8AB1UURARAEVFPHCXeVSObxAREQQURAQZEVX5ZAgq4Qb5EgwQggRyEXIPZlJ+3VVv5n33rz35j0w/+w3vz8g87q7qqu7urq6uhoghBBCCOGvwg+M1a5u/VdR08BSxhgre7j+OIzlDBhbHlFfLFrWEYefEuuLw2ZiwLKvrCcOwwUDdrZz/XBwVUgc3A9a4mA3WbvyG6liWCOTTQhmGcAXPrInLDEwjahKaYysTYJpCSp+lPpy1nSnLA0RHBV0vXn1xMAt6B70WGLg1K4d2dt95vdKRVlz8WsV/z+8VevWqS1aJMTF1BZmbV9zRJ+nTbvIdrQtsNxjx3NycnKqeJWoLsuaUVVWVOSMaqycu41j8y2JBQBPSDrD6vJ3Z2SeErZID9mNrTKI/kOXmCZWWGUAQ60xqGtjmcNGSxzKRusw0JlkAIjJ6KDfqerymlp3rbu21n2xuLgo/7cTuqtPnwEkZ6QGcli/K/dUbmm51/SAGDCAxPVdoWTHzkPnClzxU29Hkuda1pgmbQIRT/VwUDXbKZqRF0y0uiR0J/qVyr3AFtXIaAQQOqZCjcfpwzfFAM6Epk2aNklOTm4aG2WDmrxjG74sNOi0bg/Cmsfba901FZWVTlfKjYuoXnUVczUIoOZd8Iz1mXm72soy2Bh0pALQ5pwVBuyf1mc27XcrHH7WZaA7yUfT191s3K3yQrfHW1vrri0/f2q/blWDwQtfohLcW1FaeL7g3MWyu7oBjPys2vqwqGD7gDF2fsU6Dw3W177iVmWMFVlzLrQRtnRhPwf8jTabcpll+jdfdMOlRi27xusQMIf1JMAkqm1r2KzVVd3c/MuyjvGRriY93yxjrHD79L7RmuSMFdjusDuGLaGG61ikKy4uLkbXk/L89NnKsgAmWgzim7dISUlulhDfKMqcjD4UvT5HbciVDJo/0jSlVUurZOX4ecgfRp1yFVlZXZo4nqBkoBzRyueN2JvC1Sr1Vc/BjOeMpt39695DeacLaqpsERGL+iLDrKmuhjExsbGxMTENGzZ0nR+zIUg/emdpSP7DQ71H5jDG3pY1Timhik/KCdpNHEOd4wqp5YU1T6Tj+ZgV8XFN5QZ8vmxIB9ACdHcxNXRypB5kdQdn93ACtKtFGqOwdAH/c02Yv+Zr1JGCtpY52FqJVfkqUviKCDyAPzaE+8g5thKHUymWORBs927n7fOF4nUkcrLdq0kBfcpqdWkc7l6EzfuL1i2JGhvqp/ag+HTmukvisA+bvy+1jRHUuCrFio9SAKC43yVw6IQES3yukE2cEb6I7rqZZS0dwBWqvdgrmHearhHUBbnXLwJAZJteD06d97lXiCBwaqIDgEaR4ztxAjKNx0XDqpIqJWE/tsZBolhufLXIJscEnqX+HtIjjvjeBhNkFVZeYYIwwf4xtXvX6R8DDXh7geOA7HteH7McnqRWPzgBhvymI0TVj1O4/t8iL677QNIvCdq203Y6mVc4kV7C/eN+fa5NiY+010aRE5V5sqqy4MyZnCxxIl87RN7t/HHBzCnHPdirC+2UAu+mvt6gGobUGqWIq5OCjtNQtHGe21QVDxKhhur26mkqCrbqRpICPaUmtIcYiEOPHy3RiZEhK6CKAhNoxX4YICiaPsZwJvw2FQDeV6uBYhNS43mqvUVm+AU2UEkSQPzDJccXjewgdTSpTMWhKk1fi2ZNwbKszlyBwBabEB8fGxsbGxfXICxdBCRKWSwpX8WujC/Rr54yS9XNAzfpnHlsuG0xdv4quOdo9uliyZbp4xhXUvsmdYXZ2prkXEEVizoAhB01ICvHGgdAnLqy+2otDmFrqWFxR17aU2U9dfE6ACTsUhW/p8EgbB1VKrmRCmfq05ShdCFuqdHLlbWlM4/MVIStGox0c/uLCJnjI1mQ92IeS47jxdULfy2qDI+MjE6MdtSU52f/Uiv6etsCeWzjcHuVCI1ezKcubG7iV7HxtKufWPEo1zuyzPpRTeeIY34p5ivpO14rp7Kq5xRbX4Nbxo/rL51fxpECaOsHwtZjMbnP5S+pXLy2u2nb2mR0jTIaqwSJatpvmLxy7xEtP+aKjpPXdjfoHcAIEtKwTgD85+SSkn1BmloPSFiJvnP9sdZ3ghVvBiO0YD6aZpkBhZoDD5KGsCJBeX0zuIgM6F/TsCJBKVKV7hFMwgqDkjpOVD9yc/k4zdfZ3y+fji6+YowFW41qWBki2AwAr9ajAJDsYTPqkz7AKwPrl34IIYQQQgghhBDC/zE0g4Ip0Vn9usQf+eJ8fQk+y4N+dPkYXQbW8rwCQGFxxthUHQ4JF/ZMjLkc8UTwjDEKfwUg+gJjF+ddRtYgv88lBIQeCXN5WekU4+iiEUTyJGPvatdKpWDVd+aj4Wr8V0igdy39CZUfCojSmsUzRGCXXn0pnrzSLEEVXGeJAcXAtPC2EPHeS+Mgrj8O6F9sJonMwfxLGiSbuNCknB9I8kfZ/HhPiDDuUkToSo2l7MN9LP/pgEhzZ8EA8+6sgrTUK24KXPzHty4VEdsF4rDFmLjmOfl6uv78eA+1reRhln6LVYQkDaMYjDXQDVGpb+Qz8fcDKiILSYK3rEsQfie2edkXIaUIzjyVCT1NlI8ZM9DCAOzZfp+hGSOmU3VlMZ4+/8O6BHijV/eYFJxLly7aC5SkKIQHxy1LkIK3Sj4rF5crBFinWnWj8Lv5AFj/9uKODSfvtG+BiisFtketpxQI1rVWaqRzvcmcMzCuN94RDZLKB4v+n8GrOzkolL3O7AiFdaMbei/amPVSs8Yi16tK3CnIQMF4C+Y0UXate5MgZPtaCHBfYEcfxaK1QSSQ5XgVbPJfSr7T9wI2nCjM3YzPAulQFi4m27s6tUttFOUuz8vek2vA0D76vOgvY9mYBtBJZNt9p2VRKEuhelLXiTso/QKR85YkvRZi5/mqlt8HkCbSGk6rMm7AeWXv0bN0M153DzXIj0mTNmPGnmqVR51y+zbmsNa9R/5r2baTwa7XdqUbDNSgE5K00oChc9Tn2SXbcs1efDHPCwbhzAbTlberO3jdG4PkRTNvsTK3YLXiOlWF6/7nnzRWxvUkMlv2RYGaXYunDLu5bSM7LFEWLDPSX/vL/g7jPWgLZeO6nc8P6rcDvy300ZmirCOS2/QwWHIe93tmcmG7jvUnNu15GnM0KO3En7R1l5JBsOS+9iex/icwne3HHbShlMfChBLSDbw/C7iDjEHejOHB/NYk1NEt4eA8yYrw+iucx8Y5hINBSub38CMlHatc9VDgbbcajm24LPkuOZex6mG8PEI4pJFYOZa4yTI6pQxVU/Hz6bxxBeaOD2KM1d2NRFcjTUqf4vadMbbAP9bfCAnNvAXqg+JS75BSFfLi+aGM4aUsPCzIlU6WDOZ8+kI3McZIxvH9hCrdgM128Kl9B/8k72Kxb073igQP4dCaeCMShiqeI05hw4jSrQDwBv5FW+sRHwNWdg9+6UtfsoJ1X3SuTkr5/Zbafc6vP/AvTLZMoaVIy6Xuaf4plSoeCMrgOayHS7T1hE+Pi57y9PCX8G9M7RZeUQ+RFM/Xm5OM7KFgDGivPRNr7zbzsH8YGGsD8Ar+xklFNWZboZ+oMgIAiJm2o5Q4bjS5okmUfchO7L0op84Y6y0NEa/WjkZoGAhHllVfAyI35aSmBJmMeTb2AhilToTxYwjADPzFCbyLfxVHAFwhclQz7bASP2qn2sf8yMtytqh6LccQgNkSgyaUAoBOpTgvsmHi3ObR3jCj9urSPkNJWN0B5kgMRD4OegaRYmc9DNOIBC3EALQs1uBQumXW4GZoLBhrBvChYNCRfINtRETyvm8Sr4P0TMUdyl3Ru2/hiGvEzspzoHg2B6WOQIRIjhOeu1NsFXMFp056ekpKyOHJfHOgXFD7M1vquI0k71JYDPa9ROh+anXwEfqfcnU1YEPVcP808zaNs28S39cop468Xna2qUTDRntPLfnbXHd1ZfAyZvQ+lY4KtGDPdvVTuZMoi6Oz0cm50xuzr1JyF84pwilzEXf7s6wA4GdkQPmjmH9pHmd3+L20NkQAcVDxkOlWmWhsrnnqAHCS1a2QHpvd7iPv2ap6eiFfoUEcFo5x1/o6wYXP70k/JyKD6lWL+zjUTkkXPskYSmTs0+ASbGLbpIRDtC9u0jwyQNq5jOP3LU/7nBis0WSQLH+fMJExr4gHTsY2F9EooL1iei/PQAqTiTRqFR7yZPgOftCOE5qDNa6nXm0HAAdZuOt1R4D2CJ1zYfhZxpb7FhhuHROQknB703y89NPbKaahDPD43Hj3UoDh+weI3qEVeAPzwMQ5vzsA3/YBivXTjMTMS1llKnA9YCyTTBA9OcRQUASJMFsa4mx9HSklCT7QrmGnEzFFPBLIsmJifg80DQshjhJX9aMrTqKvXGj+k04dGcfheOAr/AV/oMJsn4wjA4ONziwcUnypQi6B7CiVgd/DyQulCMFA3P3mTzpc8ttyEG6uIms4omkzvyMt7QN6KU7XkID0IqkxnZBl6WxtxQBIr3wRiZXM8/uXU3qiLyYyPdlYvVkih7+Koiq06/by16XojTrndxZ98+x95/7O0ilQI+xAELmUVJ6EKiE9DeDve6UncIokPZdGVrYiBiY/zoow6SQ8/JzDqZW54hU86xNHTz4ClfcGLgvMtdVCmhiDx6jwI/IkfIgUJ5j7lW3vCzhBq9K1ZeAvYRhjFHQE6PGp73ED4g4qnqbq3Bh1YEH/ZkRE1MXDsECsQQYB5n6AMmnZq//WUzwj2ao3hjHoDwVG6ToK346Qo9ccAH4hndNNXm/Ok141Qk7xwiVH/MeAgXA/9O/PWuyQvw2UoZd0TmEGrQHE8zzaajThmLZT+7F2+CiRGb1TfwoAIBkDCFopzSaQPjOjlK1Xv3BQoXkWY9XdTFDTQcBrvIDDgqt5eK6Zo3QIIYQQQggy/AkcmS4nhP2kYwAAAABJRU5ErkJggg==",e})(),za=`uniform sampler2D uHono;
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
  vec3 bump(vec3 n,vec3 p,float h,float k){ vec3 a=dFdx(p),b=dFdy(p),r1=cross(b,n),r2=cross(n,a); float d=dot(a,r1); vec3 s=sign(d)*(dFdx(h)*r1+dFdy(h)*r2); return normalize(abs(d)*n-k*s); }`;var Xc=(n,e={},t={})=>gt({uniforms:e,...t,vertexShader:"varying vec3 vN,vW,vP; varying vec2 vUv; void main(){ vP=position; vUv=uv; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vN,vW,vP; varying vec2 vUv;
  vec3 env(vec3 d,float rough){ float m=max(dot(d,uMoon),0.); vec3 c=mix(cMist*.75,cZen*1.6,smoothstep(-.05,.6,d.y)); c=mix(c,cInk*.35,smoothstep(.03,-.25,d.y));
    c+=cGlow*.9*exp(-d.y*d.y*38.)*(.5+.5*m); c+=cMoon*(2.6*pow(m,mix(140.,14.,rough))*(1.-rough*.6)+.4*pow(m,6.)); return c; }
  ${n}`});function Na(n,e,t,i=1,s=0){let r=new zt(1,1,40,3);r.translate(.5,0,0);let a=new We(r,gt({side:rt,uniforms:{uL:{value:n},uH:{value:e},uA:{value:i},uS:{value:s},uC:{value:new He(t)}},vertexShader:`uniform float uL,uH,uA,uS; varying vec3 vW; varying float vB,vT; void main(){ float t=position.x; float g=.55+.6*gust((modelMatrix*vec4(0.,0.,0.,1.)).xz); float ph=t*7.-uTime*4.2+uS;
   float a=uA*t*uL; vec3 p=vec3(t*uL*(.72+.22*g), position.y*uH*(1.-.35*t)-t*t*uL*(.75-.6*g)+a*.16*sin(ph), a*.16*cos(ph*.8+position.y*2.)); vB=cos(ph)*.5+.5; vT=t;
   vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:"uniform vec3 uC; varying vec3 vW; varying float vB,vT; void main(){ vec3 c=uC*(.3+.95*vB)+cMoon*.05*vB; gl_FragColor=vec4(applyMist(c,vW),1.); }"}));return a.frustumCulled=!1,a}var wy=`
  // What polished steel would see: sky ahead, hazy moonlit air behind the viewer, dark field below.
  vec3 world(vec3 d,float r){ vec3 c=mix(cMist*.95,cZen*1.5,smoothstep(0.,.75,d.y));
    float cl=fbm(vec2(atan(d.x,d.z)*2.2,d.y*5.)+3.); c*=mix(1.,.55+.95*cl,1.-r*.7);
    c+=cGlow*(.75-.3*r)*exp(-pow((d.y-.06)*mix(7.,3.,r),2.)); c=mix(c,cInk*.7+cMist*.07,smoothstep(.02+.12*r,-.22-.2*r,d.y));
    float m=max(dot(d,uMoon),0.); return c+cMoon*(3.2*pow(m,mix(220.,10.,r))*(1.-.75*r)+.5*pow(m,5.)); }`,Fa=(n,e={})=>{let t=Xc(n,e,{side:rt});return t.fragmentShader=t.fragmentShader.replace("vec3 env(",wy+`
  vec3 env(`),t};function $f(){let n=new vt,e=.72,t=(B,G)=>{B.computeVertexNormals?.();let ee=new We(B,G);return n.add(ee),ee},i=B=>{let G=-B/e;return-.034*G*G},s=150,r=15,a=[],o=[],l=[],c=[];for(let B of[1,-1]){let G=a.length/3;for(let ee=0;ee<=s;ee++){let J=ee/s,fe=-J*e,ue=.0158*(1-.2*J),M=J>.945?(J-.945)/.055:0,H=1-Math.pow(M,1.7);for(let I=0;I<=r;I++){let D=I/r,L=D*2-1,X=-.3,j=L,b,E,V,ie=.0037*(1-.28*J)*(M?Math.max(.1,H):1);if(L<X){let oe=(L+1)/(X+1);b=ie*(.74+.26*oe),E=-.17,V=1}else{let oe=(L-X)/(1-X);b=ie*Math.max(0,1-oe)*(1+.28*oe),E=.28+.16*oe,V=1}j=-1+(L+1)*H;let re=Math.hypot(E,V);if(a.push(i(fe)+j*ue,fe,B*b),l.push(E/re,0,B*V/re),o.push(L,J),ee<s&&I<r){let oe=G+ee*(r+1)+I,Ee=oe+r+1;B>0?c.push(oe,Ee,oe+1,oe+1,Ee,Ee+1):c.push(oe,oe+1,Ee,oe+1,Ee+1,Ee)}}}}let u=new tt;u.setAttribute("position",new Te(a,3)),u.setAttribute("uv",new Te(o,2)),u.setAttribute("normal",new Te(l,3)),u.setIndex(c),n.add(new We(u,Fa(`void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); float u=vUv.x,t=vUv.y,L=t*.72,X=u*.0158;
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
    c*=mix(.45,1.,smoothstep(.0,.035,t)); gl_FragColor=vec4(applyMist(c,vW),1.); }`)));let h=(B,G,ee=0,J=1)=>Fa(`uniform vec3 uC; void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); if(dot(n,v)<0.)n=-n; vec3 q=vP*vec3(${J}.); float a=n2(q.xy*900.+q.z*700.),b=n2(q.zx*900.+q.y*500.); n=normalize(n+vec3(a-.5,b-.5,a-b)*${ee.toFixed(2)});
    vec3 r=reflect(-v,n); float f=pow(max(1.-max(dot(n,v),0.),0.),4.); vec3 c=(world(r,${G.toFixed(2)})*1.15+cMoon*.5*pow(max(dot(n,normalize(v+uMoon+vec3(-.5,.6,1.2))),0.),${(60-50*G).toFixed(1)})*(1.-${(G*.6).toFixed(2)}))*mix(uC,vec3(1.),f*.5); c+=uC*vec3(1.25,.95,.7)*(.03+.20*pow(max(dot(n,normalize(vec3(-.5,.5,.8))),0.),2.5))*step(.1,uC.r-uC.b); c*=.82+.3*a; gl_FragColor=vec4(applyMist(c,vW),1.); }`,{uC:{value:new He(B)}}),f=h(14199118,.38,.1),p=h(12159548,.5,.22),g=h(5986904,.62,.38),x=h(3421244,.42,.08),m=(B,G,ee,J,fe,ue=1,M=8e-4)=>{let H=new Li;H.absellipse(0,0,B-M,G-M,0,Math.PI*2);let I=new yr(H,{depth:ee-M*2,bevelEnabled:!0,bevelSize:M,bevelThickness:M,bevelSegments:3,curveSegments:40});I.rotateX(-Math.PI/2);let D=I.attributes.position;if(ue!==1)for(let L=0;L<D.count;L++){let X=1+(ue-1)*(D.getY(L)/ee);D.setX(L,D.getX(L)*X),D.setZ(L,D.getZ(L)*X)}return I.translate(0,J+M,0),t(I,fe)},d=new Li;[[-.0172,-.003],[-.0172,.003],[-.005,.0052],[.0172,.0012],[.0172,-.0012],[-.005,-.0052]].forEach((B,G)=>G?d.lineTo(...B):d.moveTo(...B));let y=new yr(d,{depth:.027,bevelEnabled:!0,bevelSize:6e-4,bevelThickness:6e-4,bevelSegments:2});y.rotateX(-Math.PI/2),y.translate(0,-.0275,0);let v=h(14199118,.36,.04);v.fragmentShader=v.fragmentShader.replace("vec3 r=reflect(-v,n);","float ln=sin((vP.x+vP.y*.7)*2300.); n=normalize(n+vec3(ln,ln*.7,0.)*.16*step(-.0165,vP.y)); vec3 r=reflect(-v,n);"),t(y,v);let _=(B,G=144)=>{let ee=[];for(let J=0;J<G;J++){let fe=J/G*Math.PI*2,ue=B*(1+.05*Math.cos(4*fe)-.012*Math.cos(8*fe));ee.push(new be(Math.cos(fe)*ue,Math.sin(fe)*ue*.95))}return ee},T=new Li(_(.0392));for(let B of[0,1,2,3]){let G=B*Math.PI/2+Math.PI/4,ee=new ts;ee.absellipse(Math.cos(G)*.0272,Math.sin(G)*.0258,.0074,.0031,0,Math.PI*2,!0,G+Math.PI/2),T.holes.push(ee)}for(let B of[-1,1]){let G=new ts;G.absellipse(B*.0275,0,.0026,.0045,0,Math.PI*2,!0,0),T.holes.push(G)}let A=new yr(T,{depth:.003,bevelEnabled:!0,bevelSize:6e-4,bevelThickness:6e-4,bevelSegments:2,curveSegments:20});A.rotateX(-Math.PI/2),A.translate(0,.003,0),t(A,g);let S=new li(new Yn(_(.0396,72).map(B=>new C(B.x,.0046,B.y)),!0),220,.0027,12,!0);t(S,g);let P=new li(new Yn(_(.0362,72).map(B=>new C(B.x,.007,B.y)),!0),180,45e-5,8,!0);t(P,p);let Z=P.clone();Z.translate(0,-.0049,0),t(Z,p),m(.0212,.0122,.0017,7e-4,f),m(.0212,.0122,.0017,.0074,f);let w=.009,R=.252,N=.0168,q=.0112,U=B=>1-.085*Math.sin(Math.PI*Math.min(1,B*1.05));m(.0186,.0124,.0125,w,x),m(.019,.0128,.0016,w+.0112,p);let O=new Zn(1,1,R,72,60,!0),Y=O.attributes.position;for(let B=0;B<Y.count;B++){let G=Y.getY(B)/R+.5,ee=U(G);Y.setXYZ(B,Y.getX(B)*N*ee,w+.012+G*R,Y.getZ(B)*q*ee)}t(O,Fa(`void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); vec2 q=vec2(atan(vP.x/.0168,vP.z/.0112)*.0142,vP.y)*720.; q.x+=.5*mod(floor(q.y),2.); vec2 id=floor(q),f=fract(q)-.5; float h=texture2D(uNoise,(id+.5)/256.).r; float R=.30+.2*h; float d=length(f); float dome=sqrt(max(0.,1.-d*d/(R*R)));
    n=normalize(n+vec3(f.x,f.y,0.)*1.5*step(d,R)); vec3 c=mix(vec3(.10,.09,.075),vec3(.60,.57,.49)*(.8+.3*h),smoothstep(0.,.5,dome)); float dif=.30+.8*max(dot(n,normalize(vec3(-.45,.55,.8))),0.);
    c=c*dif*(cGlow*1.35+.06)+world(reflect(-v,n),.6)*.16*dome; gl_FragColor=vec4(applyMist(c,vW),1.); }`));let K=10,$=R/(2*K),Q=2*$,se=Fa(`void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); if(dot(n,v)<0.)n=-n; float e=abs(vUv.y*2.-1.);
    vec2 w=vec2(vUv.x*620.,vUv.y*9.); float rib=sin((w.y+abs(fract(w.x*.5)-.5)*2.)*6.2832)*.5+.5, th=sin(w.x*6.2832+w.y*3.)*.5+.5; n=normalize(n+vec3(th-.5,rib-.5,0.)*.28);
    vec3 base=mix(vec3(.006,.007,.009),vec3(.026,.028,.033),rib*.65+th*.35); float dif=.22+.95*max(dot(n,normalize(vec3(-.45,.55,.8))),0.); float sh=pow(max(dot(n,normalize(v+normalize(vec3(-.6,.7,.5)))),0.),18.);
    vec3 c=base*dif*(cGlow*3.2+.15)+cGlow*sh*.10*(.5+.5*th)+world(reflect(-v,n),.9)*.022; c*=1.-.6*smoothstep(.78,1.,e); gl_FragColor=vec4(applyMist(c,vW),1.); }`);for(let B of[1,-1]){let G=K*64,ee=8,J=[],fe=[],ue=[];for(let H=0;H<=G;H++){let I=H/G,D=I*K*Math.PI*2,L=I*R,X=Ce=>B*(Ce-.4*Math.sin(2*Ce)),j=Math.cos(D)**2,b=Math.pow(j,5),V=(Math.round(D/Math.PI)%2===0?1:-1)*B,ie=$*(.97-.56*Math.pow(j,1.2)*1.14),re=.0011+b*(V>0?.0023:6e-4),oe=X(D),Ee=.002,Me=(X(D+Ee)-X(D-Ee))/(2*Ee),Pe=R/(K*Math.PI*2),Ue=Math.hypot(N*Math.cos(oe),q*Math.sin(oe)),Le=Math.hypot(Me*Ue,Pe),te=Me*Ue/Le,me=Pe/Le;for(let Ce=0;Ce<=ee;Ce++){let le=Ce/ee*2-1,xe=le*ie,we=oe-me*xe/Ue*b,Oe=L+xe*(te*Math.sign(Me||1)*b+(1-b)),Ie=re+.001*(1-le*le)*(1+.8*b)-(Math.abs(le)>.99?.0011+re*.6:0),Fe=U(Math.min(1,Math.max(0,Oe/R)));if(J.push(Math.sin(we)*(N*Fe+Ie),w+.012+Math.min(R,Math.max(0,Oe)),Math.cos(we)*(q*Fe+Ie)),fe.push(I*K/12,Ce/ee),H<G&&Ce<ee){let Ve=H*(ee+1)+Ce;ue.push(Ve,Ve+1,Ve+ee+1,Ve+1,Ve+ee+2,Ve+ee+1)}}}let M=new tt;M.setAttribute("position",new Te(J,3)),M.setAttribute("uv",new Te(fe,2)),M.setIndex(ue),t(M,se)}for(let B of[1,-1]){let G=new ai(1,40,24),ee=G.attributes.position;for(let J=0;J<ee.count;J++){let fe=ee.getX(J),ue=ee.getY(J),M=ee.getZ(J),H=1+.16*Math.sin(ue*11+fe*4)+.1*Math.sin(fe*13-ue*6);ee.setXYZ(J,(fe*H+.5*Math.sin(ue*2.6))*.003,ue*.0165,M*H*.0021)}G.translate(0,w+.012+R*(B>0?.4:.62),B*(q*.93+.0011)),t(G,f)}let ne=w+.012+R;m(.0182,.0124,.0016,ne-.0012,p);let ce=new ai(1,56,28,0,Math.PI*2,0,Math.PI/2),ge=ce.attributes.position;for(let B=0;B<ge.count;B++){let G=ge.getY(B),ee=Math.hypot(ge.getX(B),ge.getZ(B))||1,J=Math.pow(Math.max(0,1-G**3.4),.5)/ee;ge.setXYZ(B,ge.getX(B)*J*.018,ne+G*.0118,ge.getZ(B)*J*.0122)}t(ce,x);for(let B of[1,-1]){let G=new Mr(.0026,8e-4,10,24);G.translate(0,ne+.0052,B*.0119),t(G,p)}let k=Na(.34,.013,10688026,.8,1.3);k.position.set(.004,ne+.004,.0128);let z=Na(.26,.011,9048084,1,4.1);return z.position.set(.004,ne+.002,.0118),n.add(k,z),n.userData.cord=[k,z],n.scale.setScalar(1.72),n}function Oa(){let n=new vt;n.add(new We(Yf(),gt({uniforms:{uHono:{value:Ua}},vertexShader:"attribute vec4 g; varying vec4 vG; varying vec3 vN,vW,vP; void main(){ vP=position; vG=g; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec4 vG; varying vec3 vN,vW,vP; ${za} void main(){ float h,gl; vec3 a=timber(vG,vP,h,gl),n=normalize(vN),v=normalize(uCam-vW); if(dot(n,v)<0.)n=-n; n=bump(n,vW,h,.012); float rim=pow(max(1.-max(dot(n,v),0.),0.),2.5),sky=.62+.38*n.y;
    vec3 c=a*(.20+.24*sky)+a*cMoon*.10*max(dot(n,uMoon),0.); c=mix(c,vec3(.6,.64,.67)*.55,uSnow*smoothstep(.55,.9,n.y)); c+=cMoon*(.10+.10*gl)*rim; vec3 m=applyMist(c,vW); gl_FragColor=vec4(mix(c,m,.5),1.); }`})));let e=Xc("void main(){ vec3 n=normalize(vN); vec3 c=vec3(.5,.45,.33)*(.34+.3*n.y+.18*n2(vP.xy*vec2(40.,14.)))+cMoon*.05; gl_FragColor=vec4(mix(c,applyMist(c,vW),.55),1.); }"),t=Xc("void main(){ vec3 c=vec3(.5,.47,.4)*.6+cMoon*.06; gl_FragColor=vec4(mix(c,applyMist(c,vW),.55),1.); }",{},{side:rt});n.add(new We(Zf(),e));for(let i of[-.6,-.2,.2,.6]){let s=new Li;[[0,0],[.2,0],[.2,-.28],[.32,-.28],[.32,-.56],[.44,-.56],[.44,-.86],[.2,-.86],[.2,-.6],[.1,-.6],[.1,-.32],[0,-.32]].forEach((a,o)=>o?s.lineTo(...a):s.moveTo(...a));let r=new We(new Ra(s),t);r.position.set(i*2.02-.1,4.16-.42*(1-i*i),.24),n.add(r)}return n}var oo={uLeaf:{value:0},cL1:{value:new He},cL2:{value:new He}};function Kf(){let n=4242,e=()=>(n=n*16807%2147483647)/2147483647,t=new vt,i=[],s=[],r=[],a=[],o=(..._)=>new C(..._),l=(_,T,A,S,P)=>{let Z=P<2?9:P<4?6:4,w=P<2?9:P<4?6:4,R=_.clone(),N=T.clone().normalize(),q=A/Z,U=S,O=i.length/3,Y=[];for(let $=0;$<=Z;$++){let Q=$/Z,se=S*(1-Q*(P?.62:.5))*(P===0&&$===0?1.65:P===0&&$===1?1.15:1),ne=o(0,1,0).cross(N).lengthSq()<.01?o(1,0,0):o(0,1,0).cross(N).normalize(),ce=N.clone().cross(ne).normalize();for(let ge=0;ge<w;ge++){let k=ge/w*6.2832,z=ne.clone().multiplyScalar(Math.cos(k)).add(ce.clone().multiplyScalar(Math.sin(k))),B=1+(P<2?.16*Math.sin(k*3+$*1.3):0);if(i.push(...R.clone().addScaledVector(z,se*B).toArray()),s.push(...z.toArray()),$<Z){let G=O+$*w+ge,ee=O+$*w+(ge+1)%w;r.push(G,G+w,ee,ee,G+w,ee+w)}}(P>=3||P===2&&Q>.5)&&a.push([R.clone(),P]),$&&$<=Z&&P<5&&(P?Q>.22:Q>.48)&&Y.push([R.clone(),N.clone(),se,Q]),N.add(o((e()-.5)*.42+(P?.02:.05),(e()-.5)*.28+(P>1?-.035:.05),(e()-.5)*.42)).normalize(),R.addScaledVector(N,q)}if(P>=5)return;let K=[0,0,0,0,0,0][P]||(P===0||P===1?5:P===2?4:3);for(let $=0;$<K;$++){let Q=Y[Math.min(Y.length-1,Math.floor(($+.35+e()*.5)/K*Y.length))];if(!Q)continue;let se=($/K+e()*.25)*6.2832+P,ne=o(Math.cos(se),P<2?.42+.25*e():.12+.3*e(),Math.sin(se)*.8),ce=Q[1].clone().multiplyScalar(.5).add(ne.multiplyScalar(P?.85:1.05)).normalize();l(Q[0],ce,A*(.56+.22*e())*(P?1:.92),Q[2]*(.58+.16*e()),P+1)}};l(o(0,-.5,0),o(.16,1,0),3.5,.34,0);let c=new tt;c.setAttribute("position",new Te(i,3)),c.setAttribute("normal",new Te(s,3)),c.setIndex(r);let u="float w=gust(vec2(uHillX,-41.)); float hh=max(p.y-1.,0.)/5.; p.x+=hh*hh*(.10+.22*w)+hh*.05*sin(uTime*1.7+p.y*1.8+p.z)*(.3+w); p.y+=hh*.03*sin(uTime*2.1+p.x*2.);",h=gt({vertexShader:`varying vec3 vN,vW,vP; void main(){ vec3 p=position; vP=p; ${u} vN=normalize(mat3(modelMatrix)*normal); vec4 w2=modelMatrix*vec4(p,1.); vW=w2.xyz; gl_Position=projectionMatrix*viewMatrix*w2; }`,fragmentShader:`varying vec3 vN,vW,vP; void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); float b=n2(vec2(atan(n.x,n.z)*5.,vP.y*13.)); vec3 alb=mix(vec3(.045,.034,.030),vec3(.13,.105,.09),b); alb=mix(alb,vec3(.62,.66,.69),max(uFrost*.7,uSnow)*smoothstep(.15,.6,n.y+.35*b)); float rim=min(pow(1.-max(dot(n,v),0.),2.4),.4);
    vec3 c=alb*(cGlow*(.35+.45*max(n.y,0.)+.25*max(-n.x,0.))+cMist*.35)+cMoon*rim*.16; gl_FragColor=vec4(mix(c*uAmb,applyMist(c,vW),.20),1.); }`}),f=new We(c,h);f.frustumCulled=!1,t.add(f);let p=document.createElement("canvas");p.width=p.height=256;let g=p.getContext("2d");for(let _=0;_<46;_++){let T=e()*6.28,A=Math.sqrt(e())*96,S=128+Math.cos(T)*A,P=128+Math.sin(T)*A,Z=13+e()*9,w=e()*6,R=150+e()*105|0;for(let N=0;N<5;N++)g.fillStyle=`rgba(${R},${R},${R},.97)`,g.beginPath(),g.ellipse(S+Math.cos(w+N*1.257)*Z*.55,P+Math.sin(w+N*1.257)*Z*.55,Z*.52,Z*.38,w+N*1.257,0,7),g.fill();g.fillStyle="rgba(120,120,120,.9)",g.beginPath(),g.arc(S,P,Z*.16,0,7),g.fill()}let x=new vn(p);x.anisotropy=4;let m=3400,d=new $t;d.setAttribute("position",new Te([-.5,-.5,0,.5,-.5,0,-.5,.5,0,.5,.5,0],3)),d.setIndex([0,1,2,1,3,2]);let y=[];for(let _=0;_<m;_++){let T=a[Math.floor(e()*a.length)],A=.26;y.push([T[0].x+(e()-.5)*A*2,T[0].y+(e()-.42)*A*1.6,T[0].z+(e()-.5)*A*2,e()])}y.sort((_,T)=>_[2]-T[2]),d.setAttribute("aO",new bt(new Float32Array(y.flat()),4)),d.instanceCount=m;let v=new We(d,gt({side:rt,uniforms:{uT:{value:x},...oo},vertexShader:`attribute vec4 aO; uniform float uLeaf; varying vec2 vUv; varying vec3 vW,vO; varying float vR; void main(){ vec3 p=aO.xyz; vO=p; vR=aO.w; ${u} float a=aO.w*6.28+.25*sin(uTime*2.+aO.w*30.); float on=smoothstep(aO.w*.8,aO.w*.8+.2,uLeaf); vec2 q=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy*(.30+.24*fract(aO.w*9.))*on; vUv=position.xy+.5; vec4 w2=modelMatrix*vec4(p,1.); vW=w2.xyz; vec4 vv=viewMatrix*w2; vv.xy+=q*1.0*length(modelMatrix[0].xyz); gl_Position=projectionMatrix*vv; }`,fragmentShader:`uniform sampler2D uT; uniform vec3 cL1,cL2; varying vec2 vUv; varying vec3 vW,vO; varying float vR; void main(){ vec4 t=texture2D(uT,vUv); if(t.a<.42) discard; float up=smoothstep(2.0,6.2,vO.y); float core=clamp(length(vO.xz-vec2(.7,0.))/2.4,0.,1.); vec3 alb=mix(cL1,cL2,vR)*(t.r*t.r*.75+.42);
    float sh=(.30+.70*up)*(.50+.50*core)*(.80+.35*vR); vec3 rd=normalize(vW-uCam); float bk=pow(max(dot(rd,uMoon),0.),6.); vec3 c=alb*(cGlow*.95+cMist*.35)*sh+alb*cMoon*(.22+.9*bk)*(.35+.65*core); c=mix(c,vec3(.6,.64,.67),uSnow*.5*up); gl_FragColor=vec4(mix(c*uAmb,applyMist(c,vW),.34),1.); }`}));return v.frustumCulled=!1,t.add(v),t}function jf(){let n=new vt,e=new vt;n.add(e);let t=.6,i={uSit:{value:0},uBow:{value:0},uLook:{value:new be},uBr:{value:0},uUmb:{value:0},uLamp:{value:0},uLampP:{value:new C(.95,.28,.3)}},s=`attribute vec3 aP2,aN2; uniform float uSit,uBow,uBr,uUmb; uniform vec2 uLook; varying vec3 vW,vP,vN; varying vec2 vUv;
   void body(inout vec3 p,inout vec3 n){ float hip=.92-.60*uSit; p.y+=uBr*.010*smoothstep(hip,hip+.5,p.y); float a=uBow*smoothstep(hip-.05,hip+.42,p.y); float q=p.y-hip,c=cos(a),s=sin(a); if(p.y>hip-.05){ p=vec3(p.x,hip+q*c+p.z*s*.9,p.z*c-q*s); n=vec3(n.x,n.y*c+n.z*s,n.z*c-n.y*s); } }
   void turn(inout vec3 p,inout vec3 n){ vec3 o=vec3(0.,1.50-.60*uSit,0.); p-=o; float a=uLook.x,c=cos(a),s=sin(a); p.xz=mat2(c,-s,s,c)*p.xz; n.xz=mat2(c,-s,s,c)*n.xz; a=uLook.y; c=cos(a); s=sin(a); p.yz=mat2(c,-s,s,c)*p.yz; n.yz=mat2(c,-s,s,c)*n.yz; p+=o; }`,r=(k,z={})=>gt({side:rt,uniforms:i,vertexShader:s+`void main(){ vec3 p=mix(position,aP2,uSit),n=normalize(mix(normal,aN2,uSit)); vP=position; vUv=uv; ${z.hat?"turn(p,n);":""} ${z.wind||""} ${z.still?"":"body(p,n);"} vN=normalize(mat3(modelMatrix)*n); vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform float uLamp; uniform vec3 uLampP; varying vec3 vW,vP,vN; varying vec2 vUv; void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); if(dot(n,v)<0.)n=-n; vec3 alb=vec3(.1); float k=1.,glow=0.; ${k}
    float amb=.42+.40*n.y+.22*max(-n.x*.6+n.z*.5,0.); float rim=pow(max(1.-max(dot(n,v),0.),0.),2.6)*max(0.,.35+.65*dot(n,normalize(uMoon+vec3(.5,.5,0.)))); rim=min(rim,.42);
    vec3 tl=uLampP-vW; float ld=length(tl); float lamp=uLamp*max(dot(n,tl/ld)*.75+.25,0.)/(1.+ld*ld*.55);
    vec3 c=alb*k*(cGlow*.95*max(amb,.12)+cMist*.35)+cMoon*(.55*rim)*(.35+alb*2.2)+alb*k*cMoon*glow; vec3 l=alb*k*vec3(1.,.46,.14)*lamp*5.; gl_FragColor=vec4(mix(c*uAmb,applyMist(c,vW),.20)+l,1.); }`}),a=(k,z)=>{let B=new We(k,z);return B.frustumCulled=!1,e.add(B),B},o=(k,z)=>(k.setAttribute("aP2",z.attributes.position),k.setAttribute("aN2",z.attributes.normal),k),l=(k,z)=>{let B=k.clone();return z?z(B):B.translate(0,-t,0),o(k,B)},c=(k,z,B)=>{let G=[],ee=[],J=[];for(let ue=0;ue<=z;ue++)for(let M=0;M<=k;M++)if(G.push(...B(M/k,ue/z)),ee.push(M/k,ue/z),M<k&&ue<z){let H=ue*(k+1)+M;J.push(H,H+k+1,H+1,H+1,H+k+1,H+k+2)}let fe=new tt;return fe.setAttribute("position",new Te(G,3)),fe.setAttribute("uv",new Te(ee,2)),fe.setIndex(J),fe.computeVertexNormals(),fe},u=Math.PI*2,h=c(72,16,(k,z)=>{let B=k*u,G=.6*z,ee=1+.018*Math.sin(B*3+1)+.012*Math.sin(B*7);return[Math.cos(B)*G*ee,.3*(1-Math.pow(z,1.18))-.028*z*z*(1+.6*Math.sin(B*2+.6)),Math.sin(B)*G*ee]});h.rotateZ(.05),h.rotateX(-.1),h.translate(0,1.6,-.02),a(l(h),r("float a=vUv.x*64.,q=vUv.y*15.; float wv=sin(a*3.1416)*.5+.5, rg=smoothstep(.0,.25,fract(q))*smoothstep(1.,.75,fract(q)); float over=step(.5,fract(floor(a)*.5+floor(q)*.5)); alb=mix(vec3(.23,.17,.095),vec3(.60,.47,.28),wv*.55+rg*.45)*(.72+.35*over)*(.8+.4*n2(vec2(a*2.,q*2.))); alb*=mix(1.,.55,smoothstep(.93,1.,vUv.y)); alb=mix(alb,vec3(.62,.66,.69),uSnow*.7*smoothstep(.2,.6,n.y)); k=gl_FrontFacing?1.:.28;",{hat:1})),a(l(new ai(.125,20,14).translate(0,1.57,-.01)),r("alb=vec3(.035,.032,.034);",{hat:1}));let f=k=>(z,B)=>{let G=z*u,ee=Math.pow(B,.62),J=k?.17*B*B:0,fe=.115+.215*Math.min(1,B*5.5)**.6+.115*B+J*1.2,ue=.1+.12*Math.min(1,B*5)**.6+.13*B+J,M=.03*ee*Math.sin(G*11+B*2+Math.sin(G*4))+.006*ee*Math.sin(G*23+3*B),H=1.5-.075*Math.min(1,B*6)-B*(.8+.06*Math.sin(G*3+.7)+.035*Math.sin(G*7));return[Math.cos(G)*(fe+M),k?Math.max(.035+.02*Math.sin(G*11),H-t):H,Math.sin(G)*(ue+M)]};a(o(c(132,40,f(0)),c(132,40,f(1))),r("float th=sin(vUv.x*900.)*sin(vP.y*520.); alb=mix(vec3(.050,.060,.074),vec3(.094,.104,.118),n2(vec2(vUv.x*26.,vP.y*7.)))*(1.+.16*th); alb=mix(alb,vec3(.24,.20,.15),smoothstep(.86,.99,vUv.y)*.35*n2(vec2(vUv.x*40.,vP.y*18.))); alb=mix(alb,vec3(.30,.035,.03),smoothstep(.955,.965,vUv.y)*.7); alb=mix(alb,vec3(.5,.54,.58),uSnow*.45*smoothstep(.35,.0,vUv.y)); float fold=sin(vUv.x*6.2832*11.+vUv.y*2.+sin(vUv.x*25.)); k=mix(1.,.55+.55*(fold*.5+.5),smoothstep(.08,.5,vUv.y))*(gl_FrontFacing?1.:.4);",{wind:"float g=gust((modelMatrix*vec4(0.,0.,0.,1.)).xz)*(1.+.5*uRain); float f=uv.y*uv.y*mix(1.,.28,uSit); float sd=.35+.65*smoothstep(-.5,.5,position.x); float wv=sin(uTime*2.7+position.y*5.-position.x*4.); p.x+=f*sd*(.16+.34*g+.07*wv*(.4+g)); p.y+=f*sd*(.06+.16*g)*(.6+.4*wv); p.z+=f*.06*sin(uTime*2.1+position.x*7.)*(.4+g);"})),a(l(new Mr(.135,.045,12,36).rotateX(Math.PI/2).translate(0,1.475,-.005)),r("alb=vec3(.30,.030,.028)*(.6+.6*n2(vP.xy*60.));"));let p=r("float pl=abs(fract(vUv.x*9.)-.5)*2.; alb=mix(vec3(.030,.032,.038),vec3(.088,.088,.094),smoothstep(.1,.8,pl))*(.85+.3*n2(vP.xy*40.)); alb=mix(alb,vec3(.20,.16,.11),smoothstep(.80,1.,vUv.y)*.5);",{still:1,wind:"float g=gust((modelMatrix*vec4(0.,0.,0.,1.)).xz); p.x+=uv.y*uv.y*(.03+.07*g)*(.7+.3*sin(uTime*3.3+position.y*8.))*(1.-uSit);"});for(let k of[-1,1]){let z=(ee,J)=>{let fe=ee*u,ue=.125+.075*J,M=.014*J*Math.sin(fe*9);return[k*(.085+.105*J)+Math.cos(fe)*(ue+M),.88-.76*J+.015*Math.sin(fe*3),-.02+k*.05*J+Math.sin(fe)*(ue*.9+M)]},B=(ee,J)=>{let fe=ee*u,ue=J*Math.PI/2,M=Math.sin(ue),H=.01*J*Math.sin(fe*9);return[k*.22+Math.cos(fe)*(M*.3+H),.015+.25*Math.pow(Math.max(0,Math.cos(ue)),.75),-.16+Math.sin(fe)*(M*.24+H)]};a(o(c(54,18,z),c(54,18,B)),p);let G=new Aa(.047,.15,6,14).rotateX(Math.PI/2).scale(1,.7,1).translate(k*.195,.045,-.03+k*.05);a(l(G,ee=>{ee.scale(.3,.3,.3),ee.translate(-k*.02,.02,-.18)}),r("alb=mix(vec3(.16,.13,.085),vec3(.05),step(.5,fract(vP.z*26.)))*.9;",{still:1}))}let g=k=>new Yn(k.map(z=>new C(...z))),x=g([[.16,.99,-.3],[0,.975,-.05],[-.24,.93,.16],[-.5,.845,.35],[-.76,.735,.5]]),m=g([[-.3,1.24,.1],[-.345,1,.14],[-.4,.68,.19],[-.465,.35,.24],[-.54,.02,.3]]),d=r("float s=vUv.x; alb=s<.26?mix(vec3(.02),vec3(.40,.37,.31),step(.62,abs(fract(s*34.)-.5)*2.*abs(sin(vUv.y*6.2832)))):vec3(.055,.012,.012); k=1.15; if(s>.965||abs(s-.275)<.012)alb=vec3(.48,.34,.12); ");a(o(new li(x,80,.0215,14),new li(m,80,.0215,14)),d);let y=k=>new Zn(.062,.062,.011,30).applyQuaternion(new dt().setFromUnitVectors(new C(0,1,0),k.getTangentAt(.27))).translate(...k.getPointAt(.27).toArray());a(o(y(x),y(m)),r("alb=vec3(.16,.14,.11);"));let v="uniform float uDr; vec3 umb(vec3 q){ float up=smoothstep(0.,.45,uUmb); float a=mix(-.62,-.085,up),c=cos(a),s=sin(a); q.xy=mat2(c,-s,s,c)*q.xy; a=mix(.5,-.27,up); c=cos(a); s=sin(a); q.yz=mat2(c,s,-s,c)*q.yz; return q+vec3(mix(.50,mix(.70,.30,smoothstep(.55,1.,uUmb)),up),mix(.62,1.21,up)-.60*uSit+uBr*.01,mix(-.10,-.12,up)); }",_="alb*=1.-.25*uRain; ",T=c(144,22,(k,z)=>[k,z,0]);l(T,()=>{});let A=gt({side:rt,uniforms:i,vertexShader:s+v.replace("uniform float uDr; ","")+`void main(){ float a=uv.x*6.2832,v=uv.y; float op=smoothstep(.50,1.,uUmb); op+=.10*sin(op*3.1416)*op; float th=mix(.075,1.30,op); float rib=abs(sin(a*9.)); float R=.86*v; float sag=(1.-rib)*.0; float r=R*sin(th)*(1.-.035*v*(1.-rib)*op),y=-R*cos(th)-.05*v*v*op-.018*(1.-rib)*v*op; r*=1.+(1.-op)*.35*(1.-rib)*v; float fl=.006*v*v*sin(uTime*9.+a*5.)*op*(.5+uRain);
     vec3 q=vec3(cos(a)*r,1.16+y+fl,sin(a)*r); vec3 n=normalize(vec3(cos(a)*cos(th),sin(th)+.12,sin(a)*cos(th))); n=normalize(n+vec3(-sin(a),0.,cos(a))*cos(a*9.)*sin(a*9.)*.5); vP=q; vUv=uv; vec3 p=umb(q); vN=normalize(mat3(modelMatrix)*n); vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform float uLamp; uniform vec3 uLampP; varying vec3 vW,vP,vN; varying vec2 vUv; void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); bool und=dot(n,v)<0.; if(und)n=-n; float rb=abs(fract(vUv.x*18.)-.5)*2.; vec3 red=vec3(.50,.040,.030)*(.82+.3*n2(vec2(vUv.x*70.,vUv.y*12.))),cr=vec3(.74,.66,.50); float band=smoothstep(.50,.52,vUv.y)*smoothstep(.70,.68,vUv.y); vec3 alb=mix(red,cr,band); alb=mix(alb,vec3(.07,.035,.03),smoothstep(.11,.09,vUv.y)); alb=mix(alb,alb*.42,smoothstep(.86,.98,rb)); alb=mix(alb,vec3(.16,.03,.025),smoothstep(.965,.975,vUv.y)); alb=mix(alb,vec3(.66,.70,.73),uSnow*.8*smoothstep(.25,.7,n.y)*(und?0.:1.)*(.6+.5*n2(vUv*vec2(30.,9.))));
     float amb=.5+.45*n.y; float sp=pow(max(dot(reflect(-v,n),normalize(vec3(-.3,.8,.2))),0.),24.)*uRain; vec3 c=alb*(cGlow*(und?.42:1.0)*amb+cMist*.3)+alb*cMoon*(und?.42:.20)+cGlow*sp*.5; vec3 tl=uLampP-vW; float ld=length(tl); vec3 l=und?alb*vec3(1.,.46,.14)*uLamp*3.2/(1.+ld*ld*.6):vec3(0.); gl_FragColor=vec4(mix(c*uAmb,applyMist(c,vW),.20)+l,1.); }`}),S=a(T,A),P=c(10,14,(k,z)=>[Math.cos(k*u)*.0125,-.2+z*1.4,Math.sin(k*u)*.0125]);l(P,()=>{});let Z=a(P,r("alb=mix(vec3(.30,.21,.10),vec3(.46,.35,.19),step(.12,fract(vP.y*7.)));",{still:1,wind:"p=umb(position);"}));Z.material.vertexShader=Z.material.vertexShader.replace("void main(){",v.replace("uniform float uDr; ","")+" void main(){");let w=g([[.2,1.39,0],[.37,1.25,0],[.42,1.17,-.07],[.315,1.23,-.12]]),R=new li(w,24,.062,14),N=a(l(R),r("alb=mix(vec3(.060,.070,.084),vec3(.10,.11,.124),n2(vP.xy*30.)); if(vUv.x>.86)alb=vec3(.34,.22,.15);",{wind:"p=mix(vec3(.16,1.25-.60*uSit,0.),p,smoothstep(0.,.45,uUmb)); p.x+=.38*(1.-smoothstep(.55,1.,uUmb))*smoothstep(.35,1.,uv.x)*smoothstep(0.,.45,uUmb);"})),q=new $t;q.setAttribute("position",new Te([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),q.setIndex([0,1,2,1,3,2]),q.setAttribute("aO",new bt(new Float32Array([...Array(26)].flatMap((k,z)=>[(z+.5)/26,z*.618%1])),2)),q.instanceCount=26;let U=new We(q,gt({transparent:!0,depthWrite:!1,uniforms:i,vertexShader:`attribute vec2 aO; uniform float uSit,uUmb,uBr; varying float vA; varying vec2 vQ; ${v.replace("uniform float uDr; ","")} void main(){ float a=aO.x*6.2832,f=fract(uTime*(.9+.5*aO.y)+aO.y*7.); vec3 q=vec3(cos(a)*.815,1.16-.28,sin(a)*.815); vec3 p=umb(q); p.y-=f*f*1.9; p.y=max(p.y,.02); vec4 w=viewMatrix*modelMatrix*vec4(p,1.); w.xy+=vec2(position.x*.010,position.y*.13*(.3+f)); vA=uRain*smoothstep(.9,1.,uUmb)*smoothstep(0.,.08,f)*(1.-f*.7); vQ=position.xy; gl_Position=projectionMatrix*w; }`,fragmentShader:"varying float vA; varying vec2 vQ; void main(){ float a=vA*(1.-vQ.x*vQ.x)*.55; if(a<.01)discard; gl_FragColor=vec4((cGlow+cMoon*.2)*mix(vec3(1.),uAmb,.3),a); }"}));U.frustumCulled=!1,U.renderOrder=4,e.add(U);let O=[.78,0,.1],Y=c(28,14,(k,z)=>{let B=k*u,G=.105+.035*Math.sin(z*Math.PI)+.006*Math.cos(z*44);return[O[0]+Math.cos(B)*G,.07+z*.36,O[2]+Math.sin(B)*G]});l(Y,()=>{});let K=r("float rb=.5+.5*cos(vUv.y*44.); alb=mix(vec3(.62,.54,.40),vec3(.40,.32,.22),rb*.5);",{still:1});K.fragmentShader=K.fragmentShader.replace(/ gl_FragColor=vec4\(mix/," float fk=.90+.07*sin(uTime*9.1)+.05*sin(uTime*23.7+1.); float hot=exp(-pow((vUv.y-.36)*2.3,2.)); l=vec3(1.,.47,.13)*(1.1+2.5*hot)*uLamp*fk*(.82+.18*(1.-rb)); gl_FragColor=vec4(mix"),a(Y,K).userData.lamp=1;for(let[k,z,B]of[[.05,.04,.095],[.445,.035,.088]]){let G=new Zn(B,B*1.05,z,24).translate(O[0],k,O[2]);a(l(G,()=>{}),r("alb=vec3(.055,.035,.028);",{still:1})).userData.lamp=1}let $=new Mr(.085,.009,8,24,Math.PI).translate(O[0],.46,O[2]);a(l($,()=>{}),r("alb=vec3(.07,.045,.03);",{still:1})).userData.lamp=1;let Q=new We(new zt(1,1),gt({transparent:!0,depthWrite:!1,blending:mn,uniforms:i,vertexShader:`varying vec2 vQ; void main(){ vQ=position.xy*2.; vec4 w=viewMatrix*modelMatrix*vec4(${O[0].toFixed(2)},.26,${O[2].toFixed(2)}+.02,1.); w.xy+=position.xy*vec2(4.6,3.6); w.z+=.25; gl_Position=projectionMatrix*w; }`,fragmentShader:"uniform float uLamp; varying vec2 vQ; void main(){ float d=length(vQ); float fk=.90+.07*sin(uTime*9.1)+.05*sin(uTime*23.7+1.); float a=(exp(-d*d*9.)*.34+exp(-d*d*2.6)*.11)*smoothstep(1.,.5,d)*uLamp*fk; gl_FragColor=vec4(vec3(1.,.44,.13)*a,1.); }"}));Q.frustumCulled=!1,Q.renderOrder=6,Q.userData.lamp=1,e.add(Q),e.rotation.y=.38,e.scale.setScalar(1.62);let se=Na(1.75,.17,12064795,.9,7.7),ne=Na(1.35,.12,9245206,1,2.2);n.add(se,ne);let ce={sit:0,umb:0,bow:0,bowT:9,lookX:0,lookY:0,gx:0,gy:0,next:14,t:0},ge=k=>k*k*k*(k*(k*6-15)+10);return n.userData={K:i,S:ce,bow(){ce.bowT>2.8&&(ce.bowT=0)},update(k,z){ce.t+=k;let B=(L,X,j)=>L<X?Math.min(X,L+k/j):Math.max(X,L-k/j);ce.sit=B(ce.sit,z.away?1:0,z.away?3:2.2),ce.umb=B(ce.umb,z.wet?1:0,2.4),ce.bowT+=k;let G=ce.bowT<2.8?Math.sin(Math.PI*Math.min(1,ce.bowT/2.8))**1.4*.82:0;ce.t>ce.next&&(ce.gx=(Math.random()-.5)*.9,ce.gy=(Math.random()-.6)*.18,ce.next=ce.t+7+Math.random()*12,setTimeout(()=>{ce.gx=ce.gy=0},2600));let ee=1-Math.exp(-k*2.4),J=z.near?z.lx:ce.gx,fe=z.near?z.ly:ce.gy;ce.lookX+=(J-ce.lookX)*ee,ce.lookY+=((z.away?.16:0)+fe-ce.lookY)*ee;let ue=ge(ce.sit);i.uSit.value=ue,i.uBow.value=G+.46*Math.sin(Math.PI*ce.sit)**1.3+.05*ue,i.uLook.value.set(ce.lookX,ce.lookY),i.uBr.value=Math.sin(ce.t*(z.away?1.05:1.5)),i.uUmb.value=ce.umb,i.uLamp.value+=(z.lamp-i.uLamp.value)*(1-Math.exp(-k*1.2));let M=ce.umb>.004;S.visible=Z.visible=N.visible=U.visible=M,n.updateMatrixWorld(),e.localToWorld(i.uLampP.value.set(...O).setY(.3));let H=(.92-t*ue)*1.62,I=(1.475-t*ue)*1.62-H,D=i.uBow.value;for(let[L,X,j,b]of[[se,.1,-.05,0],[ne,.08,.06,-.04]])L.position.set(X,H+I*Math.cos(D)+b,j-I*Math.sin(D))}},n}var rn=(n,e,t)=>new C(n,e,t),Yc=Math.PI,jn=(n,e,t)=>Math.min(t,Math.max(e,n)),Rs={io:n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,out:n=>1-Math.pow(1-n,3),hard:n=>1-Math.pow(1-n,6),in:n=>n*n*n,lin:n=>n},by=1.238,Ey=.5,Sy=(n,e=0,t=0)=>new dt().setFromEuler(new ri(t,e,n,"YXZ"));function Ty(n,e){let t=$f(),i=[],s=new Set;return t.traverse(r=>{if(!r.isMesh)return;let a=r.material;if(s.has(a)){i.push([r,a,/varying vec3 vN,vW,vP/.test(a.fragmentShader)]);return}s.add(a);let o=/varying vec3 vN,vW,vP/.test(a.fragmentShader);Object.assign(a.uniforms,{uTint:{value:new He(...n)},uPiece:{value:0},uCutY:{value:-.4},uFade:{value:0}}),a.fragmentShader=`uniform vec3 uTint; uniform float uPiece,uCutY,uFade;
`+a.fragmentShader.replace(" vec4 q_=gl_FragColor;",`${o?" if(uPiece*(vP.y-uCutY)<0.) discard;":""} if(uFade>0.&&n2(gl_FragCoord.xy*.31)<uFade) discard; gl_FragColor.rgb*=uTint; vec4 q_=gl_FragColor;`),!o&&e&&a.uniforms.uC&&a.uniforms.uC.value.set(e),i.push([r,a,o])}),{k:t,mats:i,set(r,a){i.forEach(([,o])=>o.uniforms[r].value=a)}}}var Jf=(n,e,t,i,s)=>{let r=1-s;return n.clone().multiplyScalar(r*r*r).addScaledVector(e,3*r*r*s).addScaledVector(t,3*r*s*s).addScaledVector(i,s*s*s)},Ay={dusk:{hit:[[2,.8],[2.33,1],[2.71,1],[3.12,.85]],cut:4.21,end:6.85},day:{hit:[[2.08,.9],[2.6,.85],[3,.9]],cut:3.79,end:7.05}};function Qf(n,e,t,i){let r=new vt,a=Ty([1,1,1]);r.add(a.k),r.position.copy(t.p),r.quaternion.copy(t.q),n.add(r);let o=new vt;n.add(o);let l=180,c=new $t;c.setAttribute("position",new Te([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),c.setIndex([0,1,2,1,3,2]);let u=new Float32Array(l*3),h=new Float32Array(l*3),f=new Float32Array(l),p=new Float32Array(l);c.setAttribute("aP",new bt(u,3)),c.setAttribute("aV",new bt(h,3)),c.setAttribute("aL",new bt(f,1)),c.instanceCount=l;let g={uSz:{value:1}},x=new We(c,gt({uniforms:g,transparent:!0,depthWrite:!1,blending:mn,vertexShader:`attribute vec3 aP,aV; attribute float aL; uniform float uSz; varying float vL; varying vec2 vQ; void main(){ vL=aL; vQ=position.xy; vec4 v=viewMatrix*vec4(aP,1.); vec3 vv=mat3(viewMatrix)*aV; vec2 d=normalize(vv.xy+vec2(1e-4)); float L=(.015+.03*length(aV))*aL*uSz; float w=.0055*uSz*step(.001,aL);
      v.xy+=d*position.y*L*-1.+vec2(-d.y,d.x)*position.x*w; gl_Position=projectionMatrix*v; }`,fragmentShader:"varying float vL; varying vec2 vQ; void main(){ float a=(1.-vQ.x*vQ.x)*vL*(.4+.6*(1.-vQ.y)); gl_FragColor=vec4(vec3(1.,.78,.45)*a*2.6,1.); }"}));x.frustumCulled=!1,x.renderOrder=10,o.add(x);let m=0;function d(le,xe,we){for(let Oe=0;Oe<xe;Oe++){let Ie=m++%l,Fe=Math.random()*Yc*2,Ve=(Math.random()-.5)*1.2,Xe=(1+Math.random()*2.6)*we;u.set(le.toArray(),Ie*3),h.set([Math.cos(Fe)*Math.cos(Ve)*Xe,Math.sin(Fe)*Math.cos(Ve)*Xe+.8,Math.sin(Ve)*Xe*.6],Ie*3),p[Ie]=.25+Math.random()*.35,f[Ie]=1}}let y=!0,v=t.p,_=-1,T=0,A=0,S=-1,P=0,Z=-1,w=rn(0,0,0),R=rn(),N=rn(),q=Sy(-.4,.6,.2),U=new et,O=new et,Y=new et,K=null,$=null,Q={},se="cut",ne=null,ce=0,ge=!1,k=document.createElement("video");k.muted=!0,k.playsInline=!0,k.preload="auto",Object.assign(k.style,{position:"fixed",left:"0",top:"0",width:"64px",height:"40px",opacity:"0",pointerEvents:"none"}),queueMicrotask(()=>{let le=document.getElementById("scene");le?le.after(k):document.body.prepend(k)});let z={},B=null;function G(le){let xe=new Image;xe.onload=()=>{z[le]=xe},xe.src="fight-"+le+".jpg"}for(let le of["dusk","day"])fetch("fight-"+le+".mp4").then(xe=>xe.ok?xe.blob():null).then(xe=>{xe&&xe.size>1e4&&(Q[le]=URL.createObjectURL(xe),G(le))}).catch(()=>{});let ee=0,J=0,fe=0,ue=le=>le+.4*le*(1-le),M=0,H=!1,I=!1,D=0,L=0,X=0,j=0,b=0,E=0,V=-1,ie=rn();function re(le){ie.set(i.ron.position.x-.7,i.ron.position.y+2,i.ron.position.z+.4),ve.uBlast.value[E++%4].set(ie.x,ie.z,ve.uTime.value,.62*le),ve.uBlastOn.value=1,j=Math.max(j,1.15*le),ve.cSpark.value.setRGB(1,.62,.3),X=Math.max(X,.13*le),A=Math.max(A,.03*le),g.uSz.value=5,d(ie,le>1?90:30,le>1?2.4:1.5)}function oe(le){let xe=Ay[B],we=k.currentTime;if(ce>0&&!ge){for(;M<xe.hit.length&&we>=xe.hit[M][0];)re(xe.hit[M++][1]);!H&&we>=xe.cut&&(H=!0,re(1.9),ve.cSpark.value.setRGB(1,.9,.82),X=.75,A=.075,b=1,V=0,T=.13,Z=_,P=3,k.pause()),!I&&we>=xe.end&&(I=!0)}Ee(le)}function Ee(le){let xe=(Ie,Fe,Ve)=>Ie+(Fe-Ie)*(1-Math.exp(-le*Ve)),we=_<0?0:H?V<2.6?-.45:0:_>.25?1:0;D=xe(D,we,H?2.4:2.2),ve.uCalm.value=Math.abs(D)<.002?0:D,L=xe(L,_>=0&&!H&&_>.25?1:0,H?1.6:1.7),X=X<.004?0:X*Math.exp(-le*5.5),j=j<.004?0:j*Math.exp(-le*7),b=b<.01?0:b*Math.exp(-le*6),ve.uSpark.value.set(ie.x,ie.y,ie.z,j),V>=0&&(V+=le,V>7&&(V=-1,ve.uBlastOn.value=0));let Oe=b*7;for(let Ie of["home","song"]){let Fe=document.getElementById(Ie);Fe&&(Fe.style.translate=b?`${(Math.sin(b*31)*Oe).toFixed(1)}px ${(Math.cos(b*23)*Oe*.6).toFixed(1)}px`:"")}}let Me=()=>{ee++,!ge&&k.requestVideoFrameCallback&&k.requestVideoFrameCallback(Me)};k.addEventListener("playing",()=>{k.requestVideoFrameCallback?k.requestVideoFrameCallback(Me):setTimeout(()=>{ee=2},120)}),k.addEventListener("ended",()=>{ge=!0,window.__fightClear=!1});function Pe(){let le=innerWidth,xe=innerHeight,we=.4;U.set(le*.56,xe*.46,Math.cos(we),Math.sin(we)),Y.w=le*1.75}let Ue=()=>["home","song"].map(le=>document.getElementById(le)).filter(le=>le&&getComputedStyle(le).display!=="none");function Le(le){let xe=U.x,we=U.y,Oe=U.z,Ie=U.w,Fe=-Ie,Ve=Oe,Xe=Y.w,W=xe+Fe*Xe,Ae=we+Ve*Xe,Re=[];for(let ke=0;ke<=48;ke++){let ct=-1.3+2.6*ke/48,_t=-Fe*Math.cos(ct)+Oe*Math.sin(ct),Ot=-Ve*Math.cos(ct)+Ie*Math.sin(ct);Re.push([W+_t*Xe,Ae+Ot*Xe,_t,Ot])}return"polygon("+(le<0?Re.map(ke=>[ke[0],ke[1]]).concat(Re.slice().reverse().map(ke=>[ke[0]+ke[2]*6e3,ke[1]+ke[3]*6e3])):Re.map(ke=>[ke[0],ke[1]]).concat([[W,Ae]])).map(ke=>ke[0].toFixed(0)+"px "+ke[1].toFixed(0)+"px").join(",")+")"}function te(le){let xe=Ue();if(le<=0){K&&(K.forEach(Xe=>Xe.remove()),K=$=null,xe.forEach(Xe=>{Xe.style.clipPath="",Xe.style.translate=""}));return}K||($=xe.map(Xe=>Xe.getBoundingClientRect()),K=xe.map(Xe=>{let W=Xe.cloneNode(!0);return W.style.pointerEvents="none",W.setAttribute("aria-hidden","true"),Xe.after(W),W}));let we=-U.w,Oe=U.z,Ie=(we+U.z*.45)*le,Fe=(Oe+U.w*.45)*le,Ve=Xe=>Xe.getBoundingClientRect();xe.forEach((Xe,W)=>{let Ae=$[W];Xe.style.clipPath=Le(-1).replace(/(-?\d+)px (-?\d+)px/g,(Ge,ke,ct)=>+ke-Ae.left+"px "+(+ct-Ae.top)+"px"),Xe.style.translate=(-Ie).toFixed(1)+"px "+(-Fe).toFixed(1)+"px";let Re=K[W];Re.style.clipPath=Le(1).replace(/(-?\d+)px (-?\d+)px/g,(Ge,ke,ct)=>+ke-Ae.left+"px "+(+ct-Ae.top)+"px"),Re.style.translate=Ie.toFixed(1)+"px "+Fe.toFixed(1)+"px"})}function me(le,xe){ve.uShock.value.set(le.x,le.z,ve.uTime.value,xe)}let Ce={vid:k,texReady:!1,get ronA(){return se==="film"&&_>=0?ue(1-J):1},get hideRonin(){return se==="film"&&_>=0&&J>=1},get plate(){return z[B]||null},get filmOn(){return se==="film"&&_>=0},get filmA(){return se==="film"&&_>=0?ce:0},get active(){return _>=0},get dim(){return L},get flash(){return X},get age(){return V},from:ie,get struck(){return H},get hits(){return M},ready:!0,camOff:w,get impact(){return P},zoom:0,look:R,L:U,S:O,C:Y,start(){return _>=0?!1:(B=ve.uDay.value>.02?"day":"dusk",ne=z[B]&&Q[B]||null,se=ne?"film":"cut",ge=!1,ce=0,ee=0,J=0,fe=0,M=0,H=!1,I=!1,ve.uBlast.value.forEach(le=>le.w=0),window.__fightClear=!!ne,ne&&(k.src=ne,k.currentTime=0),_=0,S=-1,Pe(),O.set(0,0,0,0),Y.x=Y.y=Y.z=0,!0)},tick(le){if(_<0)return V>=0||D||L>.001?Ee(le):ve.uCalm.value=Math.max(0,ve.uCalm.value-le*.8),1;if(T>0)return T-=le,P=Z>=0?se==="film"?3:T>.07?1:2:0,0;if(P=0,Z=-1,se==="film"&&_>=1.35&&_<4.55){y=!1;let Ie=i.ron.userData.S,Fe=Ie.umb<.02&&Ie.sit<.02||fe>3;if(J<=0&&!ge&&(fe+=le)>7&&(ge=!0,window.__fightClear=!1),Fe&&k.paused&&!ge&&!I&&k.play().catch(()=>{ge=!0,window.__fightClear=!1}),I?(J=Math.max(0,J-le/.45),J<=0&&(ge=!0,window.__fightClear=!1)):ge?J=0:ee>=2&&Ce.texReady&&(J=Math.min(1,J+le/.45)),ce=ue(J),oe(le),A*=Math.exp(-le*9),w.set((Math.random()-.5)*A,(Math.random()-.5)*A,0),ge&&ce<=0)k.pause(),_=4.55,S=4.55-.001;else return S=_,1}_+=le;let xe=i.ron;if(xe.updateMatrixWorld(!0),xe.localToWorld(N.set(.42,1.45,.3)),_<.35)y=!0,r.position.copy(v).add(rn(0,.1*Rs.io(_/.35),0)),r.quaternion.copy(t.q);else if(_<1.35){let Ie=(_-.35)/1,Fe=Rs.io(Ie),Ve=v.clone().lerp(N,.2).add(rn(0,3.2,0)),Xe=v.clone().lerp(N,.75).add(rn(0,6.5,0));r.position.copy(Jf(v,Ve,Xe,N,Fe)),r.quaternion.copy(t.q).slerp(q,Rs.io(Ie)).multiply(new dt().setFromAxisAngle(rn(0,0,1),-Yc*4*(1-Math.pow(1-Ie,1.6))*(1-Ie))),r.scale.setScalar(1+.3*Fe)}else if(_<4.55)y=!1;else if(_<5.65){y=!0;let Ie=(_-4.55)/1.1,Fe=Rs.io(Ie),Ve=N.clone().lerp(v,.25).add(rn(0,7,0)),Xe=N.clone().lerp(v,.8).add(rn(0,2.6,0));r.position.copy(Jf(N,Ve,Xe,v,Fe)),r.quaternion.copy(q).slerp(t.q,Rs.io(jn(Ie*1.15-.1,0,1))).multiply(new dt().setFromAxisAngle(rn(0,0,1),Yc*4*(1-Math.pow(1-Ie,1.6))*(1-Ie))),r.scale.setScalar(1.3-.3*Fe)}else{let Ie=_-5.65;r.position.copy(v).add(rn(0,-.07*Math.exp(-Ie*5)*Math.cos(Ie*11),0)),r.quaternion.copy(t.q),r.scale.setScalar(1)}se==="film"?Ee(le):ve.uCalm.value=_<6.2-1.2?jn((_-.8)/.8,0,1):Math.max(0,1-(_-(6.2-1.2))*1.2),Y.x=jn((_-1.45)/.6,0,1)*(1-jn((_-2.25)/.25,0,1)),Y.y=jn((_-2.12)/.16,0,1),Y.z=jn((_-3.95)/.5,0,1);let we=Y.y,Oe=Rs.out(jn((_-2.42)/.4,0,1))*(1-Rs.in(jn((_-4.25)/.25,0,1)));O.set(_<2.12?0:Math.max(.3,1-(_-2.3)*.8)*(1-jn((_-4.45)/.4,0,1))+(_>4.42&&_<4.56?1.2:0),Oe*22,jn((_-2.42)/1.6,0,1)*(_<4.5?1:0),we),se==="film"?(Y.x=Y.y=Y.z=0,O.set(0,0,0,0)):te(Oe*22);for(let[Ie,Fe]of[[1.35,"arrive"],[2.05,"glint"],[2.2,"cut"],[4.5,"release"],[5.65,"home"]])S<Ie&&_>=Ie&&!(se==="film"&&(Fe==="glint"||Fe==="cut"))&&(Fe==="arrive"&&(g.uSz.value=3,d(N,14,1.2)),Fe==="glint"&&(g.uSz.value=5,d(N.clone().add(rn(0,.4,0)),24,.6)),Fe==="cut"&&(Z=_,P=1,T=.15,A=.022,me(xe.position,1.8),g.uSz.value=6,d(N,40,2.2)),Fe==="release"&&(g.uSz.value=3,d(N,14,1)),Fe==="home"&&(g.uSz.value=1,d(v.clone().add(rn(0,-.02,0)),18,.7),me(rn(v.x,0,v.z),.7),se==="film"&&xe.userData.bow()));return S=_,_>=6.2&&(_=-1,te(0),O.set(0,0,0,0),Y.x=Y.y=Y.z=0,y=!0,r.position.copy(v),r.quaternion.copy(t.q),r.scale.setScalar(1),se!=="film"&&(ve.uCalm.value=0)),A*=Math.exp(-le*9),w.set((Math.random()-.5)*A,(Math.random()-.5)*A,0),1},world(le){let xe=g.uSz.value;for(let we=0;we<l;we++)f[we]<=0||(u[we*3]+=h[we*3]*le,u[we*3+1]+=h[we*3+1]*le,u[we*3+2]+=h[we*3+2]*le,h[we*3+1]-=6.5*xe*.5*le,h[we*3]*=.985,f[we]=Math.max(0,f[we]-le/p[we]));c.attributes.aP.needsUpdate=c.attributes.aV.needsUpdate=c.attributes.aL.needsUpdate=!0},hit(le,xe,we,Oe){r.updateMatrixWorld(!0);let Ie=rn(0,Ey,0).applyMatrix4(r.matrixWorld).project(e),Fe=rn(0,-by*.92,0).applyMatrix4(r.matrixWorld).project(e),Ve=[(Ie.x+1)/2*we,(1-Ie.y)/2*Oe],Xe=[(Fe.x+1)/2*we,(1-Fe.y)/2*Oe],W=Xe[0]-Ve[0],Ae=Xe[1]-Ve[1],Re=Math.max(1,W*W+Ae*Ae),Ge=jn(((le-Ve[0])*W+(xe-Ve[1])*Ae)/Re,0,1);return Math.hypot(le-Ve[0]-W*Ge,xe-Ve[1]-Ae*Ge)<Math.max(22,Oe*.025)},me:r,get shown(){return y},seek(le){_<0&&Ce.start(),_=Math.max(0,le-1/60),S=_-.001,T=0,Ce.tick(1/60)}};return Ce}var ka=document.createElement("canvas");ka.width=1280;ka.height=512;var ao=new vn(ka);ao.anisotropy=8;function ed(n){let e=ka.getContext("2d");e.clearRect(0,0,1280,512),e.fillStyle="#fff",e.textAlign="center",e.textBaseline="alphabetic",e.font="200px Yuji";let t=e.measureText(n).width,i=Math.min(560,200*1180/t);e.font=i+"px Yuji";let s=e.measureText(n);e.fillText(n,640,256+(s.actualBoundingBoxAscent-s.actualBoundingBoxDescent)/2),ao.needsUpdate=!0}var Ii=new es(new Uint8Array(4),1,1);Ii.needsUpdate=!0;async function td(){let n=u=>new Promise((h,f)=>{let p=new Image;p.onload=()=>h(p),p.onerror=()=>f(new Error("missing "+u)),p.src=u}),[e,t]=await Promise.all([n("peaks.webp"),n("outline.webp")]),i=e.width,s=e.height,r=document.createElement("canvas");r.width=i,r.height=s;let a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(e,0,0);let o=a.getImageData(0,0,i,s).data;a.drawImage(t,0,0);let l=a.getImageData(0,0,i,s).data,c=new Uint8Array(i*s*4);for(let u=0;u<s;u++)for(let h=0;h<i;h++){let f=(u*i+h)*4,p=((s-1-u)*i+h)*4;c[p]=o[f],c[p+1]=o[f+1],c[p+2]=o[f+2],c[p+3]=l[f]}Ii.image={data:c,width:i,height:s},Ii.magFilter=Dt,Ii.minFilter=Ai,Ii.generateMipmaps=!0,Ii.anisotropy=4,Ii.dispose(),Ii.needsUpdate=!0}function nd(){let n=new We(new ai(300,48,32),gt({side:un,depthWrite:!1,depthTest:!1,uniforms:{uClk:{value:ao},uMt:{value:Ii},uKOnly:{value:0}},vertexShader:"varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 vD; uniform sampler2D uClk,uMt; uniform float uZoom,uKOnly;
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
  }`}));return n.renderOrder=-10,n.frustumCulled=!1,n}var id={Projects:16757575,Career:16739166,Education:11967743,Skills:9226495,Knowledge:9433308,Learning:8316578,Life:16769162,Me:16777215,People:16777215,AIOS:16777215,Daily:11187391,History:11187391},Zc=`uniform sampler2D uClk; uniform float uZoom; uniform vec3 uCam;
  float behind(vec3 s){ vec3 d=normalize(uCam+s*(300.-dot(uCam,s))); vec2 q=(d.xy/max(-d.z,.001)-vec2(.115,.315))/vec2(.66,.264)+.5;
    if(d.z>=0.||q.x<0.||q.x>1.||q.y<0.||q.y>1.)return 0.;
    return smoothstep(.06,.45,textureLod(uClk,q,3.).a)*(1.-smoothstep(.05,.5,uZoom)); }`,sd=240,Ht=n=>document.querySelector(n),Di=n=>n.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function rd(n,e,t){let i=[],s=new Map,r=[],a=[],o=[],l=[],c=0,u=-1,h=[],f=null,p=0,g=new vt;g.renderOrder=2,n.add(g);let x={transparent:!0,depthWrite:!1,blending:Bt,blendEquation:Si,blendSrc:_s,blendDst:Et,blendSrcAlpha:Ss,blendDstAlpha:Et},m={uVis:{value:0},uT:{value:0},uPx:{value:devicePixelRatio||1},uOn:{value:0},uClk:{value:ao},uZoom:ve.uZoom,uCam:ve.uCam},d=new Je({...x,uniforms:m,vertexShader:Zc+`attribute float size,seed,hot,big; attribute vec3 color; varying vec3 vC; varying float vA,vB;
      uniform float uVis,uT,uPx,uOn;
      void main(){ vC=color; vB=big; float tw=.78+.22*sin(uT*(.7+seed*1.9)+seed*40.)*(1.-.4*big);
        vA=uVis*tw*mix(1.,.3+.9*hot,uOn)*(1.-.93*behind(normalize(position))*(1.-hot)); gl_PointSize=size*(1.+hot*.5)*uPx; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec3 vC; varying float vA,vB;
      void main(){ vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); if(r>1.)discard; float e=1.-r;
        float core=exp(-r*mix(26.,120.,vB)),halo=exp(-r*mix(4.,11.,vB))*.34*e; vec2 q=abs(p); float ray=vB*(exp(-q.y*38.-q.x*3.6)+exp(-q.x*38.-q.y*3.6))*.55*e;
        gl_FragColor=vec4(mix(vC,vec3(1.),core*.75)*(core*2.6+halo*1.3+ray*1.2),min(1.,vA*(core*1.5+halo+ray))); }`}),y=new Je({...x,uniforms:m,vertexShader:`attribute vec3 color; attribute float a,t,k; varying vec3 vC,vD; varying float vA,vT,vK; uniform float uVis;
      void main(){ vC=color; vD=position; vA=a*uVis; vT=t; vK=k; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:Zc+`uniform float uT; varying vec3 vC,vD; varying float vA,vT,vK; void main(){ float f=fract(uT*.045+vK)*5.,d=vT-f,g=exp(-d*d*(d<0.?26.:260.))*step(f,1.4);
      float ends=smoothstep(0.,.1,vT)*smoothstep(1.,.9,vT); gl_FragColor=vec4(mix(vC,vec3(1.),g*.7),min(1.,vA*(.35+.65*ends)*(1.+g*2.6))*(1.-.96*behind(normalize(vD)))); }`}),v=new Je({...x,uniforms:{...m,uNoise:ve.uNoise},side:rt,vertexShader:"attribute vec3 color; attribute float k; varying vec2 vU; varying vec3 vC,vD; varying float vK; void main(){ vU=uv*2.-1.; vC=color; vK=k; vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Zc+`uniform float uVis,uT; uniform sampler2D uNoise; varying vec2 vU; varying vec3 vC,vD; varying float vK;
      float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return texture2D(uNoise,(i+f+.5)/256.).r; } float fb(vec2 p){ return .5*n2(p)+.25*n2(p*2.1+7.)+.125*n2(p*4.3+3.)+.07*n2(p*8.7+9.); }
      void main(){ vec2 p=vU+.35*(vec2(fb(vU*1.7+vK*19.),fb(vU*1.7+vK*31.+5.))-.47); float r=dot(p,p),m=fb(vU*2.6+vK*50.+uT*.012); float a=smoothstep(1.,.0,r)*smoothstep(.3,.72,m)*uVis*.075; gl_FragColor=vec4(mix(vC,vec3(.62,.76,.95),.5)*(.6+m),a*(1.-.7*behind(normalize(vD)))); }`}),_=new Je({...x,side:rt,uniforms:{...m,uM:{value:-1}},vertexShader:"varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform float uM,uVis; varying vec2 vU; void main(){ float h=uM*1.45,d=h-vU.x,a=step(0.,d)*exp(-d*7.)*exp(-pow((vU.y-.5)*9.,2.)*(1.+d*4.))*smoothstep(0.,.1,uM)*smoothstep(1.,.6,uM); gl_FragColor=vec4(vec3(.86,.94,1.)*(1.+2.*exp(-d*60.)),a*uVis); }"}),T=new We(new zt(1,1),_);T.frustumCulled=!1,T.renderOrder=5,T.visible=!1;let A=0,S=14,P=null,Z=null,w=[];function R(z,B){let G=new Map;z.forEach((L,X)=>{let j=L.f||"Home";(G.get(j)||G.set(j,[]).get(j)).push(X)});let ee=[...G].filter(([,L])=>L.length<3);if(ee.length>1){let L=ee.flatMap(([X,j])=>(G.delete(X),j));G.set("Me",(G.get("Me")||[]).concat(L))}let J=[...G].sort((L,X)=>X[1].length-L[1].length).map(([L,X],j)=>({f:L,v:X,r:.13+.062*Math.sqrt(X.length),x:Math.cos(j*2.4)*(.3+.2*j),y:Math.sin(j*2.4)*.3}));for(let L=0;L<500;L++)J.forEach((X,j)=>{X.x*=.996,X.y*=.985,J.forEach((b,E)=>{if(E<=j)return;let V=b.x-X.x,ie=(b.y-X.y)*1.25,re=Math.hypot(V,ie)+1e-4,oe=(X.r+b.r)*1.04-re;if(oe>0){let Ee=oe*.5/re;X.x-=V*Ee,b.x+=V*Ee,X.y-=ie*Ee*.8,b.y+=ie*Ee*.8}}),X.y=Math.max(-.62+X.r,Math.min(.62-X.r,X.y))});let fe=new Float32Array(z.length),ue=new Float32Array(z.length);w=[],J.forEach((L,X)=>{let j=L.v.length,b=[],E=[];L.v.sort((Le,te)=>B[te]-B[Le]),L.v.forEach((Le,te)=>{let me=te*2.39996+X,Ce=Math.sqrt((te+.3)/j);b.push(Math.cos(me)*Ce),E.push(Math.sin(me)*Ce)});let V=new Map(L.v.map((Le,te)=>[Le,te])),ie=r.filter(([Le,te])=>V.has(Le)&&V.has(te)).map(([Le,te])=>[V.get(Le),V.get(te)]),re=1.55/Math.sqrt(j);for(let Le=0;Le<260;Le++){let te=.06*(1-Le/260),me=new Float32Array(j),Ce=new Float32Array(j);for(let le=0;le<j;le++){me[le]-=b[le]*.25,Ce[le]-=E[le]*.25;for(let xe=le+1;xe<j;xe++){let we=b[le]-b[xe],Oe=E[le]-E[xe],Ie=Math.hypot(we,Oe)+.001,Fe=Math.min(3,(re/Ie)**3)*.5;me[le]+=we/Ie*Fe,Ce[le]+=Oe/Ie*Fe,me[xe]-=we/Ie*Fe,Ce[xe]-=Oe/Ie*Fe}}for(let[le,xe]of ie){let we=b[xe]-b[le],Oe=E[xe]-E[le],Ie=Math.hypot(we,Oe)+.001,Fe=(Ie-re)*.3;me[le]+=we/Ie*Fe,Ce[le]+=Oe/Ie*Fe,me[xe]-=we/Ie*Fe,Ce[xe]-=Oe/Ie*Fe}for(let le=0;le<j;le++){let xe=Math.hypot(me[le],Ce[le])||1,we=Math.min(xe*.2,te)/xe;b[le]+=me[le]*we,E[le]+=Ce[le]*we}}let oe=Math.max(...b.map((Le,te)=>Math.hypot(Le,E[te])),.001)*1.06;L.v.forEach((Le,te)=>{b[te]/=oe,E[te]/=oe,fe[Le]=L.x+b[te]*L.r,ue[Le]=L.y+E[te]*L.r});let Ee=new Set(ie.map(([Le,te])=>Le<te?Le+","+te:te+","+Le)),Me=Array(j).fill(1e9),Pe=Array(j).fill(-1),Ue=Array(j).fill(!1);Me[0]=0;for(let Le=0;Le<j;Le++){let te=-1;for(let me=0;me<j;me++)!Ue[me]&&(te<0||Me[me]<Me[te])&&(te=me);Ue[te]=!0,Pe[te]>=0&&w.push([L.v[Pe[te]],L.v[te]]);for(let me=0;me<j;me++)if(!Ue[me]){let Ce=Math.hypot(b[me]-b[te],E[me]-E[te])*(Ee.has(te<me?te+","+me:me+","+te)?.55:1);Ce<Me[me]&&(Me[me]=Ce,Pe[me]=te)}}});let M=Math.max(...J.map(L=>Math.abs(L.x)+L.r)),H=Math.max(...J.map(L=>Math.abs(L.y)+L.r)),I=.47*Math.min(1.5,Math.max(1,innerWidth/innerHeight/1.54)),D=(L,X)=>{let j=-.255+I+L/M*I,b=.35+X/H*.15;return new C(Math.sin(j)*Math.cos(b),Math.sin(b),-Math.cos(j)*Math.cos(b)).multiplyScalar(sd)};return{pos:z.map((L,X)=>D(fe[X],ue[X])),areas:J.map((L,X)=>({f:L.f,n:L.v.length,k:X*.618%1,q:[[-1,-1],[1,-1],[1,1],[-1,1]].map(([j,b])=>D(L.x+j*L.r*1.55,L.y+b*L.r*1.55)),p:D(L.x,L.y)}))}}let N=null;function q(z){N=z,u=-1,c=0,g.clear(),s=new Map(z.map((te,me)=>[te.t.toLowerCase(),me])),r=[];let B=new Set;z.forEach((te,me)=>te.l.forEach(Ce=>{let le=s.get(Ce.toLowerCase());if(le==null||le===me)return;let xe=me<le?me+","+le:le+","+me;B.has(xe)||(B.add(xe),r.push([me,le]))}));let G=new Array(z.length).fill(0);r.forEach(([te,me])=>{G[te]++,G[me]++});let{pos:ee,areas:J}=R(z,G);i=z.map((te,me)=>({...te,p:ee[me],deg:G[me],c:new He(id[te.f]??14673646)}));let fe=new tt,ue=i.length,M=new Set(J.flatMap(te=>i.map((me,Ce)=>[me,Ce]).filter(([me])=>(me.f||"Home")===te.f).sort((me,Ce)=>Ce[0].deg-me[0].deg).slice(0,te.n>14?2:1).map(me=>me[1]))),H=i.map((te,me)=>M.has(me)?1:0);fe.setAttribute("big",new Te(H,1)),fe.setAttribute("position",new Te(i.flatMap(te=>te.p.toArray()),3)),fe.setAttribute("color",new Te(i.flatMap(te=>te.c.toArray()),3)),fe.setAttribute("size",new Te(i.map((te,me)=>H[me]?34+Math.min(18,te.deg):9+Math.min(7,Math.sqrt(te.deg)*1.9)),1)),fe.setAttribute("seed",new Te(i.map((te,me)=>me*.618%1),1)),fe.setAttribute("hot",new Te(new Float32Array(ue),1)),P=new Pi(fe,d),P.frustumCulled=!1;let I=new Set(w.map(([te,me])=>te<me?te+","+me:me+","+te)),D=r.filter(([te,me])=>!I.has(te+","+me));a=w.concat(D),o=a.map((te,me)=>me<w.length?.4:0);let L=new Set(r.map(te=>te.join()));l=a.map(([te,me])=>L.has(te<me?te+","+me:me+","+te));let X=new tt,j=[],b=[],E=[],V=[],ie=[];a.forEach(([te,me],Ce)=>{j.push(...i[te].p.toArray(),...i[me].p.toArray());let le=i[te].c.clone().lerp(i[me].c,.5).lerp(new He(14674674),.35);b.push(...le.toArray(),...le.toArray()),E.push(o[Ce],o[Ce]),V.push(0,1);let xe=Ce*.618%1;ie.push(xe,xe)});let re=(te,me,Ce)=>X.setAttribute(te,new Te(me,Ce));re("position",j,3),re("color",b,3),re("a",E,1),re("t",V,1),re("k",ie,1),Z=new xr(X,y),Z.frustumCulled=!1;let oe=new tt,Ee=[],Me=[],Pe=[],Ue=[];J.forEach(te=>{let me=new He(id[te.f]??14673646);for(let Ce of[0,1,2,0,2,3])Ee.push(...te.q[Ce].toArray()),Me.push(...[[0,0],[1,0],[1,1],[0,1]][Ce]),Pe.push(...me.toArray()),Ue.push(te.k)}),oe.setAttribute("position",new Te(Ee,3)),oe.setAttribute("uv",new Te(Me,2)),oe.setAttribute("color",new Te(Pe,3)),oe.setAttribute("k",new Te(Ue,1));let Le=new We(oe,v);Le.frustumCulled=!1,Le.renderOrder=4,P.renderOrder=Z.renderOrder=5,g.add(Le,Z,P,T)}function U(z){if(z===u||!P)return;u=z;let B=P.geometry.attributes.hot,G=Z.geometry.attributes.a;B.array.fill(0);for(let J=0;J<o.length;J++)G.array[J*2]=G.array[J*2+1]=z<0?o[J]:o[J]*.3;c=z<0?0:1,z>=0&&(B.array[z]=1,a.forEach(([J,fe],ue)=>{l[ue]&&(J===z||fe===z)&&(G.array[ue*2]=G.array[ue*2+1]=.95,B.array[J===z?fe:J]=.75)})),B.needsUpdate=G.needsUpdate=!0;let ee=Ht("#star");z<0?ee.classList.remove("on"):(ee.textContent=i[z].t,ee.classList.add("on"))}let O=new C;function Y(z,B){if(p<.3||!i.length||document.body.classList.contains("open")||document.body.classList.contains("leaf"))return-1;let G=-1,ee=225;for(let J=0;J<i.length;J++){if(O.copy(i[J].p).add(g.position).project(e),O.z>1)continue;let fe=(O.x+1)/2*innerWidth,ue=(1-O.y)/2*innerHeight,M=(fe-z)**2+(ue-B)**2;M<ee&&(ee=M,G=J)}if(G>=0){O.copy(i[G].p).add(g.position).project(e);let J=Ht("#star");J.style.left=(O.x+1)/2*innerWidth+"px",J.style.top=(1-O.y)/2*innerHeight+"px"}return G}function K(z){z=z.replace(/^---\n[\s\S]*?\n---\n/,"");let B=[],G=z.split(`
`),ee=null,J=null,fe=!1,ue=H=>Di(H).replace(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|([^\]]+))?\]\]/g,(I,D,L)=>`<a class="wl${s.has(D.toLowerCase())?"":" miss"}" data-t="${Di(D)}">${Di(L||D)}</a>`).replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g,'<a class="ext" data-u="$2">$1</a>').replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>").replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\{([^}]+)\}/g,"<mark>{$1}</mark>"),M=()=>{ee&&(B.push(`</${ee}>`),ee=null),J&&(B.push("</table>"),J=null)};for(let H of G){let I=H.trimEnd();if(I.startsWith("```")){M(),fe=!fe,B.push(fe?"<pre>":"</pre>");continue}if(fe){B.push(Di(I));continue}let D;if(D=I.match(/^(#{1,3})\s+(.*)/))M(),B.push(`<h${D[1].length}>${ue(D[2])}</h${D[1].length}>`);else if(/^\|.*\|$/.test(I)){if(/^\|[\s:-]+\|/.test(I)&&!/[a-z0-9]/i.test(I))continue;J||(ee&&(B.push(`</${ee}>`),ee=null),B.push("<table>"),J=1),B.push("<tr>"+I.slice(1,-1).split("|").map(L=>`<td>${ue(L.trim())}</td>`).join("")+"</tr>")}else if((D=I.match(/^\s*[-*]\s+(.*)/))||(D=I.match(/^\s*\d+\.\s+(.*)/))){let L=/^\s*\d+\./.test(I)?"ol":"ul";J&&(B.push("</table>"),J=null),ee!==L&&(ee&&B.push(`</${ee}>`),B.push(`<${L}>`),ee=L),B.push(`<li>${ue(D[1])}</li>`)}else/^>\s?/.test(I)?(M(),B.push(`<blockquote>${ue(I.replace(/^>\s?/,""))}</blockquote>`)):I.trim()?(M(),B.push(`<p>${ue(I)}</p>`)):M()}return M(),B.join("")}function $(z){document.body.classList.toggle("leaf",z),z?(U(-1),f||Q()):f=null}function Q(){f=null,Ht("#lt").textContent="Notes",Ht("#lobs").hidden=!0;let z=Ht("#lfind").value.trim().toLowerCase(),B=z?i.filter(G=>G.t.toLowerCase().includes(z)||G.f.toLowerCase().includes(z)):[...i].sort((G,ee)=>ee.deg-G.deg).slice(0,40);Ht("#lbody").innerHTML=(h.length&&!z?`<h3>Today's 3</h3><ol>${h.map(G=>`<li>${K(G).replace(/^<p>|<\/p>$/g,"")}</li>`).join("")}</ol>`:"")+`<h3>${z?"Found":"Most linked"}</h3><ul class="idx">${B.map(G=>`<li><a class="wl" data-t="${Di(G.t)}">${Di(G.t)}</a><span>${Di(G.f||"Home")}</span></li>`).join("")||"<li>No note by that name.</li>"}</ul>`,Ht("#lfind").parentElement.hidden=!1}function se(z){t({type:"note",title:z}),document.body.classList.add("leaf"),U(-1)}function ne(z){if(!z.text){Ht("#lbody").innerHTML=`<p>Couldn't open \u201C${Di(z.title)}\u201D.</p>`;return}f=z.title,Ht("#lt").textContent=z.title,Ht("#lobs").hidden=!1,Ht("#lfind").parentElement.hidden=!0,Ht("#lbody").innerHTML=K(z.text.replace(/^(---\n[\s\S]*?\n---\n)?\s*#\s+[^\n]*\n/,"")),Ht("#lbody").scrollTop=0}let ce=innerWidth/innerHeight,ge=0;addEventListener("resize",()=>{clearTimeout(ge),ge=setTimeout(()=>{let z=innerWidth/innerHeight;Math.abs(z-ce)>.15&&N&&(ce=z,q(N))},400)}),Ht("#lbody").addEventListener("click",z=>{let B=z.target.closest("a");B&&(B.dataset.t?se(B.dataset.t):B.dataset.u&&t({type:"url",url:B.dataset.u}))}),Ht("#lclose").onclick=()=>$(!1),Ht("#lback").onclick=()=>{f?Q():$(!1)},Ht("#lobs").onclick=()=>f&&t({type:"obsidian",title:f}),Ht("#lfind").oninput=Q,Ht("#lcap").addEventListener("keydown",z=>{if(z.key==="Enter"&&!z.shiftKey){z.preventDefault();let B=z.target.value.trim();B&&(t({type:"capture",text:B}),z.target.value="",z.target.placeholder="Saved to today\u2019s note \u2713",setTimeout(()=>z.target.placeholder="Jot a note \u2014 Enter saves it to today",2400))}}),addEventListener("keydown",z=>{z.key==="Escape"&&document.body.classList.contains("leaf")&&(z.stopPropagation(),$(!1))},!0);function k(z){h=z||[];let B=Ht("#today3");B.innerHTML=h.length?h.map(G=>`<li><span>${Di(G.replace(/\[\[([^\]|]+)(\|[^\]]+)?\]\]/g,"$1").replace(/\*\*/g,""))}</span></li>`).join(""):""}return{group:g,get count(){return i.length},receive(z){if(z.type==="vault"){z.notes=z.notes.filter(G=>G.f!=="Daily"&&G.f!=="History");let B=JSON.stringify(z.notes.map(G=>[G.t,G.l.length]));B!==this._k&&(this._k=B,q(z.notes)),k(z.today),!f&&document.body.classList.contains("leaf")&&Q()}else z.type==="noteText"&&ne(z)},tick(z,B,G){g.position.copy(e.position);let ee=G?0:.16+.84*(1-Math.min(1,ve.uDay.value*1.6));if(p+=(ee-p)*Math.min(1,z*2),m.uVis.value=p,m.uT.value=B,m.uOn.value+=(c-m.uOn.value)*Math.min(1,z*6),A+=z,A>S&&p>.6){A=0,S=18+Math.random()*40;let J=-.35+Math.random()*.8,fe=.42+Math.random()*.12,ue=new C(Math.sin(J)*Math.cos(fe),Math.sin(fe),-Math.cos(J)*Math.cos(fe));T.position.copy(ue).multiplyScalar(sd),T.lookAt(e.position.clone().sub(g.position)),T.rotateZ(-.35-Math.random()*.5+(Math.random()<.4?Math.PI+.8:0)),T.scale.set(62,5,1),T.visible=!0}T.visible&&(_.uniforms.uM.value=A/.95,A>.95&&(T.visible=!1)),g.visible=p>.01},move(z,B){let G=Y(z,B);return U(G),G>=0},click(z,B){let G=Y(z,B);return G<0?!1:(se(i[G].t),!0)},panel:$,open:se}}function od(){let n=new zt(220,84,150,90);n.rotateX(-Math.PI/2),n.translate(0,0,-34);let e=new We(n,gt({vertexShader:"varying vec3 vW; void main(){ vec3 p=position; p.x+=floor(uCam.x/2.)*2.; p.y=terrain(p.xz)-.02; vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:`varying vec3 vW; void main(){ float n=fbm(vW.xz*1.3); float g=gust(vW.xz); float d=length(vW-uCam);
    vec3 c=cMist*(.05+.1*n)+cGlow*(.05+.3*g)*smoothstep(10.,36.,d)*(.5+.6*n); gl_FragColor=vec4(applyMist(c,vW),1.); }`}));return e.frustumCulled=!1,e}function $c(n,e,t,i,s,r,a,o,l,c){let u=Kn(c),h=new $t,f=[],p=[];for(let d=0;d<=l;d++){let y=d/l;if(f.push(-1,y,0,1,y,0),d<l){let v=d*2;p.push(v,v+1,v+2,v+1,v+3,v+2)}}h.setAttribute("position",new Te(f,3)),h.setIndex(p);let g=new Float32Array(n*4),x=new Float32Array(n*4);for(let d=0;d<n;d++)g.set([u()*e,t+(i-t)*Math.pow(u(),s),r+(a-r)*Math.pow(u(),1.5),u()*6.283],d*4),x.set([u(),u(),u(),o*(.6+.7*u())],d*4);h.setAttribute("aO",new bt(g,4)),h.setAttribute("aQ",new bt(x,4)),h.instanceCount=n;let m=new We(h,gt({side:rt,uniforms:{uW:{value:e}},vertexShader:`attribute vec4 aO,aQ; uniform float uW; varying vec3 vW; varying vec3 vI; varying float vS;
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
    gl_FragColor=vec4(applyMist(c,vW),1.); }`}));return m.frustumCulled=!1,m}function Ry(){let n=document.createElement("canvas");n.width=256,n.height=512;let e=n.getContext("2d"),t=Kn(99);e.lineCap="round";let i=r=>[70+70*r*r,505-455*r];for(let r=0;r<19;r++){let a=.12+.82*r/19,[o,l]=i(a),c=r%2?1:-1,u=(150-70*a)*(.8+.4*t());for(let h=0;h<34;h++){let f=h/34,p=o+c*18*Math.sin(f*2.2)+f*u*.5,g=l-u*.86*f+f*f*u*.42;for(let x=0;x<5;x++){let m=-1.15+t()*1.7,d=9+t()*17;e.strokeStyle=`rgba(255,255,255,${.22+.4*t()})`,e.lineWidth=.7+t()*1.1,e.beginPath(),e.moveTo(p,g),e.lineTo(p+Math.cos(m)*d,g+Math.sin(m)*d),e.stroke()}}}let s=new vn(n);return s.anisotropy=4,s}function ad(n,e,t,i,s,r){let a=Kn(r),o=new $t,l=[],c=[],u=7;for(let m=0;m<=u;m++)if(l.push(-.5,m/u,0,.5,m/u,0),m<u){let d=m*2;c.push(d,d+1,d+2,d+1,d+3,d+2)}o.setAttribute("position",new Te(l,3)),o.setIndex(c);let h=new Float32Array(n*4),f=new Float32Array(n*2),p=[];for(let m=0;m<n;m++)p.push([a()*e,t+(i-t)*Math.pow(a(),s),.95+.75*a(),a()*6.28]);p.sort((m,d)=>m[1]-d[1]),p.forEach((m,d)=>{h.set(m,d*4),f.set([a(),a()],d*2)}),o.setAttribute("aO",new bt(h,4)),o.setAttribute("aQ",new bt(f,2)),o.instanceCount=n;let g=m=>{let d=new We(o,gt({side:rt,transparent:!m,depthWrite:m,uniforms:{uW:{value:e},uT:{value:m?null:Ry()}},vertexShader:`attribute vec4 aO; attribute vec2 aQ; uniform float uW; varying vec2 vUv; varying vec3 vW; varying float vG;
  void main(){ float x=mod(aO.x-uCam.x+uW*.5,uW)-uW*.5+uCam.x; vec2 b=vec2(x,aO.y); float g=gust(b); float H=aO.z*mix(1.,.66,uLow)*mix(.8,1.1,n2(b*.4));
    ${m?"float t=position.y*.74; float w=.007;":"float t=.62+position.y*.6; float w=.25*(.75+.6*aQ.x);"}
    float a=(.16+.62*g+.13*sin(uTime*2.3+aO.w*.6+b.x*.5)*(.4+g))*t*(1.+t*.35); vec3 p=vec3(b.x+H*t*sin(a),terrain(b)+H*t*cos(a),b.y);
    p.x+=position.x*w*cos(a); p.y-=position.x*w*sin(a); vec2 pd=b-uPtr.xy; float pk=uPtr.z*exp(-dot(pd,pd)/.9); p.xz+=normalize(pd+vec2(.0001))*pk*H*t*.8; p.y-=pk*H*t*t*.3; vec2 sd=b-uShock.xy; float st=uTime-uShock.z,sl=length(sd); float sk=uShock.w*step(0.,st)*exp(-st*1.5)*exp(-pow((sl-st*3.4)/.45,2.)); p.xz+=sd/max(sl,.001)*sk*H*t; p.y-=sk*H*t*t*.4; vUv=vec2(position.x+.5,position.y); vW=p; vG=g;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`uniform sampler2D uT; varying vec2 vUv; varying vec3 vW; varying float vG;
  void main(){ vec3 rd=normalize(vW-uCam); float back=pow(max(dot(rd,uMoon),0.),5.);
    ${m?"vec3 c=cInk+vec3(.06,.05,.03); float al=1.;":`float al=texture2D(uT,vUv).a; if(al<.03) discard;
    float sh=texture2D(uT,vUv+vec2(.05,.035)).a; vec3 c=mix(vec3(.10,.095,.085),vec3(.36,.345,.31),vUv.y*.6+.4*vG)*(1.-.62*sh)+cMoon*back*(.95-.8*al*sh)*(.4+.55*vG); c=mix(c,vec3(.50,.54,.56)*(1.-.5*sh),max(uFrost,uSnow)*.55); al*=smoothstep(1.1,2.4,length(vW-uCam));`}
    gl_FragColor=vec4(applyMist(c,vW),al); }`}));return d.frustumCulled=!1,d.renderOrder=m?0:3,d},x=new vt;return x.add(g(!0),g(!1)),x}function Cy(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d"),t=Kn(321);e.lineCap="round",e.lineJoin="round";let i=256,s=338,r=(l,c,u,h,f)=>{let p=[];for(let g=0;g<=22;g++){let x=g/22,m=l+u*x*x*1.9,d=c*x;p.push([g?p[g-1][0]+Math.cos(m)*c/22:i+Math.cos(l)*9,g?p[g-1][1]+Math.sin(m)*c/22:s+Math.sin(l)*7])}for(let g=1;g<p.length;g++){let x=g/p.length,m=h*Math.sin(Math.PI*Math.min(1,.16+x*.84))*(1+.22*Math.sin(x*21+l*9)),d=f*(.55+.6*Math.sin(x*2.6));e.strokeStyle=`rgb(${Math.min(255,120+135*d)|0},${8+46*d*d|0},${14+38*d*d|0})`,e.lineWidth=Math.max(1.2,m),e.beginPath(),e.moveTo(...p[g-1]),e.lineTo(...p[g]),e.stroke()}e.strokeStyle=`rgba(255,${120*f|0},${96*f|0},.45)`,e.lineWidth=1,e.beginPath(),p.forEach((g,x)=>x?e.lineTo(g[0]-1,g[1]-1.2):e.moveTo(...g)),e.stroke()},a=l=>{let c=172+t()*50,u=l<-Math.PI/2?-1:1,h=i+Math.cos(l)*c*1.05,f=s+Math.sin(l)*c*.86-18,p=i+Math.cos(l)*c*.95,g=s+Math.sin(l)*c*.25+12;e.strokeStyle="rgba(196,26,34,.92)",e.lineWidth=2.5,e.beginPath(),e.moveTo(i,s),e.quadraticCurveTo(p,g,h,f),e.stroke(),e.fillStyle="#5b1416",e.beginPath(),e.ellipse(h,f,5.4,2.3,l+.9*u,0,7),e.fill(),e.fillStyle="rgba(240,190,90,.8)",e.fillRect(h-1,f-1,2,2)};e.strokeStyle="#31402a",e.lineWidth=8,e.beginPath(),e.moveTo(i,s),e.lineTo(i+3,512),e.stroke(),e.strokeStyle="rgba(130,150,96,.6)",e.lineWidth=2,e.beginPath(),e.moveTo(i-2,s),e.lineTo(i+1,512),e.stroke();for(let l=0;l<17;l++)a(-Math.PI*(.04+.92*(l+t()*.5)/17));for(let l=0;l<2;l++)for(let c=0;c<19;c++){let u=(c+.5+(t()-.5)*.6)/19,h=-Math.PI*(.02+.96*u),f=u<.5?1:-1;r(h,(l?118:142)*(.82+.32*t()),f*(l?.62:.78)*(.7+.7*t())*(.55+.9*Math.abs(u-.5)*1.4),l?7.2:6,l?.6+.5*t():.25+.4*t())}let o=new vn(n);return o.anisotropy=8,o}function ld(n,e,t){let i=Kn(t),s=new $t;s.setAttribute("position",new Te([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0],3)),s.setIndex([0,1,2,1,3,2]);let r=[],a=[];for(let l=0;l<16;l++)a.push([i()*e,4-13*Math.pow(i(),1.2)]);for(let l=0;l<n;l++){let c=a[l%16],u=i()*6.28,h=Math.sqrt(i())*1.5;r.push([c[0]+Math.cos(u)*h*1.5,Math.min(4.2,c[1]+Math.sin(u)*h*.8),.62+.3*i(),i()*6.28])}r.sort((l,c)=>l[1]-c[1]),s.setAttribute("aO",new bt(new Float32Array(r.flat()),4)),s.instanceCount=n;let o=new We(s,gt({side:rt,transparent:!0,depthWrite:!1,uniforms:{uW:{value:e},uT:{value:Cy()}},vertexShader:`attribute vec4 aO; uniform float uW; varying vec2 vUv; varying vec3 vW;
  void main(){ float x=mod(aO.x-uCam.x+uW*.5,uW)-uW*.5+uCam.x; vec2 b=vec2(x,aO.y); float g=gust(b); vec3 p=vec3(b.x+g*.24+.035*sin(uTime*3.+aO.w)*(.4+g),terrain(b)+aO.z,b.y);
   p.xy+=vec2(position.x*(fract(aO.w*7.)>.5?1.:-1.),position.y-.34)*(.36+.1*fract(aO.w*3.)); vUv=position.xy+vec2(.5,0.); vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`uniform sampler2D uT; varying vec2 vUv; varying vec3 vW; void main(){ vec4 t=texture2D(uT,vUv); if(t.a<.05) discard;
   vec3 c=pow(t.rgb,vec3(2.2)); c*=mix(vec3(.80,.86,.9),vec3(1.12,1.0,.92),fract(vW.x*1.37+vW.z*.71)); float bk=pow(max(dot(normalize(vW-uCam),uMoon),0.),4.); c*=.16+.42*vUv.y*vUv.y+.5*bk*vUv.y; gl_FragColor=vec4(applyMist(c,vW),t.a); }`}));return o.frustumCulled=!1,o.renderOrder=2,o}var Sr={uPet:{value:0},uMuch:{value:1},cA:{value:new He},cB:{value:new He}};function cd(n){let e=document.createElement("canvas");e.width=256,e.height=128;let t=e.getContext("2d");t.fillStyle="#fff",t.save(),t.translate(64,70),t.beginPath();for(let o=0;o<7;o++){let l=-Math.PI/2+(o-3)*.74,c=[34,46,56,62,56,46,34][o];t.moveTo(0,0),t.quadraticCurveTo(Math.cos(l-.3)*c*.6,Math.sin(l-.3)*c*.6,Math.cos(l)*c,Math.sin(l)*c),t.quadraticCurveTo(Math.cos(l+.3)*c*.6,Math.sin(l+.3)*c*.6,0,0)}t.fill(),t.fillRect(-1.5,0,3,44),t.restore(),t.translate(192,64),t.beginPath(),t.moveTo(0,50),t.bezierCurveTo(-46,22,-44,-34,-12,-50),t.lineTo(0,-36),t.lineTo(12,-50),t.bezierCurveTo(44,-34,46,22,0,50),t.fill();let i=Kn(5),s=new $t;s.setAttribute("position",new Te([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),s.setIndex([0,1,2,1,3,2]);let r=new Float32Array(n*4);for(let o=0;o<n*4;o++)r[o]=i();s.setAttribute("aO",new bt(r,4)),s.instanceCount=n;let a=new We(s,gt({side:rt,transparent:!0,depthWrite:!1,uniforms:{uT:{value:new vn(e)},...Sr},vertexShader:`attribute vec4 aO; uniform float uPet,uMuch; varying vec2 vUv; varying vec3 vW; varying float vL,vR;
  void main(){ float sp=mix(1.5,.95,uPet)+aO.w*mix(2.1,1.3,uPet); float W=18.; float t=uTime*sp+aO.x*W; vec3 o; o.x=mod(t-uCam.x,W)-W*.5+uCam.x; o.z=uCam.z-1.9-aO.y*13.;
    o.y=.5+aO.z*3.8+.45*sin(t*.7+aO.y*20.)+.15*sin(t*1.9); float a=t*1.7+aO.z*9.,b=t*1.1+aO.x*9.;
    vec3 p=position*(.028+.024*aO.w)*mix(1.,.62,uPet)*step(fract(aO.x*7.31+aO.z*3.7),uMuch); p.xy=mat2(cos(a),-sin(a),sin(a),cos(a))*p.xy; vec3 q=vec3(p.x,p.y*cos(b),p.y*sin(b));
    vL=abs(cos(b)); vR=aO.w; vUv=vec2((position.x*.5+.5+step(.5,uPet))*.5,position.y*.5+.5); vW=o+q; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,fragmentShader:`uniform sampler2D uT; uniform vec3 cA,cB; varying vec2 vUv; varying vec3 vW; varying float vL,vR; void main(){ float a=texture2D(uT,vUv).a; if(a<.1) discard;
    vec3 rd=normalize(vW-uCam); vec3 c=mix(cA,cB,vR)*(.45+.6*vL)*(1.+1.4*pow(max(dot(rd,uMoon),0.),8.)); gl_FragColor=vec4(applyMist(c,vW),a); }`}));return a.frustumCulled=!1,a.renderOrder=5,a}function ud(n=210){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d");t.fillStyle="#fff",t.translate(32,32),t.beginPath(),t.moveTo(0,28),t.bezierCurveTo(-26,12,-24,-20,-6,-28),t.lineTo(0,-20),t.lineTo(6,-28),t.bezierCurveTo(24,-20,26,12,0,28),t.fill();let i=Kn(83),s=new $t;s.setAttribute("position",new Te([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),s.setIndex([0,1,2,1,3,2]);let r=new Float32Array(n*4),a=new Float32Array(n*4);for(let l=0;l<n*4;l++)r[l]=i(),a[l]=i();s.setAttribute("aO",new bt(r,4)),s.setAttribute("aQ",new bt(a,4)),s.instanceCount=n;let o=new We(s,gt({side:rt,transparent:!0,depthWrite:!1,uniforms:{uT:{value:new vn(e)},uAge:{value:-1},uFrom:{value:new C}},vertexShader:`attribute vec4 aO,aQ; uniform float uAge; uniform vec3 uFrom; varying vec2 vUv; varying vec3 vW; varying float vL,vA;
  void main(){ float t=max(uAge-aQ.x*.55,0.); float e=1.-exp(-t*(.85+.7*aQ.y));
    vec3 a=uFrom+vec3((aO.x-.5)*2.2,(aO.y-.3)*2.4,0.), b=vec3(uCam.x+(aO.x-.5)*13.-2.2,.6+aO.y*3.6,uCam.z-3.-aO.z*aO.z*12.);
    vec3 o=mix(a,b,e); o.y+=1.5*sin(3.1416*e)*(.4+aQ.z); o.x+=1.15*t*e+.35*sin(t*2.1+aO.w*20.)*e; o.y+=.22*sin(t*2.7+aO.x*17.)*e-.22*t*e;
    float k=t*(3.2+3.*aQ.z)+aO.w*9.,l=t*2.3+aQ.w*9.; vec3 p=position*(.022+.024*aQ.w)*(1.+2.6*(1.-e)); p.xy=mat2(cos(k),-sin(k),sin(k),cos(k))*p.xy;
    vL=abs(cos(l)); vA=step(0.,uAge)*smoothstep(0.,.25,t)*smoothstep(5.6,3.6,t); vUv=position.xy*.5+.5; vW=o+vec3(p.x,p.y*cos(l),p.y*sin(l)); gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,fragmentShader:`uniform sampler2D uT; varying vec2 vUv; varying vec3 vW; varying float vL,vA; void main(){ float a=texture2D(uT,vUv).a*vA; if(a<.03) discard;
    vec3 c=mix(vec3(.10,.003,.005),vec3(.30,.014,.016),vL)*(1.+.9*pow(max(dot(normalize(vW-uCam),uMoon),0.),6.)); gl_FragColor=vec4(applyMist(c,vW),a); }`}));return o.frustumCulled=!1,o.renderOrder=6,o.visible=!1,o}function hd(n=90){let e=Kn(61),t=new $t;t.setAttribute("position",new Te([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),t.setIndex([0,1,2,1,3,2]);let i=new Float32Array(n*4);for(let r=0;r<n*4;r++)i[r]=e();t.setAttribute("aO",new bt(i,4)),t.instanceCount=n;let s=new We(t,gt({transparent:!0,depthWrite:!1,blending:mn,uniforms:{uAmt:{value:0}},vertexShader:`attribute vec4 aO; uniform float uAmt; varying vec2 vQ; varying float vB; void main(){ float t=uTime*(.16+.16*aO.w)+aO.x*40.; vec3 p; p.x=mod(aO.x*24.+1.3*sin(t)+.6*sin(t*2.3+aO.y*9.)-uCam.x,24.)-12.+uCam.x; p.z=uCam.z-2.4-aO.y*aO.y*17.+.8*cos(t*.8); p.y=terrain(p.xz)+.55+aO.z*1.25+.28*sin(t*1.7+aO.z*8.);
    float ph=fract(uTime*(.13+.09*aO.z)+aO.w); vB=smoothstep(0.,.10,ph)*smoothstep(.46,.12,ph)*uAmt; float s=.018+.10*vB; vQ=position.xy; vec4 v=viewMatrix*vec4(p,1.); v.xy+=position.xy*s; gl_Position=projectionMatrix*v; }`,fragmentShader:"varying vec2 vQ; varying float vB; void main(){ float d=length(vQ); if(d>1.) discard; float a=exp(-d*d*42.)*3.2+exp(-d*d*7.)*.26*(1.-d); gl_FragColor=vec4(vec3(.78,1.,.28)*a*vB,1.); }"}));return s.frustumCulled=!1,s.renderOrder=8,s}function fd(n=11){let e=new $t,t=[],i=[],s=[],r=u=>{let h=t.length/3;[[0,.1,-.02],[0,-.16,0],[.3,.13,0],[.3,-.1,0],[.66,.05,0],[.66,-.09,0],[1,-.16,0]].forEach(f=>{t.push(f[0]*u,0,f[1]),i.push(f[0])}),[[0,1,2],[1,3,2],[2,3,4],[3,5,4],[4,5,6]].forEach(f=>s.push(...f.map(p=>h+p)))};r(1),r(-1);let a=t.length/3;[[0,0,.46],[-.045,0,.16],[.045,0,.16],[-.06,0,-.12],[.06,0,-.12],[-.07,0,-.36],[.07,0,-.36]].forEach(u=>{t.push(...u),i.push(0)}),[[0,1,2],[1,3,2],[2,3,4],[3,5,4],[4,5,6]].forEach(u=>s.push(...u.map(h=>a+h))),e.setAttribute("position",new Te(t,3)),e.setAttribute("aX",new Te(i,1)),e.setIndex(s);let o=Kn(17),l=new Float32Array(n*4);for(let u=0;u<n;u++){let h=Math.ceil(u/2),f=u%2?1:-1;l.set([-h*1.5+(o()-.5)*.6,(o()-.5)*.7-h*.1,f*h*1.15+(o()-.5)*.5,o()],u*4)}e.setAttribute("aO",new bt(l,4)),e.instanceCount=n;let c=new We(e,gt({side:rt,uniforms:{uAt:{value:new C},uDir:{value:1},uSz:{value:1}},vertexShader:`attribute float aX; attribute vec4 aO; uniform vec3 uAt; uniform float uDir,uSz; varying vec3 vW; void main(){ float t=uTime*(6.4+aO.w*.9)+aO.w*20.; float gl=smoothstep(.25,.55,sin(uTime*.45+aO.w*9.+aO.x*.3)); float f=sin(t)*mix(.62,.06,gl)+.10; float f2=sin(t-.9)*mix(.75,.05,gl);
    vec3 p=position; float s=sign(p.x); p.y+=aX*f+max(aX-.3,0.)*f2*.8; p.x=s*abs(p.x)*(1.-.18*abs(f)); p.y+=-.10*sin(t)*(1.-gl);
    vec3 q=vec3(p.z*uDir,p.y,p.x); q.y+=.28*q.z; vec3 o=aO.xyz; o.x*=uDir; o.y+=.25*sin(uTime*.8+aO.w*12.); vec3 w=uAt+o+q*uSz; vW=w; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:"varying vec3 vW; void main(){ vec3 c=cInk*.7; vec3 m=applyMist(c,vW); gl_FragColor=vec4(mix(c*uAmb,m,.42),1.); }"}));return c.frustumCulled=!1,c.visible=!1,c}function dd(){let n=new vt;return[-5,-11,-19,-30].forEach((e,t)=>{let i=new zt(130,4.5+t*1.6),s=new We(i,gt({transparent:!0,depthWrite:!1,uniforms:{uZ:{value:e},uA:{value:[.26,.36,.46,.5][t]}},vertexShader:"uniform float uZ; varying vec2 vUv; varying vec3 vW; void main(){ vUv=uv; vec3 p=vec3(position.x+uCam.x,position.y+1.1+terrain(vec2(uCam.x,uZ)),uZ); vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:`uniform float uA,uZ; varying vec2 vUv; varying vec3 vW; void main(){ float n=fbm(vec2(vW.x*.13-uTime*.1+uZ,vW.y*.5+uTime*.02)); float a=smoothstep(.36,.75,n)*smoothstep(0.,.35,vUv.y)*smoothstep(1.,.45,vUv.y)*uA;
   gl_FragColor=vec4(mistCol(normalize(vW-uCam))*1.12,a); }`}));s.frustumCulled=!1,s.renderOrder=1,n.add(s)}),n}function pd(n=7){let t=new $t,i=[],s=[];for(let a=0;a<=220;a++)if(i.push(a/220,-1,0,a/220,1,0),a<220){let o=a*2;s.push(o,o+1,o+2,o+1,o+3,o+2)}t.setAttribute("position",new Te(i,3)),t.setIndex(s),t.setAttribute("aI",new bt(new Float32Array([...Array(n).keys()]),1)),t.instanceCount=n;let r=new We(t,gt({side:rt,transparent:!0,depthWrite:!1,vertexShader:`attribute float aI; varying float vA,vS; float hh(float q){ return fract(sin(q*91.7)*4758.5); }
  vec3 path(float u,vec4 r,float L){ float curl=step(.4,r.w)*(.24+.16*r.x); float f=6.2832*smoothstep(.44,.58,u); return vec3(u*L*.82+curl*sin(f), .34*sin(u*5.+r.x*6.28)+.13*sin(u*11.+r.y*9.)+curl*(1.-cos(f)), .5*sin(u*3.+r.z*6.)); }
  void main(){ float P=4.6+hh(aI)*2.4, q=uTime/P+hh(aI+7.), c=floor(q), h=fract(q)*1.55; vec4 r=vec4(hh(aI+c*3.1),hh(aI+c*5.3+1.),hh(aI+c*7.7+2.),hh(aI+c*2.9+4.));
    float u=position.x,L=7.+4.*r.y; vec3 o=vec3(uCam.x-8.5+r.x*8.,.95+r.y*2.1,uCam.z-5.4-r.z*6.);
    vec3 a=path(u,r,L),b=path(u+.003,r,L); vec2 t=normalize(b.xy-a.xy); float tail=smoothstep(h-.52,h-.06,u)*smoothstep(h,h-.03,u)*smoothstep(0.,.12,u)*smoothstep(1.,.85,u);
    vec3 p=o+a; p.xy+=vec2(-t.y,t.x)*position.y*(.003+.013*tail); vA=tail*tail*(.42+.3*r.w); vS=position.y; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:"varying float vA,vS; void main(){ float a=vA*pow(max(1.-vS*vS,0.),1.5); if(a<.004) discard; gl_FragColor=vec4(mix(cGlow,cMoon,.7)*.95,a); }"}));return r.frustumCulled=!1,r.renderOrder=6,r}function md(n=3400){let e=Kn(77),t=new $t;t.setAttribute("position",new Te([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),t.setIndex([0,1,2,1,3,2]);let i=new Float32Array(n*4);for(let r=0;r<n*4;r++)i[r]=e();t.setAttribute("aO",new bt(i,4)),t.instanceCount=n;let s=new We(t,gt({side:rt,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 aO; varying float vA; varying vec2 vQ; void main(){ float amt=max(uRain,uSnow), s=step(uRain,uSnow); float on=step(aO.w,amt);
    float sp=mix(9.+3.*aO.x,.75+.5*aO.x,s); vec3 b; float fy=fract(aO.y-uTime*sp/7.); b.y=fy*7.-.4; float drift=mix(.22,.9,s)*(1.-fy)*7.;
    b.x=mod(aO.x*37.+drift+s*.5*sin(uTime*.9+aO.z*30.)-uCam.x,18.)-9.+uCam.x; b.z=uCam.z-.9-aO.z*aO.z*15.;
    vec2 q=mix(vec2(.0016+.0026*aO.z,.30+.30*aO.w),vec2(.022+.02*aO.x),s); vec3 p=b+vec3(position.x*q.x+(1.-s)*position.y*q.y*-.22, (position.y-s*.5)*q.y*(1.+s), 0.);
    vQ=vec2(position.x,position.y*2.-1.); vA=on*mix(.22+.36*aO.z,.85,s)*smoothstep(0.,.8,b.y-terrain(b.xz)); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:"varying float vA; varying vec2 vQ; void main(){ float s=step(uRain,uSnow); float a=vA*mix(max(1.-abs(vQ.x),0.)*smoothstep(1.,.2,abs(vQ.y)),smoothstep(1.,.2,length(vQ)),s); if(a<.004) discard; gl_FragColor=vec4(cGlow*1.15+cMoon*.12+s*.22,a); }"}));return s.frustumCulled=!1,s.renderOrder=7,s}var Kc={Action:["#8f1216","#f1e6cf"],Adventure:["#1f4a3a","#f1e6cf"],Creative:["#e9dfc8","#17181a"],Puzzle:["#4a2350","#f3e3c6"],Racing:["#c46a12","#1a1410"],Sandbox:["#16384a","#f1e6cf"],Social:["#1a1817","#d8a650"],Sports:["#2b5f86","#f6eedb"],Strategy:["#5a3a1c","#f1e0bd"],Other:["#3c4448","#f1e6cf"]},Ba=13,vd=2.95,Py=.35,Ly=n=>new Promise(e=>{if(!n)return e(null);let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src=n});async function Iy(n,e){let s=document.createElement("canvas");s.width=512,s.height=1536;let r=s.getContext("2d"),[a,o]=n.add?Kc.Creative:Kc[n.genre]||Kc.Other;r.fillStyle=a,r.fillRect(0,0,512,1536);let l=e*77+9,c=()=>(l=l*16807%2147483647)/2147483647;r.globalAlpha=.06;for(let p=0;p<900;p++)r.fillStyle=c()>.5?"#000":"#fff",c()>.5?r.fillRect(0,c()*1536,512,1):r.fillRect(c()*512,0,1,1536);r.globalAlpha=1,r.fillStyle=o,r.globalAlpha=.92,r.fillRect(0,1386,512,12),r.fillRect(0,1414,512,5),n.add||(r.globalAlpha=.95,r.font="76px Yuji",r.textAlign="center",r.textBaseline="middle",r.fillText(n.genre,512/2,62)),r.beginPath(),r.arc(512/2,300,176,0,7),r.lineWidth=13,r.strokeStyle=o,r.setLineDash([]),r.stroke(),r.globalAlpha=1;let u=n.add?null:await Ly(n.icon);u?r.drawImage(u,512/2-128,172,256,256):(r.fillStyle=o,r.font="230px Yuji",r.textAlign="center",r.textBaseline="middle",r.fillText(n.add?"+":n.name[0],512/2,308)),r.save(),r.translate(512/2,540),r.rotate(Math.PI/2),r.fillStyle=o,r.textAlign="left",r.textBaseline="middle";let h=216;do r.font=h+"px Yuji",h-=6;while(r.measureText(n.name).width>830&&h>50);r.fillText(n.name,0,0),r.restore();let f=new vn(s);return f.colorSpace=Gt,f.anisotropy=8,f}async function gd(n){let e=new vt;for(let t=0;t<n.length;t++){let i=new vt,s=n[t].x,r=Py-t%2*.55,a=gn(s,r);i.position.set(s-.62,a,r),i.rotation.z=(t%3-1)*.018;let o=gt({vertexShader:"varying vec3 vN,vW; void main(){ vN=mat3(modelMatrix)*normal; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:"varying vec3 vN,vW; void main(){ float l=.25+.75*max(dot(normalize(vN),normalize(vec3(-.5,.3,.6))),0.); gl_FragColor=vec4(applyMist(vec3(.13,.09,.055)*l+cMoon*.03,vW),1.); }"}),l=new We(new Zn(.022,.03,3.75,10),o);l.position.y=1.8;let c=new We(new Zn(.015,.015,1.16,8),o);c.rotation.z=Math.PI/2,c.position.set(.54,3.56,0);let u={uT:{value:await Iy(n[t],t)},uS:{value:t*2.7},uHot:{value:0}},h=new zt(1.02,2.95,26,44);h.translate(.54,-1.475,0);let f=new We(h,gt({uniforms:u,side:rt,vertexShader:`uniform float uS; varying vec2 vUv; varying vec3 vW,vN;
      vec3 f(vec2 q){ float s=q.x, d=-q.y/2.95; float g=.35+.65*gust((modelMatrix*vec4(0.,0.,0.,1.)).xz); float a=d*(.3+.7*s)*g;
        float z=.17*a*sin(s*3.6-d*4.4-uTime*3.1+uS)+.06*a*sin(s*8.-d*9.-uTime*5.3+uS*2.)-.22*a*d; return vec3(q.x+.2*a*d*d,q.y+.1*a*d*s,z); }
      void main(){ vUv=uv; vec3 p=f(position.xy),dx=f(position.xy+vec2(.02,0.))-p,dy=f(position.xy+vec2(0.,.02))-p; vN=normalize(mat3(modelMatrix)*cross(dx,dy)); p.y+=3.54; vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform sampler2D uT; uniform float uHot; varying vec2 vUv; varying vec3 vW,vN;
      void main(){ vec3 t=texture2D(uT,vUv).rgb; vec3 n=normalize(vN); if(n.z<0.)n=-n; float l=.2+.9*pow(max(dot(n,normalize(vec3(-.55,.25,.8))),0.),1.6);
        vec3 c=t*l*mix(.58,1.12,uHot)*vec3(1.,.97,.92)+t*cMoon*.1; gl_FragColor=vec4(applyMist(c,vW),1.); }`}));f.frustumCulled=!1,i.add(l,c,f);let p=new We(new zt(1.2,3.2),new mr({visible:!1}));p.position.set(.54,2.05,.1),p.userData.k=t,i.add(p),i.userData={u,hit:p,target:0},e.add(i)}return e}function xd(n,e,t,i){let s=t*7919+13,r=()=>(s=s*16807%2147483647)/2147483647,a=(c,u)=>c+r()*(u-c),o="",l=(c,u,h,f,p)=>{let g=Math.max(6,(u-c)/14|0),x=[],m=[];for(let d=0;d<=g;d++){let y=d/g,v=f*(1-.85*y**5)*(y<.06?.7+5*y:1),_=(r()-.5)*f*.35,T=Math.sin(y*2.6)*-e*.035;x.push([c+(u-c)*y,h+T-v/2+_]),m.unshift([c+(u-c)*y,h+T+v/2+_*.5])}o+=`<path opacity="${p.toFixed(2)}" d="M${x.concat(m).map(d=>d.map(y=>y.toFixed(1))).join("L")}Z"/>`};for(let c=0;c<15;c++){let u=c/14,h=Math.abs(u-.5)<.27;l(n*a(0,h?.02:.08),n*(h?a(.9,.99):a(.6,.97)),e*(.17+.66*u),e*(h?a(.13,.2):a(.04,.11)),h?a(.9,1):a(.3,.75))}for(let c=0;c<9;c++)l(n*a(.7,.88),n*a(.93,1),e*a(.2,.8),a(.8,2.4),a(.4,.8));return`<svg width="${n}" height="${e}" viewBox="0 0 ${n} ${e}" fill="${i}">${o}</svg>`}var wd=n=>new He(n),yd=wd(9428208),_d=wd(15986402),Md=20261225,xn=()=>(Md=Md*16807%2147483647)/2147483647,bd=()=>{for(;;){let n=new C(xn()*2-1,xn()*2-1,xn()*2-1);if(n.lengthSq()<1)return n}},Dy=()=>bd().normalize().multiplyScalar(9+xn()*9),jc=329741,Cs=2100;function Ed(){let n=new hn,e=new Pt(38,1,.1,80),t=new vt;n.add(t);let i=[],s=new Map,r=.25,a=v=>[v.x,v.y,v.z].map(_=>Math.floor(_/r)).join();for(;i.length<Cs;){let v=bd().normalize(),_=xn()<.74,T=v.x<0?-1:1,A=1+.085*Math.sin(v.y*11+3*Math.sin(v.z*7))+.06*Math.sin(v.z*15+v.x*9),S=(_?.93+xn()*.09:Math.cbrt(xn())*.88)*A,P=new C(v.x*1.12,v.y*.98,v.z*1.22).multiplyScalar(S*1.42);P.x+=T*.09,P.y<-.7&&P.multiplyScalar(.93);let Z={p:P,f:Dy(),k:xn(),s:_?.55+xn()*.75:.4+xn()*.5,c:yd.clone().lerp(_d,xn()*.6).multiplyScalar(_?.95:.6)};xn()<.03&&(Z.s=2.1,Z.c=_d.clone()),Z.n=i.length,i.push(Z);let w=a(P);(s.get(w)||s.set(w,[]).get(w)).push(Z)}let o=[];for(let v of i){let[_,T,A]=a(v.p).split(",").map(Number),S=[];for(let P=-1;P<2;P++)for(let Z=-1;Z<2;Z++)for(let w=-1;w<2;w++)for(let R of s.get([_+P,T+Z,A+w].join())||[]){let N=R.p.distanceTo(v.p);R!==v&&N<r&&S.push([N,R])}S.sort((P,Z)=>P[0]-Z[0]).slice(0,4).forEach(([,P])=>{(P.k>v.k||xn()<.4)&&(o.push([v,P]),xn()<.06&&xn())})}let l={uG:{value:0},uB:{value:0},uHot:{value:new C(1,.17,.06)},uPx:{value:1},uGlow:{value:0},uAsp:{value:1},uTi:{value:0},uWay:{value:0}},c=new qt(new Float32Array(Cs*3),3),u=`uniform float uG,uB,uPx,uTi,uWay; attribute vec3 from; attribute float seed; varying float vG,vH,vM;
    vec3 place(){ float s=seed; vec3 p=position+vec3(sin(s*31.),cos(s*47.),sin(s*23.))*.035,n=normalize(p); vH=0.; vM=1.;
      if(uWay>1.5){ float k=clamp(uB*1.5-seed*.5,0.,1.),m=k*k*k*(k*(k*6.-15.)+10.),g=smoothstep(0.,.55,k),a=(g-m)*5.2+.6*g*(1.-m),c=cos(a),d=sin(a); vM=m; vec3 q=mix(from,p,m); float R=length(q.xy); q.z=mix(q.z,p.z*m+sin(R*1.6-uTi*2.)*.35,g*(1.-m)*.8); q.xy=mat2(c,d,-d,c)*q.xy; q+=vec3(sin(uTi*1.3+seed*40.),cos(uTi*1.1+seed*55.),sin(uTi*.9+seed*21.))*.16*(1.-m); vG=smoothstep(.35,1.,k); vH=(1.-vG)*.9; return q; }
      if(uWay>.5){ float F=uB*4.6,d=length(p)+.55*fract(seed*9.1)+.25*sin(atan(p.y,p.x)*5.),e=F-d; vG=1.; vH=e<0.?-1.:exp(-e*2.6)*(1.-smoothstep(.75,1.,uB)); return p*(1.+.05*max(vH,0.)); }
      if(uB<=0.){ vG=0.; float k=clamp((uG*1.25-s*.25)/.62,0.,1.),m=k*k*(3.-2.*k),e=clamp((uG-.42-.10*fract(s*5.3))/.48,0.,1.); e*=e*e; float a=s*151.+uG*2.6+e*7.,R=(1.55+1.5*pow(fract(s*9.7),1.6))*(1.-e); vec3 o=vec3(cos(a)*R,sin(a)*R,sin(a*2.+s*20.)*.5*(1.-e)),q=mix(from,o,m); q.xy+=vec2(sin(uTi*3.+s*40.),cos(uTi*2.6+s*55.))*.14*k*(1.-k); return q+n*.05*e; }
      float b=uB,rest=1.-smoothstep(.7,1.,b); vG=smoothstep(0.,.92,b); float f=exp(-b*6.5)*cos(b*9.5)*rest,fly=pow(b,.55)*pow(1.-b,2.6)*pow(fract(s*17.),5.)*15.; return p*(1.-f)+n*fly; }`,h={transparent:!0,depthWrite:!1,depthTest:!1,blending:mn,uniforms:l},f=new tt,p=(v,_,T,A)=>v.setAttribute(_,new Te(A,T));p(f,"position",3,i.flatMap(v=>v.p.toArray())),p(f,"color",3,i.flatMap(v=>v.c.toArray())),p(f,"size",1,i.map(v=>v.s)),p(f,"seed",1,i.map(v=>v.k)),f.setAttribute("from",c);let g=new Pi(f,new Je({...h,vertexShader:u+`attribute vec3 color; attribute float size; uniform vec3 uHot; varying vec3 vC; varying float vA; void main(){ vec3 p=place(); float tw=.72+.28*sin(seed*60.),fresh=uWay>.5?step(-.5,vH):uB>0.?1.:smoothstep(0.,.10,uG*1.25-seed*.25),hot=uWay>.5?max(vH,0.):1.-smoothstep(.25,.9,vG); vC=mix(color,uWay>.5?mix(uHot,vec3(1.),uWay<1.5?hot*.8:.25):mix(uHot,vec3(1.,.93,.84),uB>0.?exp(-uB*9.):uG*uG*.6),hot);
      vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_PointSize=min(120.,size*(1.+hot*(1.3+1.6*fract(seed*13.)))*uPx*58./-m.z); vA=(tw+hot*1.3)*fresh*mix(1.,smoothstep(-26.,-9.,m.z),vG); }`,fragmentShader:"varying vec3 vC; varying float vA; void main(){ vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); if(r>1.)discard; float core=exp(-r*20.),halo=exp(-r*4.)*(1.-r); gl_FragColor=vec4(vC*(core*2.2+halo*.55),vA); }"})),x=f.clone();for(let v of["position","seed"])x.setAttribute(v,f.attributes[v]);x.setAttribute("from",c),x.setIndex(o.flatMap(([v,_])=>[v.n,_.n]));let m=new xr(x,new Je({...h,vertexShader:u+"varying float vA; void main(){ vec4 m=modelViewMatrix*vec4(place(),1.); gl_Position=projectionMatrix*m; float q=uB-.16-.42*fract(seed*5.7); vA=(uWay>1.5?smoothstep(.90,1.,vM)*.15*smoothstep(.55,.95,uB)+smoothstep(.94,1.,vM)*.4*exp(-pow((uB-.80-.1*fract(seed*5.7))*14.,2.))*(1.-smoothstep(.88,1.,uB)):uWay>.5?step(-.5,vH)*(.15+.85*max(vH,0.)):.15*smoothstep(0.,.2,q)+.75*exp(-q*q*260.)*step(.001,uB))*smoothstep(-26.,-9.,m.z); }",fragmentShader:`varying float vA; void main(){ gl_FragColor=vec4(${yd.toArray().map(v=>v.toFixed(5)).join()},vA); }`})),d=new We(new zt(9,7.4),new Je({...h,vertexShader:"varying vec2 v; void main(){ v=uv*2.-1.; vec4 m=modelViewMatrix*vec4(0.,0.,0.,1.); m.xy+=position.xy; gl_Position=projectionMatrix*m; }",fragmentShader:"uniform float uGlow; varying vec2 v; void main(){ float r=length(v); vec3 c=mix(vec3(.10,.34,.44),vec3(.42,.30,.16),exp(-r*r*14.)); gl_FragColor=vec4(c,exp(-r*r*5.5)*.62*smoothstep(1.,.7,r)*uGlow); }"}));d.renderOrder=-1;for(let v of[d,g,m])v.frustumCulled=!1,t.add(v);function y(v,_,T,A,S=0){e.aspect=l.uAsp.value=v/_,e.fov=v/_>1.2?38:60,e.position.set(0,0,(v/_>2?11.4:12.6)-S),e.lookAt(0,.05,0),e.updateProjectionMatrix(),e.updateMatrixWorld(),l.uPx.value=T*_/956,t.rotation.set(.06,A,0),t.updateMatrixWorld()}return{scene:n,cam:e,mind:t,U:l,from:c,frame:y}}var Uy=n=>Math.min(1,Math.max(0,n)),zy=(n,e,t)=>{let i=Uy((t-n)/(e-n));return i*i*(3-2*i)};function Ha(n,e){let t=new Rt(4,4,{samples:4,depthBuffer:!1}),i=new He,s={t:{value:t.texture},uBk:{value:0},uG:{value:0},uB:{value:0},uAs:{value:1},uHot:{value:e}},r=new Cn(new Je({uniforms:s,transparent:!0,depthTest:!1,depthWrite:!1,blending:Bt,blendSrc:Et,blendDst:qn,vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`uniform sampler2D t; uniform float uBk,uG,uB,uAs; uniform vec3 uHot; varying vec2 v; float hh(float x){ return fract(sin(x*127.1)*43758.5453); } float n1(float x){ float i=floor(x),f=fract(x); return mix(hh(i),hh(i+1.),f*f*(3.-2.*f)); }
    void main(){ vec2 p=(v*2.-1.)*vec2(uAs,1.)-vec2(0.,-.012); float r=length(p),a=atan(p.y,p.x),end=1.-smoothstep(.55,1.,uB); vec3 c=texture2D(t,v).rgb,o=vec3(0.);
      if(uB<=0.){ float g=pow(uG,4.),dim=1.-smoothstep(.965,1.,uG)*.75; o=(mix(uHot,vec3(1.,.93,.84),g)*(exp(-r*mix(9.,26.,g))*.9*g+exp(-r*r*mix(900.,5000.,uG))*2.2*smoothstep(.35,.9,uG)))*dim; o+=vec3(1.,.9,.8)*exp(-abs(p.y)*340.)*exp(-abs(p.x)*5.)*g*dim*.9; }
      else { float R=2.7*pow(uB,.62),w=mix(.035,.22,uB),d=(r-R)/w,ring=exp(-d*d)*(d>0.?1.:1.)+.35*exp(-max(-d,0.)*.9)*step(d,0.)*step(uB,.6); float sp=.45+1.1*n1(a*7.+4.)*n1(a*19.+9.); 
        o+=mix(vec3(1.,.95,.88),vec3(.30,.72,.85),smoothstep(.0,.35,uB))*ring*sp*exp(-uB*6.5)*1.15; // the front
        o+=vec3(1.,.96,.9)*(exp(-uB*26.)*.75+exp(-uB*7.)*exp(-r*mix(2.2,7.,uB))*1.5); // the light of it
        float ray=pow(n1(a*11.+1.7),5.)+.7*pow(n1(a*31.+8.),7.); o+=mix(vec3(1.,.86,.7),vec3(.56,.86,.94),smoothstep(0.,.3,uB))*ray*exp(-r*1.5)*smoothstep(0.,.12,r)*exp(-uB*8.)*2.2; 
        // where the front passes, the picture splits a little into its colours
        vec2 q=normalize(p+1e-4)*.012*exp(-d*d*.5)*end/vec2(uAs,1.); c=vec3(texture2D(t,v+q).r,c.g,texture2D(t,v-q).b); }
      gl_FragColor=vec4(c+o*end+uBk*vec3(${[16,8,0].map(u=>((jc>>u&255)/255).toFixed(5)).join()}),uBk); }`}));function a(u,h,f,{g:p,b:g,back:x,t:m,seats:d}){let y=u.getPixelRatio(),v=Math.round(h*y),_=Math.round(f*y);(t.width!==v||t.height!==_)&&t.setSize(v,_);let T=Math.pow(1-g,3);n.frame(h,f,y,g>0?-2.6*T:0,5.2*Math.pow(1-g,2.4)),g<=0&&d&&d();let A=n.U;A.uG.value=p,A.uB.value=g,A.uTi.value=m,A.uGlow.value=zy(.05,.6,g),A.uHot.value.copy(e),s.uBk.value=x,s.uG.value=p,s.uB.value=g,s.uAs.value=h/f;let S=u.autoClear,P=u.getClearAlpha();u.getClearColor(i),u.setClearColor(0,0),u.setRenderTarget(t),u.clear(),u.render(n.scene,n.cam),u.setClearColor(i,P),u.setRenderTarget(null),u.autoClear=!1,r.render(u),u.autoClear=S}let o={t:{value:t.texture},uBk:{value:0},uA:{value:1},uAt:{value:new C(0,0,1)},uCh:{value:0}},l=new Cn(new Je({uniforms:o,transparent:!0,depthTest:!1,depthWrite:!1,blending:Bt,blendSrc:Et,blendDst:qn,vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`uniform sampler2D t; uniform float uBk,uA,uCh; uniform vec3 uAt; varying vec2 v; vec3 g(vec2 p){ return p.x<0.||p.y<0.||p.x>1.||p.y>1.?vec3(0.):texture2D(t,p).rgb; } void main(){ vec2 p=uAt.z==1.&&uAt.x==0.&&uAt.y==0.?v:(v-.5-uAt.xy)/uAt.z+.5; vec3 c=g(p); if(uCh>0.){ vec2 q=(p-.5)*uCh; c=vec3(g(p+q).r,c.g,g(p-q).b); } gl_FragColor=vec4(c*uA+uBk*vec3(${[16,8,0].map(u=>((jc>>u&255)/255).toFixed(5)).join()}),uBk); }`}));function c(u,h,f,{way:p,b:g,back:x,t:m,a:d=1,glow:y=1,spin:v=0,near:_=0,at:T=null,split:A=0,tint:S=e}){let P=u.getPixelRatio(),Z=Math.round(h*P),w=Math.round(f*P);(t.width!==Z||t.height!==w)&&t.setSize(Z,w),n.frame(h,f,P,v,_);let R=n.U;R.uWay.value=p,R.uG.value=1,R.uB.value=g,R.uTi.value=m,R.uGlow.value=y,R.uHot.value.copy(S),o.uBk.value=x,o.uA.value=d,o.uCh.value=A,T?o.uAt.value.set(T.x,T.y,T.k):o.uAt.value.set(0,0,1);let N=u.autoClear,q=u.getClearAlpha();u.getClearColor(i),u.setClearColor(0,0),u.setRenderTarget(t),u.clear(),u.render(n.scene,n.cam),u.setClearColor(i,q),u.setRenderTarget(null),u.autoClear=!1,l.render(u),u.autoClear=N,R.uWay.value=0}return{render:a,arrive:c}}var Ze={cuts:[.08,.28,.385,.465,.53,.58,.62],ink:.68,hold:.7,fall:.8,out:2.72,draw:1.78,form:2.8,burst:2.88,arrive:3.78,fade:2.78},Va=19,Td=6.5,Fy=5.5+(Va-1)*Td+9,ns=n=>Math.min(1,Math.max(0,n)),Ps=(n,e,t)=>{let i=ns((t-n)/(e-n));return i*i*(3-2*i)},Ad=n=>{let e=ns((n-Ze.hold)/(Ze.out-Ze.hold));return Fy*(.13*e+.87*Math.pow(e,2.25))},Wa=Array.from({length:Va},(n,e)=>{let t=Ze.hold,i=Ze.out;for(let s=0;s<24;s++){let r=(t+i)/2;Ad(r)<5.5+e*Td?t=r:i=r}return t}),Ny=329741,Jc=`float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
  float fb(vec2 p){ return .5*n(p)+.25*n(p*2.03+7.)+.125*n(p*4.1+13.)+.0625*n(p*8.3+29.); }`,Ga=1,xt=()=>(Ga=Ga*16807%2147483647)/2147483647;function Sd(n){return[[-.1,.02,21],[.35,.1,-38],[-.45,-.15,64],[.1,-.35,6],[-.2,.42,-17],[.75,-.1,78],[.05,.05,-62]].map(([t,i,s],r)=>{let a=(s+(xt()-.5)*10)*Math.PI/180;return{x:t*n+(xt()-.5)*.12,y:i+(xt()-.5)*.1,a,dir:r%2?-1:1,w:r===0?1:.55+xt()*.35,t:Ze.cuts[r],slip:(r===0?.085:.03+xt()*.025)*(r%2?-1:1)}})}function Oy(n,e,t){let i=-Math.sin(e.a),s=Math.cos(e.a),r=[],a=o=>(o[0]-e.x)*i+(o[1]-e.y)*s;for(let{p:o,s:l}of n){let c=[],u=[];o.forEach((h,f)=>{let p=o[(f+1)%o.length],g=a(h),x=a(p);if((g>=0?c:u).push(h),g*x<0){let m=g/(g-x),d=[h[0]+(p[0]-h[0])*m,h[1]+(p[1]-h[1])*m];c.push(d),u.push(d)}}),[c,u].forEach((h,f)=>{if(h.length>2){let p=[...l];p[t]=f?-1:1,r.push({p:h,s:p})}})}return r}function Rd({mind:n}){let e,t,i=!1,s=null,r=null,a=null,o=null;function l(){e||(t=document.createElement("canvas"),t.id="gate",document.body.append(t),e=new Ms({canvas:t,antialias:!0,powerPreference:"high-performance"}),e.setClearColor(Ny,1),e.autoClear=!1,s=u(),r=Ha(n,new C(1,.3,.08)),a=new Rt(4,4,{type:sn,samples:4}),o=h())}let c={uT:{value:0},uMap:{value:null},uAsp:{value:1},uFall:{value:0},uInk:{value:0},uPx:{value:1},uShk:{value:new et},uC:{value:Array.from({length:7},()=>new et)},uD:{value:Array.from({length:7},()=>new et)}};function u(){let N=new hn,q=new Pt(58,1,.1,170),U={uT:c.uT,uZ:{value:0},uPx:c.uPx,uDawn:{value:0},uLit:{value:0},uHono:{value:Ua}},O=`uniform float uZ,uT,uDawn,uLit; ${Jc}
      float lit(float k){ float a=uLit-k*13.; return smoothstep(0.,1.5,a)*(1.35+3.2*exp(-max(a,0.)*.10)); } // the lanterns catch one after another, running ahead of you, and flare as they do
      vec3 light(vec3 c,vec3 w,vec3 nn){ // a lantern hangs every second gate, on alternate sides
        float k=floor(-w.z/13.+.5); vec3 s=vec3(mod(k,2.)<.5?-1.75:1.75,2.9,-k*13.+.9),v=s-w; float d2=dot(v,v),fl=(.86+.14*sin(uT*9.+k*4.))*lit(k); float lam=.35+.65*max(dot(nn,normalize(v)),0.);
        vec3 e=vec3(0.,2.6,-140.)-w; float back=pow(max(dot(nn,normalize(e)),0.),1.)*.5;
        return c*(vec3(.26,.33,.44)+vec3(1.9,.92,.42)*fl*lam*3.9/(1.+d2*.42)+vec3(.55,.85,1.)*back*(.5+uDawn)); }
      vec3 shine(vec3 w,vec3 nn,float gl){ vec3 e=normalize(cameraPosition-w),a=vec3(0.); float k0=floor(-w.z/13.+.5); for(int i=0;i<2;i++){ float k=k0+float(i)*sign(-w.z/13.+.5-k0-.5); vec3 v=vec3(mod(k,2.)<.5?-1.75:1.75,2.9,-k*13.+.9)-w; float d2=dot(v,v); a+=lit(k)*vec3(1.,.62,.32)*pow(max(dot(nn,normalize(normalize(v)+e)),0.),12.+70.*gl)*gl*2.6/(1.+d2*.3); }
        return a+vec3(.35,.62,.8)*pow(max(1.-dot(nn,e),0.),4.)*gl*(.10+.5*uDawn); }
      vec3 fog(vec3 c,vec3 w){ float d=uZ-w.z,f=1.-exp(-pow(max(d,0.)*.0165,1.35)); vec3 m=mix(vec3(.03,.05,.072),mix(vec3(.16,.26,.31),vec3(.62,.24,.10),uDawn),smoothstep(40.,110.,d)*exp(-pow((w.y-2.6)*.2,2.)-pow(w.x*.22,2.))*(.55+uDawn*.6)); return mix(c,m,f); }`,Y=(G,ee={})=>new Je({uniforms:U,side:rt,...ee,vertexShader:"varying vec3 vP,vW,vN; void main(){ vP=position; vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vP,vW,vN; ${O} void main(){ vec3 nn=normalize(vN)*(gl_FrontFacing?1.:-1.); ${G} }`}),K=Oa(),$=Va,Q=new ft,se=K.children[0].geometry,ne=so(K.children.slice(1).map(G=>{G.updateMatrix();let ee=(G.geometry.index?G.geometry.toNonIndexed():G.geometry.clone()).applyMatrix4(G.matrix);for(let J of Object.keys(ee.attributes))J!=="position"&&J!=="normal"&&ee.deleteAttribute(J);return ee})),ce=(G,ee,J,fe)=>{let ue=new gr(G,ee,J);for(let M=0;M<J;M++)ue.setMatrixAt(M,fe(M));return ue.frustumCulled=!1,N.add(ue),ue},ge=G=>Q.makeScale(1+.02*Math.sin(G*5),1+.03*Math.sin(G*3.1),1.15).setPosition(.06*Math.sin(G*2.3),0,-G*6.5),k=new Je({uniforms:U,vertexShader:"attribute vec4 g; varying vec4 vG; varying vec3 vP,vW,vN; varying float vI; void main(){ vP=position; vG=vec4(g.xy,g.z+instanceMatrix[3].z*.37,g.w); vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec4 vG; varying vec3 vP,vW,vN; ${O} ${za} void main(){ float b,gl; vec3 c=timber(vG,vP,b,gl),nn=normalize(vN); nn=bump(nn,vW,b,.016*smoothstep(38.,6.,uZ-vW.z));
        float under=mix(.45,1.,smoothstep(0.,.5,abs(vP.y-5.36)+step(5.4,vP.y))); c*=mix(1.,under,step(4.9,vP.y)); vec3 o=light(c*1.05,vW,nn); float m=max(o.r,max(o.g,o.b))+1e-4,t=1.-exp(-m*1.5); o*=t/m; o=mix(o,vec3(dot(o,vec3(.4,.45,.15))),.10)+o.r*o.r*vec3(.0,.10,.035); gl_FragColor=vec4(fog(o*.94+shine(vW,nn,gl)*.8,vW),1.); }`});ce(se,k,$,ge),ce(ne,Y("vec3 c=mix(vec3(.72,.62,.42),vec3(.80,.78,.72),step(.225,vP.z)); c*=.62+.55*fb(vP.xy*vec2(26.,9.)); gl_FragColor=vec4(fog(light(c,vW,nn),vW),1.);"),4,G=>ge(G*5+2));let z=new ai(.24,40,48);{let G=z.attributes.position;for(let ee=0;ee<G.count;ee++){let J=G.getY(ee)/.24,fe=Math.abs(J)>.86?.52/Math.max(Math.sqrt(1-J*J),.02):1+.022*Math.cos(J*62);G.setXYZ(ee,G.getX(ee)*Math.min(fe,1.4),G.getY(ee)*1.4,G.getZ(ee)*Math.min(fe,1.4))}z.computeVertexNormals()}return ce(z,Y("float y=vP.y/.336,k=floor(-vW.z/13.+.5),rib=.86+.14*cos(y*62.),face=abs(dot(nn,normalize(cameraPosition-vW))),fib=fb(vec2(atan(vP.x,vP.z)*9.,vP.y*60.)),fl=(.92+.08*sin(uT*9.+k*4.))*(.05+min(lit(k),2.4)); float core=exp(-pow((y+.18)*1.5,2.))*pow(face,1.3); vec3 c=mix(vec3(.92,.33,.09),vec3(1.7,1.12,.56),core)*rib*(.82+.36*fib)*fl; c=mix(c,vec3(.05,.035,.03)*(.6+face),step(.865,abs(y))); gl_FragColor=vec4(fog(c,vW),1.);"),Math.ceil(Va/2),G=>Q.identity().setPosition(G%2?1.75:-1.75,2.9,-G*13+.9)),ce(new zt(30,190,1,1).rotateX(-Math.PI/2),Y(`vec2 q=vW.xz*vec2(.95,.7); q.x+=.5*mod(floor(q.y),2.); vec2 f=abs(fract(q)-.5); float seam=smoothstep(.5,.44,max(f.x,f.y)),st=h(floor(q)),path=smoothstep(1.95,1.75,abs(vW.x)+.18*n(vW.xz*3.));
      vec3 stone=vec3(.25,.27,.3)*(.55+.6*st)*(.35+.65*seam)*(.7+.6*fb(vW.xz*6.)),grass=vec3(.028,.045,.04)*(.4+1.2*fb(vW.xz*vec2(5.,2.)));
      float k=floor(-vW.z/13.+.5); vec3 s=vec3(mod(k,2.)<.5?-1.75:1.75,0.,-k*13.+.9); float wet=exp(-pow((vW.x-s.x)*1.3,2.)-pow((vW.z-s.z)*.22,2.))*(.35+.65*fb(vW.xz*vec2(9.,2.)));
      vec3 c=light(mix(grass,stone,path),vW,vec3(0.,1.,0.))+vec3(1.,.42,.15)*wet*path*.5*lit(k); gl_FragColor=vec4(fog(c,vW),1.);`),1,()=>Q.identity().setPosition(0,0,-75)),ce(new Zn(.32,.48,22,9),Y("vec3 c=vec3(.05,.055,.06)*(.5+fb(vP.xy*vec2(9.,.6))); gl_FragColor=vec4(fog(light(c,vW,nn),vW),1.);"),90,G=>Q.identity().setPosition((G%2?1:-1)*(4.4+xt()*9),10.5,-xt()*165+4)),((G,ee,J,fe)=>{let ue=new tt,M=[],H=[];for(let D=0;D<G;D++)M.push(...ee(D)),H.push(xt());ue.setAttribute("position",new Te(M,3)),ue.setAttribute("k",new Te(H,1));let I=new Pi(ue,new Je({uniforms:U,transparent:!0,depthWrite:!1,blending:mn,vertexShader:`attribute float k; uniform float uT,uPx,uDawn; varying float vK,vA; void main(){ vK=k; vec3 q=position; ${fe} }`,fragmentShader:`uniform float uT; varying float vK,vA; void main(){ vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); if(r>1.)discard; ${J} }`}));I.frustumCulled=!1,N.add(I)})(260,()=>[(xt()-.5)*8,xt()*5.5,-xt()*118],"float a=vK*20.+uT*5.; vec2 e=mat2(cos(a),-sin(a),sin(a),cos(a))*p; if(abs(e.y)>.42*(1.-e.x*e.x))discard; gl_FragColor=vec4(.85,.12,.08,vA*.8);","q.y-=mod(uT*.7+k*5.,5.)-2.5; q.x+=sin(uT*1.6+k*30.)*.5; vec4 m=viewMatrix*vec4(q,1.); gl_Position=projectionMatrix*m; gl_PointSize=min(26.,uPx*62./-m.z); vA=smoothstep(.4,2.,-m.z)*exp(m.z*.03);"),{scene:N,cam:q,V:U}}function h(){return new Cn(new Je({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},uV:{value:0},uT:c.uT,uAsp:c.uAsp,uDk:{value:0},uHit:{value:0}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`uniform sampler2D t; uniform float uV,uT,uAsp,uDk,uHit; varying vec2 v; ${Jc} void main(){ vec2 p=v-.5; float r=length(p*vec2(uAsp,1.)),j=h(gl_FragCoord.xy+fract(uT)*91.),am=uV*.34*smoothstep(.02,.75,r)+uHit*.16; vec3 c=vec3(0.),ws=vec3(0.);
      for(int i=0;i<14;i++){ float x=(float(i)+j)/14.; vec3 w=vec3(1.5-x*1.1,1.,.45+x*1.1); c+=min(texture2D(t,.5+p*(1.-am*x)).rgb,vec3(3.))*w; ws+=w; } c/=ws;
      float a=atan(p.y,p.x*uAsp)*46.,ln=pow(n(vec2(a,uT*17.)),7.)*pow(n(vec2(a*.31+9.,log(r+.02)*3.+uT*(7.+16.*uV))),2.); c+=vec3(1.,.62,.34)*ln*smoothstep(.12,.8,r)*uV*1.6;
      c*=1.-(.30+.35*uV)*smoothstep(.35,1.15,r); c=c*(1.+.35*uHit); gl_FragColor=vec4(c*(1.-uDk),1.); }`}))}function f(N,q){let O=q.reduce(Oy,[{p:[[-N*1.16,-1.16],[N*1.16,-1.16],[N*1.16,1.16],[-N*1.16,1.16]],s:[0,0,0,0,0,0,0]}]),Y=[],K=[],$=[],Q=[],se=[],ne=(z,B,G,ee,J,fe)=>{for(let ue=1;ue<z.length-1;ue++)for(let M of[z[0],z[ue],z[ue+1]])Y.push(M[0],M[1],0),K.push(B,G),$.push(...ee),Q.push(J[0],J[1],J[2],J[3]),se.push(J[4],J[5],J[6],fe)};for(let{p:z,s:B}of O)ne(z,z.reduce((G,ee)=>G+ee[0],0)/z.length,z.reduce((G,ee)=>G+ee[1],0)/z.length,[xt(),xt(),xt()],B,0);for(let z=0;z<230;z++){let B=q[z%7],G=(xt()*2-1)*(N+.3),ee=B.x+Math.cos(B.a)*G+(xt()-.5)*.1,J=B.y+Math.sin(B.a)*G+(xt()-.5)*.1,fe=.012+Math.pow(xt(),3)*.06,ue=xt()*6;Math.abs(ee)>N||Math.abs(J)>1||ne([0,2.1+xt(),4.2+xt()].map(M=>[ee+Math.cos(ue+M)*fe*(.6+xt()),J+Math.sin(ue+M)*fe*(.6+xt())]),ee,J,[xt(),xt(),xt()],[0,0,0,0,0,0,0],1)}let ce=new tt,ge=(z,B,G)=>ce.setAttribute(z,new Te(B,G));ge("position",Y,3),ge("c",K,2),ge("k",$,3),ge("sa",Q,4),ge("sb",se,4);let k=new We(ce,new Je({uniforms:c,side:rt,depthTest:!0,vertexShader:`attribute vec2 c; attribute vec3 k; attribute vec4 sa,sb; uniform float uFall,uAsp,uT; uniform vec4 uShk,uC[7],uD[7]; varying vec2 vU,vP; varying float vL,vF,vS;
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
          gl_FragColor=vec4(c,1.); }`}));return k.frustumCulled=!1,k}let p="uniform vec4 uShk; vec2 shk(vec2 q){ float a=uShk.z; return mat2(cos(a),sin(a),-sin(a),cos(a))*q*uShk.w+uShk.xy; }";function g(N,q){let U=[],O=[],Y=[];q.forEach((G,ee)=>{let J=N*.95+.5,fe=.2*G.w,ue=Math.cos(G.a),M=Math.sin(G.a);for(let[H,I]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])U.push(G.x+ue*J*H-M*fe*I,G.y+M*J*H+ue*fe*I,0),O.push(H*G.dir,I),Y.push(G.t,ee*7.7,J/fe,G.w)});let K=new tt;K.setAttribute("position",new Te(U,3)),K.setAttribute("a",new Te(O,2)),K.setAttribute("b",new Te(Y,4));let $={uniforms:c,transparent:!0,depthTest:!1,depthWrite:!1,side:rt,blending:mn},Q=new We(K,new Je({...$,vertexShader:`attribute vec2 a; attribute vec4 b; uniform float uAsp; varying vec2 vA; varying vec4 vB; ${p} void main(){ vA=a; vB=b; vec2 q=shk(position.xy); gl_Position=vec4(q.x/uAsp,q.y,0.,1.); }`,fragmentShader:`uniform float uT,uFall; varying vec2 vA; varying vec4 vB; ${Jc} void main(){ float t=uT-vB.x; if(t<0.||t>.24)discard; float x=vA.x*.5+.5,head=t/.05,tr=head-x; if(tr<0.)discard; float y=vA.y+.12*sin(x*3.1416)-.06;
        float lens=pow(max(sin(3.1416*pow(clamp(x,0.,1.),.8)),0.),.8)*mix(smoothstep(0.,.55,tr),1.,smoothstep(1.,1.6,head)),die=exp(-max(t-.04,0.)*19.),thin=.25+.75*die; float hair=fb(vec2(x*vB.z*.05+vB.y,y*34.)),core=exp(-pow(abs(y)/max(lens*.058*thin,.003),1.5)),halo=exp(-abs(y)*11./max(lens,.05))*.55,tip=exp(-tr*tr*260.)*exp(-y*y*900.)*step(head,1.2)*1.6;
        float brs=smoothstep(.52,.62,hair)*exp(-abs(y)*5.)*lens*step(y*(mod(vB.y,2.)<1.?1.:-1.),.12); vec3 c=vec3(1.,.97,.92)*(core*2.+tip)+vec3(1.,.10,.05)*(halo+brs*.9); gl_FragColor=vec4(c*die,1.); }`})),se=322,ne=[],ce=[],ge=[];for(let G=0;G<se;G++){let ee=q[G%7],J=xt()*2-1,fe=N*.95+.5,ue=Math.cos(ee.a),M=Math.sin(ee.a),H=ee.dir*(.5+xt()*2.4),I=(xt()-.5)*1.5;ne.push(ee.x+ue*fe*J,ee.y+M*fe*J,0),ce.push(ue*H-M*I,M*H+ue*I),ge.push(ee.t+.05*(J*ee.dir*.5+.5),xt())}let k=new tt;k.setAttribute("position",new Te(ne,3)),k.setAttribute("v",new Te(ce,2)),k.setAttribute("z",new Te(ge,2));let z=new Pi(k,new Je({...$,vertexShader:`attribute vec2 v,z; uniform float uT,uAsp,uPx; varying float vA,vH; ${p} void main(){ float t=uT-z.x,l=.16+.4*z.y; vA=t<0.||t>l?0.:1.-t/l; vH=vA; vec2 q=position.xy+v*(1.-exp(-t*7.))*.17; q.y-=t*t*1.1; q=shk(q); gl_Position=vec4(q.x/uAsp,q.y,0.,1.); gl_PointSize=vA<=0.?0.:uPx*(3.+9.*z.y*z.y*z.y+4.*vA); }`,fragmentShader:"varying float vA,vH; void main(){ if(vA<=0.)discard; vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); gl_FragColor=vec4(mix(vec3(1.,.22,.06),vec3(1.,.9,.75),vH*vH)*(exp(-r*7.)*1.7)*vA,1.); }"}));Q.frustumCulled=z.frustumCulled=!1,Q.renderOrder=5,z.renderOrder=6;let B=new vt;return B.add(Q,z),B}function x(N){N.forEach((q,U)=>{c.uC.value[U].set(q.x,q.y,Math.cos(q.a),Math.sin(q.a)),c.uD.value[U].set(0,0,q.t,q.slip)})}function m(){let N=n.from.array,q=n.scene.children[0].children[1].geometry.attributes.seed.array,U=c.uAsp.value;for(let O=0;O<q.length;O++){let Y=q[O]*977.3%1,K=q[O]*6283.1%6.2832,$=2.2+3.4*Math.sqrt(Y);N[O*3]=Math.cos(K)*$*Math.max(1,U*.75),N[O*3+1]=Math.sin(K)*$,N[O*3+2]=3*(Y-.5)}n.from.needsUpdate=!0}function d(){if(l(),y(),i)return;Ga=7;let N=Sd(c.uAsp.value);x(N);let q=new hn;q.add(f(c.uAsp.value,N),g(c.uAsp.value,N)),c.uMap.value=null,e.compile(q,new oi),_=q;let U=v;v={front:q,flat:new oi,home:!0};for(let O of[.4,1.2,2.5,3.2])P(O),Z();v=U,e.clear()}function y(){let N=Math.min(devicePixelRatio||1,innerWidth>2e3?1:1.4);e.setPixelRatio(N),e.setSize(innerWidth,innerHeight,!1),a.setSize(Math.round(innerWidth*N),Math.round(innerHeight*N)),c.uAsp.value=innerWidth/innerHeight,c.uPx.value=N*innerHeight/956,s.cam.aspect=c.uAsp.value,s.cam.updateProjectionMatrix()}let v=null,_=null,T=[];function A(N,q,U=!0){if(i)return;i=!0,l(),y(),Ga=(Math.random()*1e9|0)+1,t.className="on",c.uT.value=0,c.uFall.value=0,c.uInk.value=0;let O=Sd(c.uAsp.value),Y=new hn,K=new oi;x(O),Y.add(f(c.uAsp.value,O),g(c.uAsp.value,O));let $=new Xt(N);$.colorSpace=Wt,$.minFilter=Dt,$.generateMipmaps=!1,$.wrapS=$.wrapT=Zr,$.needsUpdate=!0,c.uMap.value=$,v={front:Y,flat:K,tex:$,done:q,home:U,told:!1}}let S=()=>v.home?Ze.arrive:Ze.fade;function P(N){if(!v)return;c.uT.value=N;let{V:q,cam:U}=s,O=ns((N-Ze.hold)/(Ze.out-Ze.hold)),Y=Math.max(0,N-Ze.fall);c.uFall.value=Y;let K=N-Ze.cuts[0];c.uInk.value=N>=Ze.fall+.012?0:N>=Ze.ink+.08?3:N>=Ze.ink+.04?2:N>=Ze.ink?1:K>=.035&&K<.07?2:0;let $=0,Q=0,se=0,ne=1;Ze.cuts.forEach((J,fe)=>{let ue=N-J-.02;if(ue<0)return;let M=Math.exp(-ue*17)*(fe?.55:1),H=fe*2.4+1;$+=Math.cos(H)*M*.03*Math.cos(ue*60),Q+=Math.sin(H)*M*.03*Math.cos(ue*60),se+=(fe%2?-1:1)*M*.014*Math.cos(ue*48),ne+=M*.035}),ne+=.03*ns(N/Ze.fall),c.uShk.value.set($,Q,se,ne);let ce=Ad(N),ge=Math.pow(O,1.15),k=1-Ps(.1,.75,O),z=(N-Ze.hold)*13,B=Math.exp(-Y*9)*(Y>0?1:0),G=Ps(.72,1,O);U.position.set(.13*Math.sin(z*.5)*k,2.02+.075*Math.abs(Math.sin(z*.5))*k+.45*Ps(.2,.9,O),5.5-ce),U.up.set(0,1,0),U.lookAt(0,U.position.y+.35*(1-G),U.position.z-30),U.rotation.z+=.03*Math.sin(z*.5)*k+.1*Math.sin(O*5.6)*(1-G)*Ps(.15,.6,O),U.rotation.x+=Math.sin(N*83)*.012*B+.0035*ge*Math.sin(N*71)*(1-G),U.rotation.y+=Math.cos(N*67)*.012*B,U.fov=60+44*ge-10*B,U.updateProjectionMatrix(),q.uZ.value=U.position.z,q.uDawn.value=Ps(.35,.95,O),q.uLit.value=4+34*ns((N-Ze.fall)/.4)+150*Math.pow(ns((N-Ze.fall-.1)/1.1),1.6);let ee=o.material.uniforms;ee.uV.value=ge,ee.uHit.value=B,ee.uDk.value=v.home?0:Ps(Ze.fade-.34,Ze.fade-.06,N)}function Z(){if(!v)return;let N=c.uT.value;e.setRenderTarget(null),e.clear(),N>=Ze.fall-.02&&N<Ze.out+.1&&(e.setRenderTarget(a),e.clear(),e.render(s.scene,s.cam),e.setRenderTarget(null),o.material.uniforms.t.value=a.texture,o.render(e)),e.clearDepth(),N<Ze.fall+1&&e.render(v.front,v.flat),v.home&&N>=Ze.draw&&r.render(e,innerWidth,innerHeight,{g:ns((N-Ze.draw)/(Ze.form-Ze.draw)),b:ns((N-Ze.burst)/(Ze.arrive-.04-Ze.burst)),back:Ps(Ze.out-.2,Ze.out,N),t:N,seats:m})}function w(N,q,U){A(N,q,U);let O=0;T.length=0;let Y=K=>{if(!v)return;O=O||K,T.push(K);let $=(K-O)/1e3;P(Math.min($,S())),Z(),!($>=S()&&(v.told||(v.told=!0,v.done()),$>S()+.1))&&requestAnimationFrame(Y)};requestAnimationFrame(Y)}function R(){v&&(v.front.traverse(N=>{N.geometry?.dispose(),N.material?.dispose()}),v.tex.dispose(),v=null,i=!1,t.className="")}return{play:w,start:A,seek:P,draw:Z,clear:R,prepare:d,get busy(){return i},pace(){let N=T.slice(1).map((U,O)=>[U-T[O],(T[O]-T[0])/1e3]),q=N.map(U=>U[0]).sort((U,O)=>U-O);return q.length?`${q.length} frames, middle ${q[q.length>>1].toFixed(1)}ms, slowest ${N.sort((U,O)=>O[0]-U[0]).slice(0,5).map(([U,O])=>`${U.toFixed(0)}ms at ${O.toFixed(2)}s`).join(", ")}`:"none"}}}var ye={still:.34,close:1.26,blade:1.56,hit:1.84,wide:1.84,shut:2.5,rise:2.3,form:3.42,burst:3.5,arrive:4.4},Ln=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Pn=(n,e,t)=>{let i=Ln((t-n)/(e-n));return i*i*(3-2*i)},ci=(n,e,t)=>n+(e-n)*t,ky=`float hh(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  float nn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y); }
  float ff(vec2 p){ return .5*nn(p)+.25*nn(p*2.03+7.)+.125*nn(p*4.1+13.)+.0625*nn(p*8.3+29.); }`;function Cd({scene:n,cam:e,renderer:t,ron:i,kat:s,lil:r,stars:a}){let o=-1,l=null,c=!1,u=!1,h=0,f=new C,p=new C,g=new C,x=new C,m=new C,d=11,y=()=>(d=d*16807%2147483647)/2147483647,v={t:{value:null},uT:{value:0},uPx:{value:new be},uC:{value:new C},uF:{value:new C},uR:{value:new C},uU:{value:new C},uRon:{value:new C},uM:{value:new C},uDrain:{value:0},uWave:{value:-1},uSky:{value:0},uFig:{value:0},uGl:{value:new et},uOut:{value:0},uZb:{value:new et},uEm:{value:0},uAs:{value:1},uRg:{value:new be},uSl:{value:new et},uSp:{value:new be}},_=new Cn(new Je({uniforms:v,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`uniform sampler2D t; uniform float uT,uDrain,uWave,uSky,uFig,uOut,uAs; uniform vec2 uPx; uniform vec3 uC,uF,uR,uU,uRon,uM; uniform vec4 uGl,uZb,uSl; uniform vec2 uRg,uSp; uniform float uEm; varying vec2 v; ${ky}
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
      c*=1.-uOut; if(uEm>0.){ float gp,mr=.1465*(1.-uEm*.93),md=moonAt(rd,mr,gp),m=smoothstep(mr+.0035,mr-.0035,md)*gp+.5*uEm*exp(-max(md-mr,0.)*13.); c+=mix(vec3(.58,.013,.010),vec3(1.4,.62,.36),pow(uEm,1.6))*m*uOut*(1.-smoothstep(.72,.95,uEm)); } gl_FragColor=vec4(c,s.a); }`})),T=new _r(1,1);{let M=T.attributes.position;for(let H=0;H<M.count;H++){let I=M.getX(H),D=M.getY(H),L=M.getZ(H),X=.62+.5*Math.abs(Math.sin(I*3.1+D*5.3)*Math.cos(L*4.7-I*2.2));M.setXYZ(H,I*X*1.25,D*X*.72,L*X)}}T.computeVertexNormals();let A=120,S=new gr(T,gt({side:rt,vertexShader:"varying vec3 vN,vW; void main(){ vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:"varying vec3 vN,vW; void main(){ vec3 n=normalize(vN); float l=max(dot(n,normalize(uMoon+vec3(.2,.5,0.))),0.); gl_FragColor=vec4(vec3(.016,.020,.025)+vec3(.55,.62,.66)*pow(l,2.2)*.5*(.6+.8*n2(vW.xy*9.)),1.); }"}),A);S.frustumCulled=!1,S.visible=!1,n.add(S);let P=Array.from({length:A},(M,H)=>{let I=y()*6.283,D=1.3+Math.pow(y(),.7)*11;return{x:Math.cos(I)*D,z:Math.sin(I)*D,s:(.03+Math.pow(y(),3.2)*.3)*(D>3?1:.55),v:.35+y()*.9,d:y()*.75,r:[y()*6,y()*6,y()*6],w:(y()-.5)*1.8}}),Z=new ft,w=new dt,R=new ri,N=Ed(),q=r.geometry.attributes.aO.array,U=q.length/4,O=r.material.uniforms.uW.value,Y=new ft,K=Array.from({length:Cs},()=>[y()*6.283,y()*.2]),$=Ha(N,new C(1,.17,.06));function Q(){Y.copy(N.mind.matrixWorld).invert();let M=N.from.array,H=N.cam.matrixWorld.elements,I=Math.tan(N.cam.fov*Math.PI/360),D=N.cam.position.z;for(let L=0;L<Cs;L++){let X=L*7%U,j=q[X*4],b=q[X*4+1],E=((j-e.position.x+O*.5)%O+O)%O-O*.5+e.position.x;x.set(E+Math.cos(K[L][0])*K[L][1],gn(E,b)+q[X*4+2]-.05+Math.sin(K[L][0])*K[L][1]*.6,b);let V=Ln((e.position.z-b)*.45+2.2,2.2,7);x.project(e),m.set(x.x*I*N.cam.aspect*V,x.y*I*V,-V).applyMatrix4(N.cam.matrixWorld).applyMatrix4(Y),x.z>1&&m.set(0,-30,0),M[L*3]=m.x,M[L*3+1]=m.y,M[L*3+2]=m.z}N.from.needsUpdate=!0}let se=new C,ne=1.35;function ce(){if(o<0)return;v.uRon.value.copy(i.position),v.uM.value.copy(ve.uMoon.value);let M=e.aspect<1;if(o>=ye.still&&o<ye.close||o>=ye.blade&&o<ye.hit){let H=Math.min(1.5,(o-ye.still)/(ye.close-ye.still)),I=ci(M?7.8:6.9,M?6.3:5.1,H)+9*Math.exp(-(o-ye.still)*13);if(se.copy(i.position),se.y+=1.42*ne,e.position.copy(se).addScaledVector(ve.uMoon.value,-I),e.position.x+=ci(-1.25,-.75,H)*(M?.3:1),e.position.y=Math.max(e.position.y,gn(e.position.x,e.position.z)+.55),x.copy(se),x.x+=M?0:ci(-1.05,-.6,H),x.y+=ci(.42,.32,H)+(M?.5:0),e.up.set(0,1,0),e.lookAt(x),e.rotation.z+=ci(-.05,0,H),o>=ye.blade){let D=Math.exp(-(o-ye.blade)*9)*.03;e.rotation.x+=Math.sin(o*131)*D,e.rotation.y+=Math.cos(o*97)*D}e.fov=40,e.updateProjectionMatrix(),ve.uZoom.value=1}else if(o>=ye.close&&o<ye.blade){let H=(o-ye.close)/(ye.blade-ye.close);s.updateMatrixWorld(),x.set(0,ci(-.1,-.16,H),0).applyMatrix4(s.matrixWorld),m.set(.52,-.1,.62).applyMatrix4(s.matrixWorld).sub(x).normalize(),e.position.copy(x).addScaledVector(m,ci(.62,.52,H)),e.lookAt(x),e.rotation.z+=.55,e.fov=M?52:34,e.updateProjectionMatrix(),ve.uZoom.value=1}else if(o<ye.still){let H=Math.pow(Ln((o-.1)/(ye.still-.1)),2.6);x.copy(i.position),x.y+=1.5,m.copy(x).sub(e.position);let I=M?49:45;e.rotation.y+=(Math.atan2(-m.x,-m.z)-e.rotation.y)*H,e.rotation.x+=(Math.atan2(m.y,Math.hypot(m.x,m.z))-e.rotation.x)*H,e.fov=ci(I,13,H),e.updateProjectionMatrix(),ve.uZoom.value=Pn(0,.22,o)}else{let H=Pn(ye.wide,ye.form,o);e.position.y+=.16*H,ve.uZoom.value=1;let I=Pn(ye.shut-.15,ye.form-.25,o);I>0&&(m.copy(ve.uMoon.value),e.rotation.y+=(Math.atan2(-m.x,-m.z)-e.rotation.y)*I,e.rotation.x+=(Math.atan2(m.y,Math.hypot(m.x,m.z))-e.rotation.x)*I);let D=M?49:45;e.fov=D+16*Math.exp(-Math.max(o-ye.wide,0)*7)-17*Math.pow(Ln((o-ye.shut)/(ye.form-ye.shut)),2.2),e.updateProjectionMatrix();let L=.034*Math.exp(-Math.max(o-ye.wide,0)*4.5)+.006*Math.pow(Ln((o-ye.rise)/(ye.form-ye.rise)),3);e.rotation.x+=Math.sin(o*71)*L,e.rotation.y+=Math.cos(o*57)*L}}let ge=[];function k(M){o<0||(!u&&o<ye.arrive&&ge.push(performance.now()),u||(o=Math.min(ye.arrive,o+M)),z(),o>=ye.arrive&&!c&&(c=!0,l?.()))}function z(){ve.uCalm.value=o<ye.still?Pn(0,.22,o):o<ye.close?ci(.6,-1.1,Pn(ye.still,ye.still+.7,o)):o<ye.wide?1:o<ye.shut?-1.3*(1-Pn(ye.wide+.4,ye.shut,o)):Pn(ye.shut,ye.shut+.2,o);let M=ve.uBlast.value[0];if(o>=ye.wide&&o<ye.rise?(ve.uBlastOn.value=1,M.set(i.position.x,i.position.z,ve.uTime.value-(o-ye.wide)-.25,1.5)):(M.w=0,ve.uBlastOn.value=0),S.visible=o>=ye.still&&o<ye.close||o>=ye.blade&&o<ye.hit,a.visible=o<ye.still,S.visible){let H=o-ye.still;P.forEach((I,D)=>{let L=Math.max(0,H+.55-I.d),X=i.position.x+I.x,j=i.position.z+I.z;w.setFromEuler(R.set(I.r[0]+I.w*L,I.r[1]+I.w*.7*L,I.r[2])),Z.compose(x.set(X,gn(X,j)-.2+I.v*(1-Math.exp(-L*1.7))*3.3,j),w,m.setScalar(L>0?I.s:0)),S.setMatrixAt(D,Z)}),S.instanceMatrix.needsUpdate=!0}}function B(M,H){v.t.value=M.texture,v.uT.value=ve.uTime.value,v.uPx.value.set(1/M.height*M.height/M.width,1/M.height).multiplyScalar(M.height/1080*1),v.uAs.value=e.aspect;let I=Math.tan(e.fov*Math.PI/360);e.updateMatrixWorld(),e.matrixWorld.extractBasis(p,g,f),v.uC.value.copy(e.position),v.uF.value.copy(f).negate(),v.uR.value.copy(p).multiplyScalar(I*e.aspect),v.uU.value.copy(g).multiplyScalar(I),v.uDrain.value=o<ye.still?Pn(.05,ye.still,o)*.75:1,v.uFig.value=o>=ye.still&&o<ye.close||o>=ye.blade&&o<ye.hit?Pn(ye.still,ye.still+.35,o):0;let D=o-ye.wide,L=ye.shut-ye.wide,X=Ln((o-ye.rise)/(ye.form-ye.rise));v.uWave.value=D<0?-1:.6+64*Math.pow(Ln(D/L),1.55),v.uSky.value=D<0?0:Math.pow(Ln(D/L),1.25),v.uOut.value=Pn(.5,.92,X),v.uEm.value=Math.pow(X,1.9);{let b=o<ye.still?Math.pow(Ln((o-.08)/(ye.still-.08)),2)*.46:o<ye.still+.3?.34*Math.exp(-(o-ye.still)*15):D>=0&&o<ye.rise?.34*Math.exp(-D*9):.2*Math.pow(X,2.5);x.copy(i.position),x.y+=1.6,o>=ye.rise&&x.copy(ve.uMoon.value).multiplyScalar(200).add(e.position),x.project(e),v.uZb.value.set(x.x*.5+.5,x.y*.5+.5,b,0)}v.uRg.value.set(D<0?0:2.3*Math.pow(D,.8),D<0?0:.055*Math.exp(-D*3.6));let j=o-ye.blade;if(v.uSl.value.set(.04,j<0||D>.3?0:D<0?j>.16&&j<.2?1:.35:.8*Math.exp(-D*18),j<0?0:Ln(j/.05)*1.4,j<.05||D>=0?0:.006+.022*Math.pow((j-.05)/(ye.wide-ye.blade),.5)),v.uSp.value.set(D<0?0:(.05+.17*(1-Math.exp(-D*3)))*(1-Pn(.45,.85,X)),D<0?0:(.018+.035*(1-Math.exp(-D*3)))*(1-Pn(.45,.85,X))),o>=ye.close&&o<ye.blade){let b=(o-ye.close)/(ye.blade-ye.close);x.set(.012,ci(-.02,-.42,b*b*(3-2*b)),0).applyMatrix4(s.matrixWorld).project(e),v.uGl.value.set(x.x*.5+.5,x.y*.5+.5,Math.sin(Math.PI*Ln(b*1.05)),0)}else v.uGl.value.z=0;t.setRenderTarget(H),_.render(t)}function G(M,H){h=o>=ye.arrive?h+1:0,!(o<ye.rise)&&$.render(t,M,H,{g:Ln((o-ye.rise)/(ye.form-ye.rise)),b:Ln((o-ye.burst)/(ye.arrive-.04-ye.burst)),back:Pn(ye.form-.32,ye.form-.02,o),t:o,seats:Q})}function ee(M,H){if(!(o>=0)){for(let I of[.2,.8,1.4,1.7,2.1,3.2,3.9])J(I),M(0),H();ue(),u=!1,M(0),H()}}function J(M){u=!0,o<0&&(c=!0),o=M,z()}let fe=()=>{let M=o-ye.blade;return M<0||o>=ye.hit?0:M<.05?6:M<.11?5:M<.16?6:M<.2?0:2};function ue(){o=-1,ve.uCalm.value=0,ve.uBlast.value[0].w=0,ve.uBlastOn.value=0,S.visible=!1,a.visible=!0,v.uWave.value=-1}return{X:ye,camera:ce,tick:k,render:B,clear:ue,prepare:ee,top:G,impact:fe,stones:S,mind:N,birth:$,play(M){l=M,c=!1,u=!1,ge.length=0,o=0},pace(){let M=ge.slice(1).map((I,D)=>[I-ge[D],(ge[D]-ge[0])/1e3]),H=M.map(I=>I[0]).sort((I,D)=>I-D);return H.length?`${H.length} frames, middle ${H[H.length>>1].toFixed(1)}ms, slowest ${M.sort((I,D)=>D[0]-I[0]).slice(0,5).map(([I,D])=>`${I.toFixed(0)}ms at ${D.toFixed(2)}s`).join(", ")}`:"none"},seek:J,free(){u=!1},get t(){return o},get active(){return o>=0},get rest(){return!u&&c&&o>=ye.arrive&&h>1}}}var on=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),ze=(n,e,t)=>{let i=on((t-n)/(e-n));return i*i*(3-2*i)},je=(n,e,t)=>n+(e-n)*t,qe=(n,e,t)=>on((t-n)/(e-n)),en=(n,e=3)=>1-Math.pow(1-on(n),e),yt=(n,e)=>n<0?0:Math.exp(-n*e),Ui=(n,e=12)=>Math.floor(n*e+1e-4)/e,ui=n=>()=>(n=n*16807%2147483647)/2147483647,Tr=`float hh(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  float nn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y); }
  float ff(vec2 p){ return .5*nn(p)+.25*nn(p*2.03+7.)+.125*nn(p*4.1+13.)+.0625*nn(p*8.3+29.); }`,By="varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",hi=(n,e,t={})=>new Cn(new Je({uniforms:n,depthTest:!1,depthWrite:!1,vertexShader:By,fragmentShader:`varying vec2 v; ${Tr} ${e}`,...t}));function lo(n,e){let t=-1,i=null,s=!1,r=!1,a=0,o=[],l=()=>{n.world?.(t)};return{X:n.X,get t(){return t},get active(){return t>=0},get solo(){return t>=0&&!!n.solo?.(t)},get rest(){return!r&&s&&t>=n.X.arrive&&a>1},free(){r=!1},camera(){t>=0&&n.camera(t)},tick(c){t<0||(!r&&t<n.X.arrive&&o.push(performance.now()),r||(t=Math.min(n.X.arrive,t+c)),l(),t>=n.X.arrive&&!s&&(s=!0,i?.()))},render(c,u){n.paint(c,u,t)},top(c,u){a=t>=n.X.arrive?a+1:0,n.over(c,u,t)},impact:()=>n.impact?.(t)??0,play(c){i=c,s=!1,r=!1,o.length=0,t=0},seek(c){r=!0,t<0&&(s=!0),t=c,l()},clear(){t=-1,n.reset?.()},prepare(c,u){if(!(t>=0)){for(let h of n.tests)this.seek(h),c(0),u();this.clear(),r=!1,c(0),u()}},pace(){let c=o.slice(1).map((h,f)=>[h-o[f],(o[f]-o[0])/1e3]),u=c.map(h=>h[0]).sort((h,f)=>h-f);return u.length?`${u.length} frames, middle ${u[u.length>>1].toFixed(1)}ms, slowest ${c.sort((h,f)=>f[0]-h[0]).slice(0,5).map(([h,f])=>`${h.toFixed(0)}ms at ${f.toFixed(2)}s`).join(", ")}`:"none"}}}var Qc=2600;function Pd(){let n=new $t;n.setAttribute("position",new Te([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]);let e=new bt(new Float32Array(Qc*4),4),t=new bt(new Float32Array(Qc*4),4);e.setUsage(Oc),t.setUsage(Oc),n.setAttribute("a",e),n.setAttribute("b",t);let i={uAs:{value:1}},s=new We(n,new Je({uniforms:i,transparent:!0,depthTest:!1,depthWrite:!1,blending:Bt,blendEquation:ta,blendSrc:Et,blendDst:Et,vertexShader:"attribute vec4 a,b; uniform float uAs; varying vec2 vP; varying vec4 vA,vB; void main(){ vA=a; vB=b; float w=max(b.x,b.y)*13.+.02; vec2 d=a.zw-a.xy; float l=max(length(d),1e-5); d/=l; vP=mix(a.xy,a.zw,position.x*.5+.5)+d*position.x*w+vec2(-d.y,d.x)*position.y*w; gl_Position=vec4(vP.x/uAs,vP.y,0.,1.); }",fragmentShader:"varying vec2 vP; varying vec4 vA,vB; void main(){ vec2 d=vA.zw-vA.xy,q=vP-vA.xy; float k=clamp(dot(q,d)/max(dot(d,d),1e-9),0.,1.),r=length(q-d*k),w=mix(vB.x,vB.y,k); float x=r/max(w,1e-5); gl_FragColor=vec4(smoothstep(1.,.72,x)*vB.z,exp(-x*.62)*vB.z,exp(-x*.23)*vB.z*smoothstep(13.,8.,x),1.); }"}));s.frustumCulled=!1;let r=new hn;r.add(s);let a=new oi,o=new Rt(4,4,{type:sn,depthBuffer:!1}),l=0,c=new He,u=(x,m,d,y,v,_,T)=>{l>=Qc||(e.array.set([x,m,d,y],l*4),t.array.set([v,_,T,0],l*4),l++)};function h(x,m=1){for(let d=0;d<x.length-1;d++)u(x[d][0],x[d][1],x[d+1][0],x[d+1][1],x[d][2],x[d+1][2],m)}function f(x,m,{w:d=.006,p:y=1,rough:v=.17,seed:_=1,forks:T=5,deep:A=2,keep:S=1,steps:P=5,upto:Z=1}={}){let w=ui((_*7919+13)%2147483646+1);w(),w();let R=[x,m],N=Math.hypot(m[0]-x[0],m[1]-x[1]),q=v;for(let O=0;O<P;O++){let Y=[R[0]];for(let K=0;K<R.length-1;K++){let[$,Q]=R[K],[se,ne]=R[K+1],ce=Math.hypot(se-$,ne-Q)||1e-6,ge=.35+w()*.3,k=(w()*2-1)*q*N;Y.push([$+(se-$)*ge-(ne-Q)/ce*k,Q+(ne-Q)*ge+(se-$)/ce*k],R[K+1])}R=Y,q*=.52}let U=Math.max(2,Math.ceil(R.length*Z));if(h(R.slice(0,U).map(([O,Y],K)=>[O,Y,d*(1-(1-S)*K/(R.length-1))*(.75+.5*w())]),y),A>0)for(let O=0;O<T;O++){let Y=2+(w()*(R.length-5)|0);if(Y>=U)continue;let[K,$]=R[Y],Q=Math.atan2(m[1]-x[1],m[0]-x[0])+(w()<.5?-1:1)*(.35+w()*.75),se=N*(.1+.3*w()*w())*(A>1?1:.8);f([K,$],[K+Math.cos(Q)*se,$+Math.sin(Q)*se],{w:d*(.3+.28*w()),p:y*.8,rough:v*1.15,seed:_*31+O*17+A,forks:3,deep:A-1,keep:0,steps:P-1})}}function p(){l=0}function g(x,m,d){let y=x.getPixelRatio(),v=Math.round(m*y),_=Math.round(d*y);(o.width!==v||o.height!==_)&&o.setSize(v,_),i.uAs.value=m/d,n.instanceCount=l,e.needsUpdate=t.needsUpdate=!0;let T=x.autoClear,A=x.getClearAlpha();return x.getClearColor(c),x.setClearColor(0,0),x.setRenderTarget(o),x.clear(),x.autoClear=!1,l&&x.render(r,a),x.autoClear=T,x.setClearColor(c,A),o.texture}return{begin:p,bolt:f,path:h,seg:u,render:g,tex:o.texture,get n(){return l}}}var qa="vec3 bolt(vec3 b,vec3 c){ return vec3(1.,.985,1.)*b.r*3.2+mix(c,vec3(1.),.45)*b.g*1.5+c*b.b*.55; }";var Se={hush:.86,strike:1.74,wide:1.94,climb:2.42,ride:3.34,core:4.2,arrive:5.2},Hy=new C(.32,.62,1);function Ld({cam:n,renderer:e,kat:t,ron:i,stars:s,birth:r,bolts:a}){let o=new C,l=new C,c=new C,u=new C,h=new C,f=new C,p=new C,g=new dt,x=new ft,m={t:{value:null},tb:{value:a.tex},uT:{value:0},uAs:{value:1},uPx:{value:new be},uF:{value:p},uR:{value:h},uU:{value:f},uDark:{value:0},uFl:{value:0},uFp:{value:new C},uRain:{value:new be},uZ:{value:new C(.5,.5,0)},uRing:{value:new be},uSh:{value:new C},uSun:{value:0},uInk:{value:0},uAlt:{value:new et(1,0,1,0)}},d=hi(m,`uniform sampler2D t,tb; uniform float uT,uAs,uDark,uFl,uSun,uInk; uniform vec2 uPx,uRain,uRing; uniform vec3 uF,uR,uU,uFp,uZ,uSh; uniform vec4 uAlt; ${qa}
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
      c+=bolt(bl,vec3(.24,.50,1.)); gl_FragColor=vec4(c*uAlt.z,s.a); }`),y={tb:m.tb,uT:m.uT,uAs:m.uAs,uK:{value:0},uIn:{value:0},uHit:{value:0},uSk:{value:new be},uZz:{value:0}},v=hi(y,`uniform sampler2D tb; uniform float uT,uAs,uK,uIn,uHit,uZz; uniform vec2 uSk; ${qa}
    void main(){ vec2 p=(v*2.-1.)*vec2(uAs,1.)+uSk; float r=length(p)+1e-4; vec2 n=p/r; float z=.42/r+uZz; vec2 tw=mat2(cos(z*.35),sin(z*.35),-sin(z*.35),cos(z*.35))*n;
      float f1=ff(tw*1.7+vec2(z*.9,z*.55)),f2=ff(tw*4.2+vec2(z*2.1,-z*1.3)+f1*2.),m=smoothstep(.25,.75,f1*.65+f2*.45),fl=.55+.45*sin(uT*61.)*sin(uT*37.+1.);
      vec3 c=mix(vec3(.004,.007,.018),vec3(.016,.036,.092),m*m)*(.5+.8*smoothstep(1.6,.2,r)); c+=vec3(.07,.17,.50)*pow(m,4.)*(.25+1.2*fl)*exp(-r*1.3)*1.3; c+=vec3(.30,.55,1.)*exp(-r*mix(16.,3.4,uK))*(.25+1.3*uK*uK)*(.8+.3*fl); c*=smoothstep(0.,.05,r)*.5+.5;
      vec2 o=-(v-.5)*.075; float j=hh(v*811.+uT); vec3 b=vec3(0.); for(int i=0;i<6;i++)b+=texture2D(tb,v+o*(float(i)+j)/6.*r*.7).rgb; b=vec3(texture2D(tb,v).rg,b.b/6.); c+=bolt(b,vec3(.24,.50,1.)); c+=mix(vec3(.05,.17,.85),vec3(.85,.94,1.),exp(-r*2.6))*uHit*(.22+1.25*exp(-r*1.7)); gl_FragColor=vec4(c*uIn,1.); }`,{blending:Wn,transparent:!0,blendSrc:Et,blendDst:Et}),_=hi({tb:m.tb,uA:{value:0},uW:{value:0},uAs:m.uAs},`uniform sampler2D tb; uniform float uA,uW,uAs; ${qa} void main(){ vec2 p=(v*2.-1.)*vec2(uAs,1.); vec3 c=bolt(texture2D(tb,v).rgb,vec3(.24,.52,1.))*uA; c=1.-exp(-c*1.3); c+=mix(vec3(.05,.20,.85),vec3(.85,.94,1.),exp(-dot(p,p)*2.6))*uW*(.16+1.1*exp(-dot(p,p)*1.8)); gl_FragColor=vec4(c,0.); }`,{transparent:!0,blending:Bt,blendSrc:Et,blendDst:Et}),T=(M,H={})=>(o.copy(M).project(n),H.x=o.x*n.aspect,H.y=o.y,H.ok=o.z<1,H),A=M=>.72+.28*Math.sin(Ui(M,24)*157)*Math.sin(Ui(M,24)*71+2),S=(()=>{let M=t.matrixWorld.clone();t.updateMatrixWorld(!0);let H=t.matrixWorld.clone().invert(),I=new An;return t.traverse(D=>{if(!D.isMesh)return;D.geometry.computeBoundingBox();let L=D.geometry.boundingBox;Number.isFinite(L.max.y)&&L.max.x-L.min.x<.2&&L.max.y-L.min.y<1.2&&I.union(L.clone().applyMatrix4(D.matrixWorld.clone().premultiply(H)))}),[0,I.max.y-.012,0]})(),P=()=>{t.updateMatrixWorld(),c.set(...S).applyMatrix4(t.matrixWorld),u.set(0,-.5,0).applyMatrix4(t.matrixWorld)},Z=new C,w=new dt,R=()=>({p:new C,q:new dt,f:40}),N=R(),q=R(),U=new dt,O=(M,H,I,D,L=0)=>{x.lookAt(M.p,l.set(H,I,D),f.set(0,1,0)),M.q.setFromRotationMatrix(x),L&&M.q.multiply(g.setFromAxisAngle(p.set(0,0,1),L))};function Y(M,H){let I=qe(Se.hush-.3,Se.strike,M);N.p.copy(c).add(o.set(je(-.36,-.25,I),je(-.5,-.44,I),je(.6,.47,I))),O(N,c.x+.02,c.y+je(-.02,.06,I),c.z,je(-.21,-.13,I)),N.f=H?58:44}function K(M,H){let I=qe(Se.wide,Se.ride,M);q.p.set(c.x-.62-.3*I,1.02,c.z+3.05+.5*I),O(q,c.x-.3,2.2,c.z),q.f=H?70:54}let $=M=>M*M*M*(M*(M*6-15)+10);function Q(M){P();let H=n.aspect<1;Z.copy(n.position),w.copy(n.quaternion);let I=n.fov;if(n.up.set(0,1,0),M<Se.wide){Y(M,H);let D=$(Math.pow(qe(.03,Se.hush,M),1.12)),L=yt(M-Se.strike,9);n.position.lerpVectors(Z,N.p,D),n.position.y-=.16*Math.sin(Math.PI*D)*(1-D),n.quaternion.copy(w).slerp(N.q,ze(.04,.96,D)),n.fov=je(I,N.f,D)+9*L,ve.uZoom.value=ze(0,.28,M)}else{Y(Se.strike,H),K(M,H);let D=en(qe(Se.wide,Se.wide+.46,M),3.4),L=qe(Se.climb,Se.ride+.06,M),X=$(on(L*1.16)),j=Math.pow(L,2.5);if(n.position.lerpVectors(N.p,q.p,D),n.quaternion.copy(N.q).slerp(q.q,en(qe(Se.wide,Se.wide+.34,M),2.4)),n.fov=je(N.f+9,q.f,D)+13*yt(M-Se.wide,6),L>0){x.lookAt(o.set(0,0,0),l.set(0,1,-1e-4),f.set(0,0,1)),U.setFromRotationMatrix(x).multiply(g.setFromAxisAngle(p.set(0,0,1),.9*L*L));let b=ze(0,.62,L);n.position.set(je(q.p.x,c.x-.34,b),q.p.y+(c.y+.4-q.p.y)*ze(.05,.6,L)+36*j,je(q.p.z,c.z+.42,b)),n.quaternion.copy(q.q).slerp(U,X),n.fov=q.f+26*L*L}ve.uZoom.value=1}n.updateProjectionMatrix()}function se(M){s.visible=M<.3,ve.uCalm.value=M<Se.hush-.1?je(0,-1.15,ze(.04,.4,M)):M<Se.wide?1:-1.3;let H=ve.uBlast.value[0];M>=Se.wide?(ve.uBlastOn.value=1,H.set(c.x,c.z,ve.uTime.value-(M-Se.wide)*.55,2.1)):(H.w=0,ve.uBlastOn.value=0)}function ne(M,H,I){a.begin();let D=T(c),L=D.x,X=D.y,j=Math.floor(M*15),b=ui(j*97+5),E=0;if(M<Se.hush)E=(yt(M-.3,13)+.8*yt(M-.46,15))*.9,m.uFp.value.set(-.5,.62,-1),(M>.3&&M<.4||M>.46&&M<.54)&&a.bolt([-n.aspect*.62,1.3],[-n.aspect*.28,-.02],{w:.0032,p:.8,seed:5+(M>.43?3:0),forks:6});else if(M<Se.strike){let V=qe(Se.hush,Se.strike,M);E=.06+.34*V*V*A(M),m.uFp.value.set(.1,1.5,-.7);let ie=T(u,{}),re=1+Math.floor(V*5);for(let Ee=0;Ee<re;Ee++){let Me=b()*.9,Pe=Math.min(1.04,Me+.1+.22*b()),Ue=Le=>[je(ie.x,L,Le)+(b()-.5)*.045,je(ie.y,X,Le)+(b()-.5)*.03];a.bolt(Ue(Me),Ue(Pe),{w:.0011+.001*V,p:.4+.6*V,rough:.2,seed:j*13+Ee,forks:4,deep:1,steps:5})}let oe=qe(Se.strike-.3,Se.strike-.02,M);oe>0&&(a.bolt([L+.55,1.5],[L+.03,X+.06],{w:.0024,p:.3+.25*A(M),rough:.16,seed:77,forks:9,upto:en(oe,1.4),keep:.4}),a.bolt([L,X],[L+.06+.05*b(),X+.1+.2*oe],{w:.003,p:.8,seed:j,forks:2,deep:1,steps:4,keep:0}))}else if(M<Se.wide){let V=M-Se.strike;E=2*yt(V,4);let ie=Math.floor(V*24/2);a.bolt([L+.45,1.7],[L,X],{w:.026-.006*ie,p:1.25,rough:.15,seed:77+ie*5,forks:10,keep:.9}),a.bolt([L-.3,1.7],[L,X],{w:.009,p:1,rough:.2,seed:31+ie,forks:6});for(let re=0;re<7;re++){let oe=-1.57+(re-3)*.55+b()*.3;a.bolt([L,X],[L+Math.cos(oe)*(.5+.7*b()),X+Math.sin(oe)*(.35+.5*b())],{w:.006,p:1,rough:.26,seed:j*7+re,forks:3,deep:1,keep:0})}}else if(M<Se.ride+.14){let V=M-Se.wide,ie=V<.24||V>.29&&V<.42||V>.46;E=(ie?1.25:.3)*(.6+.4*yt(V,4)),m.uFp.value.set(c.x-n.position.x,4.2+30*qe(Se.climb,Se.ride,M),c.z-n.position.z),ie&&k(M,je(1.5,1,qe(0,.4,V))),V<.16&&D.ok&&(a.bolt([L-.7,1.5],[L-.22,.35],{w:.006,p:.9,seed:205,forks:7}),a.bolt([L+1.2,1.5],[L+.9,.1],{w:.005,p:.8,seed:210,forks:7})),M>Se.ride-.1&&z(M)}else M<Se.core+.02?z(M):G(M);m.uFl.value=E,a.render(e,H,I)}let ce=new C,ge=(M,H)=>{let I=Math.sin(M*127.1+H*311.7)*43758.5453;return I-Math.floor(I)-.5};function k(M,H){let I=Math.tan(n.fov*Math.PI/360),D=Math.floor(M*14),L=1-ze(Se.ride-.06,Se.ride+.12,M);n.updateMatrixWorld();for(let X=0;X<4;X++){let j=[],b=!X,E=b?.17:.32+.16*X,V=b?58:40,ie=null;for(let re=0;re<V;re++){let oe=re/(V-1),Ee=74*Math.pow(oe,1.75),Me=Math.min(1,Ee*(b?.9:.7))*(1+Ee*.035),Pe=X*2.1+Ee*.55+D*.7*X;ce.set(c.x+(ge(re+X*71,3)*.75+ge(re+X*31,D)*.3)*E*2.6*Me+(b?0:Math.cos(Pe)*E*Me),c.y+Ee,c.z+(ge(re+X*53,9)*.75+ge(re+X*17,D+5)*.3)*E*2.6*Me+(b?0:Math.sin(Pe)*E*Me)).applyMatrix4(n.matrixWorldInverse);let Ue=ce.toArray(),Le=te=>{let me=-te[2];j.push([te[0]/me/I,te[1]/me/I,Math.min(.034,(b?.036*H:.0095)/me/I*.62+(b?.0022:8e-4))])};if(-Ue[2]>.16){if(ie&&-ie[2]<=.16){let te=(.16+ie[2])/(ie[2]-Ue[2]);Le(ie.map((me,Ce)=>me+(Ue[Ce]-me)*te))}Le(Ue)}else if(ie&&-ie[2]>.16){let te=(-.16-ie[2])/(Ue[2]-ie[2]);Le(ie.map((me,Ce)=>me+(Ue[Ce]-me)*te)),j.length>1&&B(j.splice(0),(b?1.15:.75)*L,X*13+3,D)}ie=Ue}j.length>1&&B(j,(b?1.15:.75)*L,X*13+3,D)}}function z(M){let H=y.uZz.value,I=Math.floor(M*15);for(let D=0;D<9;D++){let L=ui(D*71+9),X=D<3,j=D/9*6.283+L()*.5,b=[],E=!1;for(let V=0;V<40;V++){let ie=.24+Math.pow(V/39,1.8)*9,re=Math.floor(H*2.2+ie*2.2),oe=Math.sin(re*127.1+D*311.7)*43758.5453,Ee=oe-Math.floor(oe),Me=Math.sin(re*73.3+D*91.1+I*1.7)*23758.5,Pe=Me-Math.floor(Me),Ue=j+(Ee-.5)*1.1+(Pe-.5)*.22+ie*.1,Le=(.36+.26*Ee)*(1-.55*qe(Se.core-.35,Se.core,M));if(!X&&(re+D*5)%9>5){b.length>1&&B(b.slice(),.8,D,I),b.length=0;continue}b.push([Math.cos(Ue)*Le/ie,Math.sin(Ue)*Le/ie,(X?.0062:.0026)/Math.max(ie,.62)*(ie>4?.5:1)])}b.length>1&&B(b,X?1.1:.8,D,I)}}function B(M,H,I,D){for(let L=0;L<M.length-1;L++){let[X,j,b]=M[L],[E,V,ie]=M[L+1];Math.hypot(X,j)>4||(Math.hypot(E-X,V-j)>.1?a.bolt([X,j],[E,V],{w:b,p:H,rough:.16,seed:I*91+L*7+D*3,forks:L%3?1:2,deep:1,steps:4,keep:ie/b}):a.seg(X,j,E,V,b,ie,H))}}function G(M){let H=M-Se.core,I=Math.floor(M*18),D=ui(I*131+7),L=n.aspect,X=1-qe(.1,.72,H);if(H<.16)for(let b=0;b<7;b++){let E=b/7*6.283+D()*.6;a.bolt([Math.cos(E)*L*1.2,Math.sin(E)*1.3],[Math.cos(E)*.1,Math.sin(E)*.1],{w:.0085*(1-H*4),p:1.1,rough:.13,seed:I*5+b,forks:4,keep:.8})}let j=Math.round(9*X*X);for(let b=0;b<j;b++){let E=D()*6.283,V=E+(D()-.5)*2.2,ie=.12+.32*D(),re=.16+.34*D();a.bolt([Math.cos(E)*ie*1.12,Math.sin(E)*ie],[Math.cos(V)*re*1.12,Math.sin(V)*re],{w:.0036*(.4+X),p:.35+.65*X,rough:.24,seed:I*11+b,forks:2,deep:1,steps:4})}}function ee(M,H,I){let D=Math.tan(n.fov*Math.PI/360);n.updateMatrixWorld(),n.matrixWorld.extractBasis(h,f,p),p.negate(),h.multiplyScalar(D*n.aspect),f.multiplyScalar(D),m.t.value=M.texture,m.uT.value=I<Se.hush||I>=Se.wide?ve.uTime.value:40+I*.6,m.uAs.value=n.aspect,m.uPx.value.set(1/M.width,1/M.height).multiplyScalar(M.height/1080),m.uSun.value=ve.uSun.value,P();let L=I-Se.strike,X=I-Se.wide;y.uZz.value=15.4*Math.pow(qe(Se.ride-.16,Se.core,I),1.25),ne(I,innerWidth,innerHeight);let j=Se.ride+.14,b=I>Se.ride-.16&&I<j;if(I<j){let E=T(c),V=qe(Se.climb,Se.ride,I),ie=ze(.05,.5,V);m.uDark.value=ze(.03,.46,I),m.uRain.value.set(I<Se.wide?ze(.18,.5,I)*(1-ze(Se.hush-.16,Se.hush,I)):1.1*(1-ze(.12,.5,V)),I<Se.strike+.08?ze(Se.hush-.1,Se.hush+.06,I):0),m.uAlt.value.set(n.position.y,ze(.25,.55,V)*(1-.5*V),1-ze(Se.ride-.12,j,I),0);let re=E.ok?E.x/n.aspect*.5+.5:.5,oe=E.ok?E.y*.5+.5:.5;m.uZ.value.set(je(on(re,-.5,1.5),.5,ie),je(on(oe,-.5,1.5),.5,ie),I<Se.hush?.16*Math.sin(Math.PI*Math.pow(qe(.1,Se.hush,I),1.4)):L>=0&&X<0?.16*yt(L,14):X>=0?.24*yt(X,9)+.3*Math.pow(V,1.6):0),m.uRing.value.set(X<0?0:2.4*Math.pow(X,.7),X<.04?0:.045*yt(X,4.5));let Ee=L<0?.0012*qe(Se.strike-.4,Se.strike,I):X<0?.02*yt(L,8):.026*yt(X,5)+.006*V,Me=Ui(I,24);m.uInk.value=fe(I),m.uSh.value.set(Math.sin(Me*311)*Ee,Math.cos(Me*257)*Ee,Math.sin(Me*190)*Ee*.8),e.setRenderTarget(H),d.render(e)}if(I>=Se.ride-.16){let E=qe(Se.ride,Se.core,I);y.uK.value=Math.pow(E,2.2),y.uIn.value=ze(Se.ride-.16,j,I)*(1-qe(Se.core,Se.core+.3,I)),y.uHit.value=.9*Math.pow(qe(Se.core-.06,Se.core,I),2)*(I<Se.core?1:yt(I-Se.core,26)),y.uSk.value.set(Math.sin(I*9)*.1*(1-E)*qe(j,j+.3,I)+Math.sin(I*83)*.008,Math.cos(I*7)*.07*(1-E)*qe(j,j+.3,I)+Math.cos(I*71)*.008),v.material.blending=b?Bt:Wn;let V=e.autoClear;e.setRenderTarget(H),e.autoClear=!b,v.render(e),e.autoClear=V}}function J(M,H,I){let D=I-Se.core;if(D<0)return;let L=on(D/(Se.arrive-.06-Se.core));if(r.arrive(e,M,H,{way:1,b:Math.min(1,.03+en(L,2.2)*.97),back:ze(0,.3,D),t:I,glow:ze(.05,.8,L),spin:-1.5*Math.pow(1-L,3),near:7.6*Math.pow(1-L,2.7),split:.03*yt(D,7),tint:Hy}),L<1){let X=_.material.uniforms;X.uA.value=.85*(1-ze(.6,.98,L)),X.uW.value=.8*yt(D,24),e.autoClear=!1,_.render(e),e.autoClear=!0}}let fe=M=>{let H=M-Se.strike;return H<0||H>=.165?0:H<.05?1:H<.1?2:H<.132?1:3};return{X:Se,solo:M=>M>=Se.ride+.14,camera:Q,world:se,paint:ee,over:J,reset:()=>{ve.uCalm.value=0,ve.uBlast.value[0].w=0,ve.uBlastOn.value=0,s.visible=!0},tests:[.4,1.2,1.8,2.2,3,3.3,3.7,4.5]}}var Vy=n=>n-Math.floor(n),is=(n,e,t)=>Vy(Math.sin(n*127.1+e*311.7+t*74.7)*43758.5453),Ls=(n,e,t)=>n+(e-n)*t,co=(n,e,t)=>{let i=Math.floor(n),s=Math.floor(e),r=Math.floor(t),a=n-i,o=e-s,l=t-r;return a=a*a*(3-2*a),o=o*o*(3-2*o),l=l*l*(3-2*l),Ls(Ls(Ls(is(i,s,r),is(i+1,s,r),a),Ls(is(i,s+1,r),is(i+1,s+1,r),a),o),Ls(Ls(is(i,s,r+1),is(i+1,s,r+1),a),Ls(is(i,s+1,r+1),is(i+1,s+1,r+1),a),o),l)};function Id(n){let e=new C(.09,-.06,1).normalize(),t=new C(0,1,0).cross(e).normalize(),i=e.clone().cross(t),s=ui(90210),r=[];for(let[q,U]of[[.13,4],[.31,7],[.54,9],[.84,11],[1.2,11],[1.64,10],[2.15,7],[2.75,3]]){let O=s()*6.28;for(let Y=0;Y<U;Y++){let K=O+(Y+(s()-.5)*.62)/U*6.2832,$=q*(1+(s()-.5)*.3);r.push(new C().addScaledVector(e,Math.cos($)).addScaledVector(t,Math.sin($)*Math.cos(K)).addScaledVector(i,Math.sin($)*Math.sin(K)))}}let a=r.map(()=>[s(),s(),s()]),o=r.map(()=>.52+.22*s()),l=[],c=[],u=[],h=[],f=[],p=new Map,g=q=>{let U=`${q.x.toFixed(4)},${q.y.toFixed(4)},${q.z.toFixed(4)}`,O=p.get(U);return O||(O=r.map((Y,K)=>Math.acos(Math.min(1,Math.max(-1,q.dot(Y))))+.066*(co(q.x*5+K*3.1,q.y*5,q.z*5)-.5)+.022*(co(q.x*15+K*7.7,q.y*15,q.z*15)-.5)),p.set(U,O)),O},x=(q,U,O,Y,K,$)=>{l.push(q.x,q.y,q.z),c.push(O.x,O.y,O.z),u.push(...Y),h.push(K.x,K.y,K.z),f.push($)},m=(q,U)=>{let O=r[U],Y=o[U]+.15*(co(q.x*4+U,q.y*4,q.z*4)-.5)+.11*(co(q.x*10+U*3,q.y*10,q.z*10)-.5);return new C().copy(q).lerp(O,.2).normalize().multiplyScalar(Y)},d=r.map((q,U)=>q.clone().multiplyScalar((1+o[U])/2)),y=new _r(1,16).attributes.position,v=[new C,new C,new C],_=new C,T=new C,A=(q,U,O,Y)=>{let K=new C().copy(q).lerp(m(q,O),U),$=Math.sin(Math.PI*Math.min(1,U*1.15))*.075;return K.addScaledVector(Y,(co(q.x*11+U*4.7,q.y*11+O,q.z*11-U*3.1)-.62)*$)};for(let q=0;q<y.count;q+=3){for(let K=0;K<3;K++)v[K].fromBufferAttribute(y,q+K).normalize();let U=v.map(g),O=U.map(K=>{let $=0;for(let Q=1;Q<K.length;Q++)K[Q]<K[$]&&($=Q);return $}),Y=[...new Set(O)];for(let K of Y){let $=v.map((Q,se)=>({v:Q.clone(),f:Y.map(ne=>U[se][K]-U[se][ne])}));if(Y.forEach((Q,se)=>{if(Q===K)return;let ne=[];for(let ce=0;ce<$.length;ce++){let ge=$[ce],k=$[(ce+1)%$.length],z=ge.f[se],B=k.f[se];if(z<=0&&ne.push(ge),z<0&&B>0||z>0&&B<0){let G=z/(z-B);ne.push({v:ge.v.clone().lerp(k.v,G),f:ge.f.map((ee,J)=>J===se?0:ee+(k.f[J]-ee)*G)})}}$=ne}),!($.length<3)){for(let Q=1;Q<$.length-1;Q++)for(let se of[$[0],$[Q],$[Q+1]])x(se.v,K,d[K],a[K],se.v,0);for(let Q=1;Q<$.length-1;Q++)for(let se of[$[0],$[Q+1],$[Q]])x(m(se.v,K),K,d[K],a[K],T.copy(se.v).negate(),1);$.forEach((Q,se)=>{let ne=$[(se+1)%$.length];if(!Y.some((k,z)=>k!==K&&Math.abs(Q.f[z])<1e-7&&Math.abs(ne.f[z])<1e-7)||Q.v.distanceToSquared(ne.v)<1e-10)return;T.crossVectors(_.copy(ne.v).sub(Q.v),Q.v).normalize(),T.dot(_.copy(Q.v).sub(r[K]))<0&&T.negate();let ce=T.clone(),ge=5;for(let k=0;k<ge;k++){let z=k/ge,B=(k+1)/ge,G=A(Q.v,z,K,ce),ee=A(ne.v,z,K,ce),J=k===ge-1?m(Q.v,K):A(Q.v,B,K,ce),fe=k===ge-1?m(ne.v,K):A(ne.v,B,K,ce);for(let[ue,M]of[[G,z],[ee,z],[fe,B],[G,z],[fe,B],[J,B]])x(ue,K,d[K],a[K],ce,Math.max(M,.001))}})}}}for(let q=0;q<520;q++){let U=s()*r.length|0,O=r[U],Y=r[(U+1+(s()*5|0))%r.length],K=O.clone().lerp(Y,.42+.16*s()).normalize().multiplyScalar(.7+.3*s()),$=.007+.036*s()**3,Q=[s(),s(),s()],se=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].map(ne=>new C(...ne).multiplyScalar($*(.6+.9*s())).add(K));for(let ne of[[0,2,4],[2,1,4],[1,3,4],[3,0,4],[2,0,5],[1,2,5],[3,1,5],[0,3,5]])for(let ce of ne)x(se[ce],-1,K,[Q[0],Q[1],1.2+Q[2]],_.copy(se[ce]).sub(K).normalize(),.45)}let S=new tt;for(let[q,U,O]of[["position",l,3],["c",c,3],["k",u,3],["n",h,3],["d",f,1]])S.setAttribute(q,new qt(new Float32Array(U),O));p.clear();let P={uI:{value:e},uF:{value:0},uGap:{value:0},uB:{value:0},uCore:{value:0},uH:{value:0},uA:{value:1},uIce:{value:new C(.5,.84,1)},uT:{value:0}},Z=new We(S,new Je({uniforms:P,side:rt,vertexShader:`attribute vec3 c,k,n; attribute float d; uniform vec3 uI; uniform float uF,uGap,uB; varying vec3 vO,vN,vW,vV; varying float vD,vS,vR;
    mat3 rot(vec3 a,float t){ a=normalize(a); float s=sin(t),q=cos(t),o=1.-q; return mat3(o*a.x*a.x+q,o*a.x*a.y-a.z*s,o*a.z*a.x+a.y*s,o*a.x*a.y+a.z*s,o*a.y*a.y+q,o*a.y*a.z-a.x*s,o*a.z*a.x-a.y*s,o*a.y*a.z+a.x*s,o*a.z*a.z+q); }
    void main(){ vec3 cd=normalize(c); float R=acos(clamp(dot(cd,uI),-1.,1.)),on=smoothstep(uF,uF-.16,R),sm_=step(1.1,k.z); float gap=uGap*on; vec3 p=position-c; p*=1.-gap*(.5+k.x*.7); 
      // a jolt, a long moment with no weight in it, and then away
      float ft=smoothstep(.15,.92,cd.z),t=max(uB-R*.085,0.),hit=1.-exp(-t*9.),go=max(t-.34-.16*k.y,0.); float f=.13*hit*(.6+.8*k.x)+(.15+.16*ft)*t*(.6+.8*k.z)+go*go*(1.5+2.2*k.x+1.4*ft)*(1.+sm_); vec3 off=normalize(vec3(cd.xy-uI.xy*.6+(k.xy-.5)*.10,.0001)); vec3 way=normalize(cd*vec3(1.,1.,1.-.62*ft)+off*ft*1.15+(k-.5)*vec3(.40,.40,.35)*(1.+sm_)); mat3 T=rot(k-vec3(.5,.48,.5+sm_),(gap*.5*(k.y-.5)+(.22*hit+t*.75+go*go*1.6)*(.25+1.3*k.y)*(1.+2.*sm_))*(k.x>.5?1.:-1.)); p=T*p+c+cd*gap*.22*(k.z-.25*sm_)+way*f; vN=T*n; vO=position; vD=d; vS=sm_; vR=R; vW=p; vec4 q=modelViewMatrix*vec4(p,1.); vV=q.xyz; gl_Position=projectionMatrix*q; if(sm_>.5&&t<=0.)gl_Position=vec4(2.,2.,2.,1.); }`,fragmentShader:`uniform float uCore,uH,uA,uB,uT; uniform vec3 uIce; varying vec3 vO,vN,vW,vV; varying float vD,vS,vR; ${Tr} ${n}
    void main(){ vec3 F=normalize(cross(dFdx(vW),dFdy(vW))); vec3 cam=normalize(cameraPosition-vW); if(dot(F,cam)<0.)F=-F; float r=length(vW); vec3 in_=-vW/max(r,.001); float brk=smoothstep(0.,.25,uB); vec3 col;
      float lamp=uCore/(.10+r*r*1.15); vec3 key=normalize(vec3(-.35,.55,.75));
      if(vD<.0005){ vec3 n=normalize(vN); vec3 b=bone(vO.xy)*(1.-.42*uH); float cr=ff(vO.xy*9.+vO.z*4.); vec3 bn=normalize(n+vec3(dFdx(cr),dFdy(cr),0.)*5.*brk*.5); float l=max(dot(bn,key),0.); col=b*mix(1.,.20+1.25*floor(l*5.+.5)/5.,brk); col+=uIce*lamp*max(dot(n,in_)+.18,0.)*.20*brk; }
      else { float st=nn(vec2(vO.x*70.+vO.z*51.,vO.y*70.-vO.z*43.))*.6+nn(vec2(length(vO)*60.+nn(vO.xy*7.)*2.,vR*3.))*.4; vec3 base=vec3(.056,.056,.062)*(.80+.40*st); float l=max(dot(F,in_)*.75+.25,0.); l=mix(l,floor(l*5.+.4)/5.,.6); float k=max(dot(F,key),0.); col=base*(.22+.75*floor(k*4.+.5)/4.*brk)+base*mix(uIce,vec3(.85,.95,1.),.35)*lamp*l*3.1; col+=uIce*uCore*pow(vD,5.)*.30/(.35+r*r)*(1.-vS); col+=vec3(.74,.76,.76)*smoothstep(.055,.0,vD)*(1.-vS)*(.05+.17*brk); col*=mix(1.,.0+brk,step(uCore,.02)*smoothstep(.03,.2,vD)*(1.-vS)); }
      gl_FragColor=vec4(col*uA,uA); }`}));Z.frustumCulled=!1;let w=new We(new zt(6,6),new Je({uniforms:P,transparent:!0,depthWrite:!1,blending:Bt,blendSrc:Et,blendDst:Et,vertexShader:"varying vec2 v; void main(){ v=position.xy; vec4 q=modelViewMatrix*vec4(0.,0.,0.,1.); q.xy+=position.xy; gl_Position=projectionMatrix*q; }",fragmentShader:`uniform float uCore,uT; uniform vec3 uIce; varying vec2 v; ${Tr} void main(){ float r=length(v),a=atan(v.y,v.x),ray=pow(nn(vec2(cos(a),sin(a))*2.6+uT*.12+7.),3.)*1.5+pow(nn(vec2(cos(a),sin(a))*7.5-uT*.2+3.),4.)*1.2; vec3 c=vec3(1.)*exp(-r*r*60.)*2.4+uIce*(exp(-r*5.5)*1.3+ray*exp(-r*2.6)*.5); gl_FragColor=vec4(c*uCore*smoothstep(3.,2.,r),0.); }`}));w.renderOrder=5;let R=new vt,N=new hn;return R.add(Z,w),N.add(R),{scene:N,group:R,U:P,rock:Z,heart:w}}var Ne={lift:.62,turn:1.12,aim:1.72,loose:2.06,chase:2.16,hit:3.14,burst:3.98,arrive:6},ss=[3.22,3.42,3.6,3.75,3.87],Gy=new C(.45,.8,1),Dd="vec3 bone(vec2 m){ float cr=ff(m*2.1+4.)*.55+ff(m*5.3+9.)*.3+ff(m*13.)*.15,lm=length(m),mare=smoothstep(.40,.62,ff(m*1.35+vec2(7.3,2.1))); return mix(vec3(.90,.84,.71),vec3(.30,.30,.31),mare*.85)*(.45+.95*cr)*(1.-.30*pow(min(lm,1.),6.))*(.40+.10*smoothstep(1.,.2,lm)); }";function Ud({cam:n,renderer:e,kat:t,stars:i,birth:s}){let r=new C,a=new C,o=new C,l=new C,c=new C,u=new C,h=new dt,f=new dt,p=new ft,g=new C(0,-1,0),x={p:new C,q:new dt,on:!1},m={t:{value:null},tb:{value:null},uT:{value:0},uAs:{value:1},uPx:{value:new be},uF:{value:u},uR:{value:l},uU:{value:c},uM:ve.uMoon,uDr:{value:0},uZ:{value:new C(.5,.5,0)},uRing:{value:new et},uSp:{value:0},uSh:{value:new C},uHit:{value:new et},uOff:{value:0},uRay:{value:0},uInk:{value:0},uC:{value:new be(.5,.5)}},d=hi(m,`uniform sampler2D t,tb; uniform float uT,uAs,uDr,uSp,uOff,uRay,uInk; uniform vec2 uPx,uC; uniform vec3 uF,uR,uU,uM,uZ,uSh; uniform vec4 uRing,uHit; ${Dd}
    float D(vec2 p){ return texture2D(t,p).a*60.; }
    void main(){ vec2 c0=(v-.5)*vec2(uAs,1.); float ca=cos(uSh.z),sa=sin(uSh.z); vec2 v0=mat2(ca,sa,-sa,ca)*c0/vec2(uAs,1.)+.5+uSh.xy; if(uRing.w>0.){ vec2 z0=(v0-uRing.xy)*vec2(uAs,1.); float r0=length(z0),k0=(r0-uRing.z)*9.; v0-=normalize(z0+1e-5)/vec2(uAs,1.)*uRing.w*exp(-k0*k0); }
      vec4 s=texture2D(t,v0); vec3 c=s.rgb; if(uZ.z>.001){ vec2 o=(uZ.xy-v0)*uZ.z; float j=hh(v*917.+uT); c=vec3(0.); float ws=0.; for(int i=0;i<14;i++){ float k=(float(i)+j)/14.; vec4 q=texture2D(t,v0+o*k); c+=min(q.rgb,vec3(4.)); } c/=14.; }
      float d=s.a*60.; bool sky=s.a>.985||uOff>.5; vec2 q=v0*2.-1.; vec3 rd=normalize(uF+uR*q.x+uU*q.y); float L=dot(c,vec3(.3,.59,.11)),ma=acos(clamp(dot(rd,uM),-1.,1.)),mr=.1465,ed=ma-mr;
      // bone, ink and one red: nothing else is left once he has decided
      float red=smoothstep(1.20,1.55,c.r/(max(c.g,c.b)+.002))*smoothstep(.003,.014,c.r)*smoothstep(.30,.55,c.b/(c.g+.002)); vec3 g;
      if(sky){ vec3 X=normalize(cross(uM,vec3(0.,1.,0.))),Y=cross(X,uM); vec2 m=vec2(dot(rd,X),dot(rd,Y))/mr; float disc=smoothstep(.0016,-.0016,ed)*(1.-uOff); vec3 bn=bone(m); float az=atan(rd.x,-rd.z),el=asin(clamp(rd.y,-1.,1.)); float cl=ff(vec2(az*3.+uT*.02,el*11.)); vec2 sp=vec2(az,el)*130.,ic=floor(sp),of=fract(sp)-.5-(vec2(hh(ic+3.),hh(ic+9.))-.5)*.7; float st=step(.955,hh(ic))*exp(-dot(of,of)*mix(90.,340.,hh(ic+5.)));
        g=vec3(.0030,.0042,.0066)+vec3(.010,.014,.020)*pow(cl,2.)*1.6+vec3(.5,.6,.7)*st*.55*smoothstep(.02,.12,ed); g+=vec3(.55,.50,.42)*(exp(-max(ed,0.)*22.)*.17+exp(-max(ed,0.)*5.)*.030)*(1.-.72*uHit.w)*(1.-uOff*uRay*0.); bn*=1.-.42*uHit.w; g=mix(g,bn,disc); }
      else { float rim=0.; for(int i=1;i<4;i++){ vec2 o=vec2(-.1,1.)*uPx*float(i)*1.2; rim+=step(1.2+d*.05,D(v0+o)-d)*(1.-float(i)*.22); }
        float gr=smoothstep(1.6,0.,abs(rd.y*d+.6))*smoothstep(3.,9.,d); g=vec3(pow(L,1.45))*vec3(.62,.70,.80)*.62; g+=vec3(.75,.72,.64)*min(rim,1.5)*mix(.55,.09,gr)*uDr; g=mix(g,vec3(.010,.014,.021),smoothstep(12.,46.,d)*.72); }
      g=mix(g,vec3(.62,.022,.016)*(.35+c.r*1.7),red*(sky?0.:1.)); c=mix(c,g,uDr);
      // the air tearing past
      if(uSp>.01){ vec2 o=(v-uZ.xy)*vec2(uAs,1.); float r=length(o),an=atan(o.y,o.x),f=floor(uT*24.); float ln=smoothstep(.66,.80,nn(vec2(an*31.,f*3.7)))*smoothstep(.45,.9,nn(vec2(an*83.,f*1.3+r*2.)))*smoothstep(.20,.75,r); c+=vec3(.80,.86,.92)*ln*uSp*.55; }
      if(uInk>.5){ vec2 o=(v-uZ.xy)*vec2(uAs,1.); float r=length(o),an=atan(o.y,o.x),ln=smoothstep(.56,.62,nn(vec2(an*19.+3.,uInk*7.))*.6+.4*nn(vec2(an*67.,r*1.4)))*smoothstep(.10,.5,r); float disc=sky?smoothstep(.0014,-.0014,ed):0.; vec3 K=vec3(.0015,.002,.004),W=vec3(.52,.505,.465),Rr=vec3(.30,.008,.006); float f=sky?0.:1.; c=uInk<1.5?mix(mix(K,W,max(disc,ln*(1.-disc)*.85)),K,f):mix(mix(W,Rr,disc),K,max(f,ln*(1.-disc))); gl_FragColor=vec4(c,s.a); return; }
      // the ball, once it is one, and the light finding its way out between the pieces
      if(uOff>0.){ vec4 k=texture2D(tb,v0); c=c*(1.-k.a)+k.rgb; if(uRay>0.){ vec2 o=(uC-v0)*.62; float j=hh(v*913.+uT),w=1.; vec3 r=vec3(0.); for(int i=0;i<22;i++){ float f=(float(i)+j)/22.; vec3 q=texture2D(tb,v0+o*f).rgb; r+=max(q-.42,0.)*w; w*=.93; } c+=min(r/22.,vec3(3.))*vec3(.62,.88,1.)*uRay; } }
      if(uHit.z>0.){ vec2 o=(v-uHit.xy)*vec2(uAs,1.); c+=vec3(1.,.96,.88)*(exp(-abs(o.y)*520.)*exp(-abs(o.x)*7.)+exp(-abs(o.x)*520.)*exp(-abs(o.y)*13.)+exp(-dot(o,o)*2400.)*1.8+exp(-dot(o,o)*70.)*.10)*uHit.z*2.6; }
      gl_FragColor=vec4(c,s.a); }`),y=null,v=new Pt(25,1,.02,60),_=new Rt(4,4,{type:sn,samples:4}),T=new ft,A=new C,S=new C,P=new C,Z=new He,w=1/Math.sin(.1465),R=2.5,N=M=>M*M*M*(M*(M*6-15)+10),q=M=>je(w,R,N(qe(Ne.burst+.1,Ne.burst+1.62,M)));function U(M,H,I){y||=Id(Dd);let D=y.U,L=ee(M),X=L?M-ss[L-1]:9,j=M-Ne.burst,b=[0,.32,.62,1.02,1.7,3.4],E=q(M);(_.width!==H||_.height!==I)&&_.setSize(H,I),D.uF.value=L?je(b[L-1],b[L],en(X/.09,2)):0,D.uGap.value=L?je(.02,.085,qe(ss[0],Ne.burst,M))+.012*yt(X,18):0,D.uB.value=Math.max(0,j),D.uH.value=1,D.uT.value=M,D.uA.value=1-ze(1.35,1.8,j),D.uCore.value=j<0?.75*Math.pow(qe(ss[1],Ne.burst,M),2)+(L>2?.22*yt(X,16):0):(.95+1.5*yt(j,5.5))*(1-.8*ze(.55,1.25,j)),P.copy(ve.uMoon.value).negate(),A.crossVectors(ve.uMoon.value,a.set(0,1,0)).normalize(),S.crossVectors(A,ve.uMoon.value),h.setFromRotationMatrix(T.makeBasis(A,S,P)).invert(),v.quaternion.copy(h).multiply(n.quaternion),v.position.set(0,0,E),v.fov=n.fov,v.aspect=n.aspect,v.updateProjectionMatrix(),v.updateMatrixWorld();let V=e.getClearAlpha();e.getClearColor(Z),e.setClearColor(0,0),e.setRenderTarget(_),e.clear(),e.render(y.scene,v),e.setClearColor(Z,V),m.tb.value=_.texture,m.uOff.value=1,m.uRay.value=j<0?1.5*qe(ss[2]-.02,Ne.burst,M):(1.5+1.2*yt(j,4))*(1-ze(.7,1.5,j))}let O=new dt,Y=new dt,K=new C,$=new C,Q=(M,H)=>{t.position.copy(M),t.quaternion.copy(H),t.updateMatrixWorld(!0)};function se(M){let H=n.aspect<1,I=n.fov;if(x.on||(x.p.copy(t.position),x.q.copy(t.quaternion),x.on=!0),$.copy(x.p),K.copy(ve.uMoon.value),O.setFromUnitVectors(g,K),f.setFromAxisAngle(K,.5),O.premultiply(f),n.up.set(0,1,0),o.copy($),o.y=Math.max($.y,gn($.x,$.z)+1.25)+.66,M<Ne.chase){let D=N(qe(.06,Ne.aim-.06,M)),L=N(qe(Ne.lift,Ne.aim-.16,M)),X=qe(Ne.aim,Ne.loose,M),j=M<Ne.lift?.011*Math.pow(qe(.1,Ne.lift,M),1.6):.011*yt(M-Ne.lift,9),b=Ui(M,30),E=M>Ne.loose?Math.pow((M-Ne.loose)/(Ne.chase-Ne.loose),2)*.9:0,V=a.copy($).lerp(o,L);if(V.addScaledVector(K,E-.11*ze(0,.8,X)),V.x+=Math.sin(b*190)*j,V.y+=Math.abs(Math.sin(b*143))*j*1.2,h.copy(x.q).slerp(O,N(qe(Ne.turn,Ne.aim,M))),X>0&&M<Ne.loose){let ie=.0022*X;V.x+=Math.sin(b*211)*ie,V.y+=Math.cos(b*173)*ie}Q(V,h),ce(H),n.position.lerp(ne.p,D),n.position.y+=.22*Math.sin(Math.PI*D),n.quaternion.slerp(ne.q,D),n.fov=je(I,ne.f,D)-5*ze(0,1,X)+15*(M>Ne.loose?1:0)*qe(Ne.loose,Ne.chase,M),ve.uZoom.value=ze(0,.34,M)}else if(M<Ne.hit){let D=qe(Ne.chase,Ne.hit,M),L=Math.pow(D,1.75),X=je($.z-1,-46,L),j=je($.x,4.2,ze(0,1,D)),b=je($.y+.55,9.6,Math.pow(D,1.35)),E=N(qe(0,.34,D));ce(H),r.set(j-.35,Math.max(b,gn(j,X)+2.1),X+1.7),n.position.lerpVectors(ne.p,r,E),r.copy(n.position).addScaledVector(K,30),r.y-=je(1.6,0,L),n.lookAt(r),f.copy(n.quaternion),n.quaternion.copy(ne.q).slerp(f,E),n.rotateZ(.15*Math.sin(D*5.2)*(1-D)*E),n.fov=je(je(ne.f+10,H?74:60,E),H?34:25,Math.pow(D,2.3)),n.updateProjectionMatrix(),n.updateMatrixWorld();let V=je(1.45,24,Math.pow(D,3.8));ge(V,D),o.addScaledVector(K,.8+5*D),a.lerpVectors(o,a,E),f.setFromAxisAngle(K,26*(M-Ne.chase)*qe(0,.3,D)),h.copy(O).premultiply(f),Q(a,h),ve.uZoom.value=1}else{n.position.set(3.85,9.6,-44.3);let D=1-.05*qe(Ne.hit,Ne.burst,M);r.copy(n.position).addScaledVector(K,30),n.lookAt(r),n.fov=(H?34:25)*D,Q(a.copy(n.position).addScaledVector(K,60),O),ve.uZoom.value=1}n.updateProjectionMatrix()}let ne={p:new C,q:new dt,f:42};function ce(M){ne.p.copy(o).addScaledVector(K,-1.55),ne.p.x-=.78,ne.p.y+=.34,r.copy(o).addScaledVector(K,5),r.x-=.42,r.y+=.1,p.lookAt(ne.p,r,c.set(0,1,0)),ne.q.setFromRotationMatrix(p),ne.f=M?60:42}function ge(M,H){a.set(je(.2,0,ze(.3,1,H)),je(-.24,0,ze(.2,.95,H)),-1).normalize().multiplyScalar(M).applyQuaternion(n.quaternion).add(n.position)}let k=null,z=M=>{k||(k=[],t.traverse(H=>{H.userData.cord&&k.push(...H.userData.cord)}));for(let H of k)H.visible=M};function B(M){i.visible=M<.3,z(M<Ne.loose),ve.uCalm.value=M<Ne.lift?ze(0,.25,M):M<Ne.loose?1:-1.2;let H=ve.uBlast.value[0];M>=Ne.loose&&M<Ne.hit?(ve.uBlastOn.value=1,H.set($.x,$.z,ve.uTime.value-(M-Ne.loose),2)):M>=Ne.lift&&M<Ne.loose?(ve.uBlastOn.value=1,H.set($.x,$.z,ve.uTime.value-(M-Ne.lift)*.7,.9)):(H.w=0,ve.uBlastOn.value=0)}let G=M=>(r.copy(M).project(n),[r.x,r.y]),ee=M=>{let H=0;return ss.forEach(I=>{M>=I&&H++}),H};function J(M,H,I){let D=Math.tan(n.fov*Math.PI/360);n.updateMatrixWorld(),n.matrixWorld.extractBasis(l,c,u),u.negate(),l.multiplyScalar(D*n.aspect),c.multiplyScalar(D),m.t.value=M.texture,m.uT.value=I,m.uAs.value=n.aspect,m.uPx.value.set(1/M.width,1/M.height).multiplyScalar(M.height/1080),a.copy(ve.uMoon.value).multiplyScalar(300).add(n.position);let[L,X]=G(a);m.uC.value.set(L*.5+.5,X*.5+.5),I>=Ne.hit?U(I,M.width,M.height):m.uOff.value=0;let j=I-Ne.loose,b=I-Ne.hit,E=ee(I),V=E?I-ss[E-1]:9,ie=qe(Ne.chase,Ne.hit,I);m.uDr.value=ze(.05,Ne.lift+.05,I),m.uZ.value.set(L*.5+.5,X*.5+.5,I<Ne.lift?.22*Math.pow(qe(.15,Ne.lift,I),3):j<0?0:I<Ne.hit?.1+.26*Math.sin(Math.PI*on(ie*.9+.12)):0),m.uSp.value=j<0?0:I<Ne.hit?1.1*ze(0,.12,ie)*(1-ze(.72,.98,ie))+.8*yt(j,10):0;let[re,oe]=(t.updateMatrixWorld(),G(a.copy(t.position)));m.uRing.value.set(re*.5+.5,oe*.5+.5,j<0?0:3*j,j<.08||I>Ne.hit?0:.06*yt(j,7)),m.uInk.value=j>=0&&j<.042?1:j>=.042&&j<.08?2:0,m.uHit.value.set(m.uC.value.x+.045/n.aspect*.5,m.uC.value.y-.015,b<0?0:1.5*yt(b,16)+(E?.5*yt(V,14):0),b<0?.45*ze(.6,1,ie):1);let Ee=Ui(I,24),Me=j>=0&&I<Ne.hit?.01*yt(j,5)+.0032*Math.sin(Math.PI*ie):E?.0075*yt(V,13)*(.4+.2*E):0;m.uSh.value.set(Math.sin(Ee*311)*Me,Math.cos(Ee*257)*Me,Math.sin(Ee*190)*Me*.5),e.setRenderTarget(H),d.render(e)}function fe(M,H,I){let D=I-Ne.burst;if(D<.34)return;let L=on((D-.34)/(Ne.arrive-.06-Ne.burst-.34)),X=D>1.62?1:R/q(I);s.arrive(e,M,H,{way:1,b:Math.min(1,.4+.6*ze(0,.72,L)),back:ze(1.12,1.74,D),t:I,a:ze(.36,1,D),glow:ze(.1,.9,L),spin:-1.5*Math.pow(1-L,2.2),near:0,at:X===1?null:{x:0,y:0,k:X},split:.01*Math.pow(1-L,2),tint:Gy})}return{X:Ne,solo:M=>M>=Ne.hit+.05,camera:se,world:B,paint:J,over:fe,reset:()=>{x.on&&(Q(x.p,x.q),x.on=!1),ve.uCalm.value=0,ve.uBlast.value[0].w=0,ve.uBlastOn.value=0,i.visible=!0,z(!0)},tests:[.3,.9,1.5,2.1,2.7,3.3,4.2,5.2]}}var Is=14,Ar=(n,e)=>{let t=0;for(;t<n.length-2&&n[t+1][0]<e;)t++;let[i,s]=n[t],[r,a]=n[t+1],o=(n[t-1]||n[t])[1],l=(n[t+2]||n[t+1])[1],c=Math.min(1,Math.max(0,(e-i)/(r-i))),u=(a-o)/2,h=(l-s)/2;return(2*c**3-3*c*c+1)*s+(c**3-2*c*c+c)*u+(-2*c**3+3*c*c)*a+(c**3-c*c)*h},eu=[[0,.012],[.025,.036],[.07,.061],[.14,.086],[.24,.104],[.36,.106],[.5,.09],[.64,.066],[.78,.042],[.9,.026],[.96,.019],[1,.002]],tu=[[0,.012],[.025,.036],[.07,.064],[.14,.096],[.24,.124],[.36,.132],[.5,.116],[.64,.088],[.78,.06],[.9,.047],[.96,.046],[1,.012]];function Wy(){let n=[],e=[],t=[],i=[],s=[],r=0,a=(f,p,g,x,m,d,y,v,_,T,A,S)=>(n.push(f,p,g),t.push(x,m,d,y),e.push(v,_),i.push(T,A,S),r++),o=(f,p,g)=>{let x=[];for(let m=0;m<=f;m++)for(let d=0;d<=p;d++)x.push(g(m/f,d/p));for(let m=0;m<f;m++)for(let d=0;d<p;d++){let y=x[m*(p+1)+d],v=x[(m+1)*(p+1)+d],_=x[(m+1)*(p+1)+d+1],T=x[m*(p+1)+d+1];s.push(y,v,_,y,_,T)}};o(72,36,(f,p)=>{let g=f**1.25,x=p*6.28318,m=Ar(eu,g),d=Ar(tu,g),y=Math.sin(x),v=Math.cos(x),_=v<0?.9:1,T=.004,A=(Ar(eu,Math.min(1,g+T))-Ar(eu,Math.max(0,g-T)))/(2*T),S=Math.hypot(y/m,v/d)||1;return a(y*m,v*d*_-.004*(1-g),g,0,x,0,0,0,0,y/m/S,v/d/S,-A*1.05)});let l=s.length;for(let f of[1,-1])o(12,10,(p,g)=>{let x=p*3.14159,m=g*6.28318,d=.0165,y=Math.cos(x),v=Math.sin(x)*Math.cos(m),_=Math.sin(x)*Math.sin(m);return a(f*(.049+d*y*.75),.02+d*v,.078+d*_,1,y,Math.hypot(v,_),0,0,0,f*y,v,_)});let c=s.length,u=(f,p,g,x,m,d,y,v,_,T,A,S)=>o(p,g,(P,Z)=>{let[w,R,N]=x(P),q=m+(d-m)*P,U=y(P)*(1-.05*Math.abs(Math.sin(P*Math.PI*9)))*Z,O=Math.sin(q)*U,Y=Math.cos(q)*U+_*Z*Z*y(P);return a(w+v[0]*O+(v[2]||0)*Z*Z*y(P),R+v[1]*O+(v[3]||0)*Z*Z*y(P),N+Y,f,P,Z,S*Z*(.4+.6*Z),T,A,0,0,0)});for(let f of[1,-1])u(2,26,16,g=>[0,f*.036*(1-g*.2),.93],.04,.86,g=>.3+.46*Math.sin(Math.min(1,g*1.12)*1.5708)**1.5*(g>.9?1-(g-.9)*1.6:1),[f*Math.sin(.62)*.8,f*Math.cos(.62)],.16,Math.cos(.62),-f*Math.sin(.62),.105);for(let f of[1,-1])u(3,24,14,p=>[f*(.08+.01*p),-.046-.01*p,.205+.045*p],1.42,.34,p=>.3*(.72+.55*Math.sin((p*.8+.1)*Math.PI)),[f*.96,-.2,0,-.1],.34,.1,1,.06);for(let f of[1,-1])u(3,16,10,p=>[f*.046,-.088+.008*p,.5+.035*p],1.05,.22,p=>.19*(.7+.5*Math.sin((p*.8+.1)*Math.PI)),[f*.8,-.42],.3,.3,.9,.04);u(4,34,9,f=>[0,Ar(tu,.34+.38*f)-.008,.34+.38*f],1.15,.55,f=>.185*(1-.55*f)*(.55+.45*Math.min(1,f*7)),[0,1],.42,1,0,.034),u(4,14,9,f=>[0,-Ar(tu,.74+.07*f)*.9+.006,.74+.07*f],.95,.3,f=>.17*(1-.4*f),[0,-1],.34,1,0,.036);for(let f of[1,-1])for(let[p,g,x]of[[.02,-.018,.1],[.04,-.03,.065]])o(1,9,(m,d)=>a(f*(.026+.045*Math.sin(d*1.9)),g-d*.034+(m-.5)*.0062*(1-d*.8),p-.01+x*d,5,m,d,.012*d*d,f*.7,-.7,0,0,0));let h=new tt;return h.setAttribute("position",new Te(n,3)),h.setAttribute("q",new Te(t,4)),h.setAttribute("f",new Te(e,2)),h.setAttribute("n",new Te(i,3)),h.setIndex(s),h.addGroup(0,c,0),h.addGroup(c,s.length-c,1),h}var zd=`attribute vec4 q; attribute vec2 f; attribute vec3 n; uniform vec3 uS[${Is}],uUp; uniform float uT,uL,uPh,uAmp; varying vec3 vW,vN,vP; varying vec4 vQ;
  vec3 at(float u){ float x=clamp(u/1.75,0.,.9999)*float(${Is-1}); int i=int(x); float k=x-float(i); vec3 a=uS[max(i-1,0)],b=uS[i],c=uS[min(i+1,${Is-1})],d=uS[min(i+2,${Is-1})]; return .5*((2.*b)+(c-a)*k+(2.*a-5.*b+4.*c-d)*k*k+(3.*b-a-3.*c+d)*k*k*k); }
  float wav(float u){ float a=.012+.125*u*u; return uAmp*a*sin(u*4.4-uT*7.2+uPh)-uAmp*.012*sin(-uT*7.2+uPh); }
  void main(){ float u=position.z,lag=q.x>1.5?q.z:0.; vec3 c=at(u),T=normalize(at(u+.03)-at(u-.03+.0001)); vec3 R=normalize(cross(T,uUp)),U=cross(R,T); float wv=wav(u),dw=(wav(u+.01)-wav(u-.01))/.02; vec3 T2=normalize(T+R*dw),R2=normalize(cross(T2,U));
    vec2 o=position.xy; if(q.w>0.){ float s=uT*(q.x<2.5?6.4:4.6)+uPh; o+=f*q.w*(sin(q.z*5.2-s+q.y*2.4)+.45*sin(q.z*9.-s*1.7+q.y*5.)); if(q.x>2.5&&q.x<3.5){ float fl=.55*sin(uT*3.1+uPh+position.z*3.); o.y+=q.z*abs(position.x)*.55*fl; } }
    vW=c+(R*wv+R2*o.x+U*o.y)*uL; vN=normalize(R2*n.x+U*n.y+T2*n.z); vP=position; vQ=q; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,Nd=`uniform vec3 uMoon,uSea,uLamp; uniform float uT,uKind,uA; varying vec3 vW,vN,vP; varying vec4 vQ; ${Tr}
  vec3 tint(float u,float th){ float s=abs(sin(th*.5)); vec2 k=vec2(u*6.2+uKind*4.3,sin(th)*.9+uKind*7.); float n=nn(k*1.15)*.62+nn(k*2.9+4.)*.28+nn(k*7.)*.10; float top=smoothstep(.93,.60,s); vec3 W=vec3(.60,.62,.58),V=vec3(.50,.030,.012),K=vec3(.010,.012,.017); if(uKind<.5){ float p=smoothstep(.475,.50,n*(.72+.30*top))*top; p=max(p,smoothstep(.052,.044,length(vec2(u-.105,sin(th)*.085)))*step(s,.7)); p*=smoothstep(.02,.05,u)*smoothstep(.965,.94,u); return mix(W,V,p); } float n2=nn(k*1.5+vec2(11.,3.))*.65+nn(k*4.2+9.)*.35; vec3 c=mix(K,V*.92,smoothstep(.49,.51,n)*top); return mix(c,W*.86,smoothstep(.60,.62,n2)*smoothstep(.10,.2,u)); }
  vec3 air(vec3 c,float d){ return mix(uSea,c,exp(-d*.115)); }`,qy=Nd+`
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
    vec2 w=vW.xz*3.1; float ca=pow(max(1.-abs(nn(w+uT*.7)-nn(w*1.7-uT*.6))*2.2,0.),7.); o+=c*vec3(.55,.95,1.)*ca*wrap*.75; gl_FragColor=vec4(air(o,d),1.)*uA; }`,Xy=Nd+`
  void main(){ vec3 V=normalize(cameraPosition-vW),N=normalize(cross(dFdx(vW),dFdy(vW))); float d=length(cameraPosition-vW),a=vQ.y,b=vQ.z; if(vQ.x>4.5){ vec3 c=mix(vec3(.50,.36,.20),vec3(.30,.05,.02),uKind)*(.5+.6*abs(dot(N,uMoon))); gl_FragColor=vec4(air(c,d),1.)*uA*smoothstep(1.,.7,b); return; }
    float nr=vQ.x<2.5?19.:vQ.x<3.5?15.:17.; float x=a*nr+.35*sin(b*4.+a*9.),fr=abs(fract(x)-.5)*2.,split=abs(fract(x+.5)-.5)*2.; float ray=smoothstep(.62,.98,fr)+.7*smoothstep(.80,1.,split)*smoothstep(.45,.7,b); float edge=smoothstep(1.,.90-.05*hh(vec2(floor(x),3.)),b)*smoothstep(0.,.02,a)*smoothstep(1.,.98,a);
    vec3 W=vec3(.62,.68,.68),R=vec3(.55,.040,.018),K=vec3(.012,.018,.026); float st=nn(vec2(a*3.+uKind*5.+vQ.x,b*1.6)); vec3 base=uKind<.5?mix(W,R,smoothstep(.40,.72,st)*smoothstep(1.05,.25,b)):mix(mix(K,R,smoothstep(.35,.62,st)),W*.8,smoothstep(.70,.95,b)*.5);
    float thru=.35+.95*pow(abs(dot(N,uMoon)),.8)+.5*pow(max(dot(-V,uMoon),0.),3.); vec3 c=base*(vec3(.12,.22,.25)+vec3(.95,1.02,1.)*thru); c+=vec3(.40,.80,.88)*pow(1.-abs(dot(N,V)),3.)*.40; c+=base*ray*.55*thru; 
    float al=(mix(.80,.26,smoothstep(.0,.85,b))+ray*mix(.35,.50,b))*edge; al=clamp(al,0.,.96)*uA; gl_FragColor=vec4(air(c,d)*al,al); }`,Fd=null;function nu(n){Fd||=Wy();let e={uS:{value:Array.from({length:Is},()=>new C)},uUp:{value:new C(0,1,0)},uT:{value:0},uL:{value:1},uPh:{value:n*2.1},uAmp:{value:1},uMoon:{value:new C(0,1,0)},uSea:{value:new C(.004,.035,.05)},uLamp:{value:new C},uKind:{value:n},uA:{value:1}},t=new We(Fd,[new Je({uniforms:e,vertexShader:zd,fragmentShader:qy,side:rt}),new Je({uniforms:e,vertexShader:zd,fragmentShader:Xy,side:rt,transparent:!0,depthWrite:!1,blending:Bt,blendSrc:Et,blendDst:qn})]);t.frustumCulled=!1,t.renderOrder=n;let i=new C,s=new C;function r(a,o,l,c,u,h){e.uL.value=c,e.uT.value=h,e.uUp.value.copy(u).normalize();let f=e.uS.value;a.getPointAt(0,i),a.getTangentAt(0,s);for(let p=0;p<Is;p++){let g=o-p/(Is-1)*1.75*c;g>=0?a.getPointAt(Math.min(1,g/l),f[p]):f[p].copy(i).addScaledVector(s,g)}}return{mesh:t,U:e,swim:r}}var Ye={flood:.12,still:3,drop:3.12,turn:3.46,under:4.18,pass:3.92,gather:5.72,arrive:7.85},Yy=new C(.35,.95,1);function Od({cam:n,renderer:e,kat:t,ron:i,stars:s,birth:r,mind:a}){let o=new C,l=new C,c=new C,u=new C,h=new C,f=new dt,p=new dt,g=new ft,x=new C(0,1,0),m=new C(1,0,0),d=new C(0,0,1),y={t:{value:null},tk:{value:null},uT:{value:0},uAs:{value:1},uPx:{value:new be},uC:{value:new C},uF:{value:h},uR:{value:c},uU:{value:u},uM:ve.uMoon,cMoon:ve.cMoon,cGlow:ve.cGlow,uH:{value:-5},uK:{value:0},uDrop:{value:new et(0,0,-1,0)},uDeep:{value:0},uGone:{value:0},uDay:ve.uDay,uL:{value:x},uLa:{value:m},uLb:{value:d},uMo:{value:1},uSw:{value:1},uBub:{value:0},uKoi:{value:new C}},v=hi(y,`uniform sampler2D t,tk; uniform float uT,uAs,uH,uK,uDeep,uGone,uDay,uMo,uSw,uBub; uniform vec2 uPx; uniform vec3 uC,uF,uR,uU,uM,uL,uLa,uLb,cMoon,cGlow,uKoi; uniform vec4 uDrop;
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
      float mm=exp(-abs(men)*260.); c+=(cGlow*.9+vec3(.10,.22,.24))*mm*step(-.2,men)*step(men,.2)*step(abs(uC.y-uH),.25); c=mix(c,vec3(.0016,.0040,.0080),uGone); gl_FragColor=vec4(c,men<0.?1.:s.a); }`),_=null,T=new Rt(4,4,{type:sn,samples:4}),A=new Pt(47,1,.05,40),S=new hn,P=new He,Z=new C,w=new C,R=new C,N=5,q=(D,L,X,j,b)=>Array.from({length:b},(E,V)=>{let ie=V/(b-1),re=D+L*6.2832*ie,oe=X+(j-X)*Math.pow(ie,.8);return[Math.cos(re)*oe,Math.sin(re)*oe,-N+.22*Math.sin(re*1+1)]}),U=D=>{let L=new Yn(D.map(V=>new C(...V)),!1,"centripetal");L.arcLengthDivisions=600;let X=L.getLength(),j=D[D.length-O],b=new C,E=0;for(let V=X;V>0;V-=.02)if(L.getPointAt(V/X,b).distanceTo(ne.set(...j))<.04){E=V;break}return{c:L,L:X,s0:E}},O=10;function Y(){let D=nu(0),L=nu(1);S.add(L.mesh,D.mesh),_={A:D,B:L,a:U([[-3.6,-1.5,-3.9],[-2.3,-1.02,-2.9],[-1.1,-.42,-2.12],[.1,.02,-1.98],[1.15,.3,-2.6],[1.85,.2,-3.6],...q(-.05,.98,1.58,.98,10)]),b:U([[4.6,2.7,-8],[3,2.1,-7],[1,2.15,-6.1],[-.6,1.75,-5.5],[-1.45,.85,-5.1],...q(3.0916,.98,1.58,.98,10)])}}function K(D,L,X){let j=qe(Ye.pass,Ye.gather+1.38,D),b=ze(Ye.pass,Ye.pass+.22,D)*(1-ze(Ye.gather+.92,Ye.gather+1.4,D));if(y.uKoi.value.z=b,b<=0)return;_||Y(),(T.width!==L||T.height!==X)&&T.setSize(L,X),A.fov=n.fov,A.aspect=n.aspect,A.updateProjectionMatrix(),A.updateMatrixWorld();let E=Math.min(1,n.aspect/1.35),{A:V,B:ie,a:re,b:oe}=_,Ee=(te,me,Ce,le,xe,we,Oe)=>{let Ie=je(le,xe,ze(.35,.8,Ce))*E;te.c.getPointAt(Math.min(1,Math.max(0,me/te.L)),w),te.c.getTangentAt(Math.min(1,Math.max(0,me/te.L)),R);let Fe=ze(.42,.66,Ce);Z.set(0,1,-.12).lerp(ne.set(-w.x,-w.y,0).normalize().multiplyScalar(-.45).add(ce),Fe),we.swim(te.c,me,te.L,Ie,Z,D*je(.82,1.05,Ce)+Oe),we.U.uMoon.value.copy(ge.set(k.dot($),k.dot(Q),-k.dot(se))).lerp(ne.set(-.2,.62,.62).normalize(),.62).normalize(),we.U.uA.value=1};n.updateMatrixWorld(),n.matrixWorld.extractBasis($,Q,se),se.negate();let Me=z(j),Pe=1.1+(re.L-1.1)*Me,Ue=Pe<re.s0?1.3+(oe.s0-1.3)*Math.pow((Pe-1.1)/(re.s0-1.1),.9):oe.s0+(Pe-re.s0)/(re.L-re.s0)*(oe.L-oe.s0);Ee(re,Pe,Me,1.72,1.5,V,0),Ee(oe,Ue,Me,1.45,1.42,ie,3);let Le=e.getClearAlpha();e.getClearColor(P),e.setClearColor(0,0),e.setRenderTarget(T),e.clear(),e.render(S,A),e.setClearColor(P,Le),y.tk.value=T.texture}let $=new C,Q=new C,se=new C,ne=new C,ce=new C(0,.1,.9),ge=new C,k=x,z=D=>.42*D+.58*Math.pow(D,1.7),B=!1;function G(){if(B)return;B=!0;let D=ui(777),L=a.from.array;for(let X=0;X<Cs;X++){let j=D()*6.283,b=-7+17.5*Math.pow(D(),1.3),E=1.1+(12.6-b)*.42*(.15+Math.pow(D(),.55));L[X*3]=Math.cos(j)*E*1.35,L[X*3+1]=Math.sin(j)*E*.8,L[X*3+2]=b}a.from.needsUpdate=!0}let ee=D=>{let X=qe(Ye.flood,Ye.still,D);return D<Ye.flood?-5:je(-.14,1.62,.3*X+.7*Math.pow(X,1.35)*(1.55-.55*X))},J=new C;function fe(D){let L=n.aspect<1,X=n.fov;J.copy(n.position);let j=ee(D),b=ze(Ye.flood+.1,Ye.still-.1,D),E=.012*Math.sin(D*1.7);ve.uZoom.value=ze(0,.5,D);let V=Math.max(je(J.y,j+.62,b),j+.34),ie=je(J.z,5.75,b);if(f.copy(n.quaternion),D<Ye.turn)n.position.set(J.x+E,V,ie),o.set(J.x+.85*b,V+je(1,.34,b),-20),g.lookAt(n.position,o,u.set(0,1,0)),p.setFromRotationMatrix(g),n.quaternion.slerp(p,b),n.fov=je(X,L?54:47,b);else{let re=qe(Ye.turn,Ye.under,D),oe=re*re*(3-2*re),Ee=Math.max(0,D-Ye.turn-.22),Me=1.62+.62-1.05*oe-1.5*Math.pow(Ee,1.25);n.position.set(J.x+.02,Me,5.75-.5*oe),o.set(J.x+.85,n.position.y+je(.34*1,0,oe)*1,-20),g.lookAt(n.position,o,u.set(0,1,0)),p.setFromRotationMatrix(g),n.quaternion.copy(p),n.rotateZ(Math.PI*ze(0,1,re)),x.copy(ve.uMoon.value),x.y+=1.25,x.normalize(),o.copy(n.position).add(x),g.lookAt(n.position,o,u.set(0,-1,0)),p.setFromRotationMatrix(g),m.set(1,0,0).applyQuaternion(p),d.set(0,1,0).applyQuaternion(p),n.quaternion.slerp(p,ze(Ye.turn+.24,Ye.gather-.1,D)),n.fov=(L?54:47)+16*Math.sin(Math.PI*re)*.8}n.updateProjectionMatrix()}function ue(D){s.visible=D<.5,ve.uCalm.value=ze(0,.5,D)}function M(D,L,X){let j=Math.tan(n.fov*Math.PI/360);n.updateMatrixWorld(),n.matrixWorld.extractBasis(c,u,h),h.negate(),c.multiplyScalar(j*n.aspect),u.multiplyScalar(j),y.uC.value.copy(n.position),y.t.value=D.texture,y.uT.value=X,y.uAs.value=n.aspect,y.uPx.value.set(1/D.width,1/D.height),y.uH.value=ee(X),y.uK.value=je(1,.1,ze(Ye.still-.7,Ye.drop-.05,X))+.5*ze(Ye.turn,Ye.under,X),y.uDrop.value.set(n.position.x+(X<Ye.turn,.15),5.75-2.5,X<Ye.drop?-1:X-Ye.drop,1),y.uDeep.value=Math.max(0,ee(X)-n.position.y),K(X,D.width,D.height),y.uSw.value=1-.8*ze(Ye.gather+.1,Ye.gather+1.1,X),y.uBub.value=X<Ye.turn+.28?0:1-ze(Ye.turn+.34,Ye.turn+.95,X),y.uMo.value=1-.9*ze(Ye.gather+.75,Ye.gather+1.45,X),y.uGone.value=ze(Ye.gather+1,Ye.gather+1.75,X),e.setRenderTarget(L),v.render(e)}function H(D,L,X){if(X<Ye.under-.12){B=!1;return}G();let j=on((X-Ye.gather)/(Ye.arrive-.06-Ye.gather)),b=ze(Ye.under+.1,Ye.gather+.1,X);r.arrive(e,D,L,{way:2,b:Math.max(1e-4,j),back:ze(Ye.gather+1.05,Ye.gather+1.8,X),t:X,a:b*je(.55,1,ze(.25,.8,j)),glow:ze(.55,.97,j),spin:-.9*Math.pow(1-j,2),near:2.4*Math.pow(1-j,2),tint:Yy})}return{X:Ye,solo:D=>D>=Ye.under+.1,camera:fe,world:ue,paint:M,over:H,reset:()=>{ve.uCalm.value=0,s.visible=!0,B=!1},tests:[.6,1.6,2.4,2.9,3.5,4.4,5.6]}}var _e={rush:.06,cut:.56,open:1.26,glint:1.56,snap:2.1,lock:3.22,dive:3.3,inside:4.06,arrive:5.8},Zy=new C(.35,.95,1),$y=[[0,0],[_e.open,.1],[_e.open+.083,.52],[_e.open+.166,1.13],[_e.open+.29,1],[_e.snap,.8],[_e.snap+.083,.88]];function kd({cam:n,renderer:e,ron:t,stars:i,birth:s}){let r=new C,a=new C,o=new dt,l=new dt,c=new ft,u=new C,h=new C(0,1,0),f=!1,p={t:{value:null},uE:{value:0},uAs:{value:1},uT:{value:0},uD:{value:0},uB:{value:0},uC:{value:new be},uO:{value:0},uZ:{value:1},uPu:{value:.15},uIce:{value:0},uLit:{value:0},uNeg:{value:0},uGl:{value:0},uIn:{value:0},uRun:{value:0},uGone:{value:0},uLk:{value:new be},uPx:{value:.002},uHa:{value:1},uPow:{value:0},uBl:{value:0},uRot:{value:0},uLock:{value:0},uRg:{value:-1},uTr:{value:0},uHue:{value:0}},g=hi(p,`uniform sampler2D t; uniform float uE,uAs,uT,uD,uB,uO,uZ,uPu,uIce,uLit,uNeg,uGl,uIn,uRun,uGone,uPx,uHa,uPow,uBl,uRot,uLock,uRg,uTr,uHue; uniform vec2 uC,uLk;
    float ln(float d,float w){ return (1.-smoothstep(w-uPx,w+uPx,abs(d)))*smoothstep(0.,.0015,w); } float ed(float d){ return smoothstep(-uPx,uPx,d); }
    float bx(vec2 p,vec2 b){ vec2 d=abs(p)-b; return max(d.x,d.y); }
    float gate_(vec2 p){ float g=min(min(bx(p-vec2(-.55,-.35),vec2(.075,.65)),bx(p-vec2(.55,-.35),vec2(.075,.65))),bx(p-vec2(0.,.08),vec2(.72,.055))); return min(g,bx(p-vec2(0.,.36+.10*p.x*p.x),vec2(.95,.085))); }
    // a spider lily seen face on: six petals bent back on themselves, and the long stamens reaching past them. r runs 0 at the heart to 1.
    vec3 lily(float r,float an,float g){ if(r<0.||r>1.05)return vec3(0.); float seg=1.0472,a=an+1.05*r*r+.10*sin(r*9.),k=mod(a,seg)-seg*.5,hw=.36*pow(sin(3.1416*pow(clamp(r/(.80*g+.001),0.,1.),.62)),.8)*(1.+.13*sin(r*46.+floor(a/seg)*2.)); float pe=smoothstep(hw+.02,hw-.03,abs(k))*step(r,.80*g),li=smoothstep(.09,.0,abs(abs(k)-hw))*step(r,.80*g)*step(.02,hw)+smoothstep(.05,.0,abs(k))*pe*.7;
      float sg=.34907,b=an-1.15*r*(1.45-r*.75)+.3,m=mod(b,sg)-sg*.5,d=abs(m)*max(r,.05); float st=smoothstep(.0105,.0035,d)*step(r,g)*smoothstep(.05,.16,r),an_=smoothstep(1.,.55,length(vec2(m*r/.030,(r-g*.965)/.026)))*step(.2,g); return vec3(pe,li,max(st,an_*1.4)); }
    vec3 iris(vec2 q,out float in_){ float r=length(q),an=atan(q.y,q.x),R=.385; in_=ed(R-r); vec3 warm=vec3(.62,.21,.030),wlo=vec3(1.05,.52,.10),cold=vec3(.035,.30,.42),clo=vec3(.25,.95,1.10); float fr=uIce*.60-.05-r+.07*(nn(vec2(an*11.,5.))-.5)+.03*(nn(vec2(an*37.,2.))-.5),ic=smoothstep(-.006,.006,fr); vec3 hi=mix(wlo,clo,ic),lo=mix(warm,cold,ic); float k=clamp((r-uPu)/(R-uPu),0.,1.);
      float f=nn(vec2(an*9.,k*1.6+3.))*.5+nn(vec2(an*23.,k*2.4))*.32+nn(vec2(an*61.,k*3.))*.25; vec3 c=mix(lo,hi,smoothstep(.38,.78,f)*(1.-k*.55)); 
      float zig=uPu+.055+.035*nn(vec2(an*8.,2.)); c=mix(c,hi*1.05,(1.-smoothstep(zig-.012,zig+.004,r))*.75); // the collar round the pupil
      c*=mix(.20,1.,smoothstep(.22,-.16,q.y+.05*sin(q.x*9.))); c+=hi*.42*smoothstep(.10,.34,-q.y+q.x*.15)*smoothstep(R,R-.09,r)*(.6+.7*f); c*=1.-.93*smoothstep(R-.052,R-.012,r+.012*nn(vec2(an*17.,1.))); c*=.36+.33*uLit; c+=vec3(.55,.75,.8)*exp(-abs(fr)*70.)*step(.001,uIce)*step(uIce,.95)*in_;
      if(uPow>.001){ c*=mix(1.,.62,uPow); float tk=abs(fract((an-uRot*1.7)*7.6394)-.5)*2.,rr=smoothstep(.012,.004,abs(r-R*.865)); c+=vec3(.35,.95,1.1)*uPow*(rr*.55+smoothstep(.80,.96,tk)*smoothstep(.030,.018,abs(r-R*.905))*.9); float q0=uPu*.55; vec3 L=lily((r-q0)/(R*.90-q0),an+uRot,uBl); vec3 hot=mix(vec3(.36,.004,.006),vec3(1.05,.030,.026),smoothstep(.95,.15,r/R))+vec3(1.1,.35,.25)*uLock; c=mix(c,hot*(.75+.5*f),L.x*.94); c=mix(c,vec3(.10,.002,.004),L.y*.75*(1.-uLock)); c+=vec3(1.7,.14,.12)*L.z*(.8+uLock); c+=vec3(.6,.9,1.)*exp(-abs(r-uPu)*42.)*uPow*.55; c+=vec3(1.4,1.25,1.2)*uLock*exp(-r*5.); }
      return c; }
    vec3 deep(vec2 q){ // what is inside it: his fibres become a throat of light
      float r=length(q)+1e-4,an=atan(q.y,q.x),z=log(r)*1.35-uRun; vec3 c=vec3(0.); vec2 dr=vec2(cos(an),sin(an)); float hue=uHue,dip=1.-.45*sin(3.1416*uHue);
      for(int i=0;i<2;i++){ float k=z+float(i)*.5,id=floor(k),fz=fract(k),sp=(mod(id,2.)*2.-1.),rot=id*1.9+float(i)*.6+sp*(uRot*.5+fz*.5); vec3 L=lily(fz,an*1.+rot,1.); float w=smoothstep(0.,.18,fz)*smoothstep(1.,.70,fz)*(i==0?1.:.55); vec3 red=mix(vec3(.80,.020,.020),vec3(.08,.50,.85),hue),tip=mix(vec3(1.6,.20,.14),vec3(.55,1.25,1.5),hue); c=mix(c,red*(.16+.50*fz),L.x*w*.80); c*=1.-L.y*w*.55; c+=tip*L.z*w*.85; }
      float f=pow(nn(dr*5.5+vec2(z*.35,3.)),4.)*1.3+pow(nn(dr*13.+vec2(z*.6,9.)),5.)*1.6; c+=mix(vec3(1.,.20,.08),vec3(.20,.72,.95),hue)*f*.55; return c*smoothstep(.02,.55,r)*.95*dip; }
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
      vec2 ey=w-vec2(-.02,.045); float ed_=length(ey*vec2(.86,1.30)),glo=exp(-ed_*2.15)*1.25; glo=mix(glo,floor(glo*7.+.5)/7.,.72); if(uPow>.001){ vec3 dk=c*vec3(.075,.10,.15); c=mix(c,dk+(c*1.5+vec3(.004,.007,.010))*vec3(.10,.72,1.05)*glo*(.86+.14*sin(uD*61.)),uPow); }
      // the white of it, never white
      float op=inx*ed(lid-w.y)*ed(w.y-L_); vec2 iq=w-vec2(-.02,.045)-uLk; if(op>0.){ vec3 wh=mix(vec3(.205,.235,.245),vec3(.050,.074,.094),ed(w.y-(lid-.105-.03*x))); wh=mix(wh,vec3(.085,.112,.130),smoothstep(.55,1.,abs(x))); wh=mix(wh,vec3(.15,.065,.055),smoothstep(-.86,-.97,x)); float in_; vec3 ir=iris(iq,in_); float r=length(iq),pe=uPu*(1.+.006*sin(atan(iq.y,iq.x)*7.+1.)); vec3 e_=mix(wh,ir,in_); float pu=ed(pe-r); e_=mix(e_,vec3(.002,.003,.005)+deep(iq/max(uPu,.02))*uIn,pu);
        e_=mix(e_,mix(e_*vec3(.12,.18,.25)+vec3(.03,.20,.29)*exp(-max(r-.385,0.)*5.5),e_,max(in_,pu)),uPow); e_*=1.-.62*ed(w.y-(lid-.075-.015*x))*(1.-uIn)*(1.-.5*uPow); // the lid's own shadow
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
      for(int i=0;i<5;i++){ float fi=float(i),k=clamp((1.35-w.y)/(1.55+.32*fract(fi*.61+.1)),0.,1.),wv=(sin(uD*(7.+9.*uPow)+k*3.5+fi*1.3)*.6+sin(uD*(15.+12.*uPow)+fi*2.1)*.3)*k*k*(1.+1.3*uPow)+uPow*k*k*(1.6+.9*fract(fi*.7)); float A=.10+.85*fract(fi*.73+.35),B=.75+.95*fract(fi*.41+.62),sx=.52+.30*fi-.10*fract(fi*.5)*3.+A*k-B*k*k+.14*wv; float slope=1.+.6*abs(A-2.*B*k); ink=max(ink,ln((w.x-sx)/slope,(.004+.011*fract(fi*.37+.2))*sin(3.1416*min(k*.9+.1,1.))*step(k,.995)*step(-9.,w.y))*uHa*step(0.,1.35-w.y)*(1.-uPow*smoothstep(.66,.42,length(w-vec2(-.02,.045))))); }
      c=mix(c,K,ink); c+=vec3(.02,.17,.26)*uPow*ink*smoothstep(.85,.40,ed_)*smoothstep(.36,.42,ed_)*.30; c+=vec3(.22,.30,.34)*ln(w.x-(-1.37+.17*w.y+.30*w.y*w.y),.006)*ed(hat-w.y)*step(chin,w.y)*.7; return vec4(c,op); }
    void main(){ if(uE<.5){ vec4 s=texture2D(t,v); vec3 c=vec3(0.); float w=0.; vec2 d=v-uC; for(int i=0;i<14;i++){ float k=float(i)/13.; c+=texture2D(t,uC+d*(1.-uB*k)).rgb*(1.-.5*k); w+=1.-.5*k; } vec2 p=d*vec2(uAs,1.); float an=atan(p.y,p.x),n=pow(nn(vec2(an*38.,uD*61.)),7.)*2.2+pow(nn(vec2(an*90.,uD*37.)),9.)*2.; c=c/w; float r=length(p); c+=vec3(.34,.42,.46)*min(n,1.)*smoothstep(.22,.85,r)*uB*4.; c*=1.-smoothstep(.15,.95,r)*uB*2.4; gl_FragColor=vec4(max(c,0.),s.a); return; }
      vec2 p=(v*2.-1.)*vec2(uAs,1.)/min(1.,uAs/1.5); p*=1.02; vec2 o=vec2(-.02,.045)+uLk; vec2 q=mix(p,p/uZ+o*(1.-1./uZ),1.); vec4 f=face(q); vec3 c=f.rgb; 
      if(uZ>2.1){ float k=.035*smoothstep(2.1,5.,uZ)*(1.-uIn); vec3 m=c; m+=face((q-o)*(1.-k*(.6+1.6*hh(v*731.+uT)))+o).rgb; c=m*.5; }
      float r=length(p),an=atan(p.y,p.x); float n=pow(nn(vec2(an*31.,uD*53.)),6.)*2.+pow(nn(vec2(an*83.,uD*41.)),8.)*2.; c=mix(c,vec3(.002,.003,.006),min(n,1.)*smoothstep(1.05,1.75,r)*uB); // focus lines, in ink
      if(uTr>.001){ vec2 e=q-o; float T=uT*1.15; vec3 sm_=vec3(0.); for(int i=0;i<3;i++){ float fi=float(i),x=e.x-.06-.05*fi,up=.10+.13*fi,sw=(.050+.02*fi)*sin(x*(4.6-fi)-T*(6.5+fi)+fi*2.)+.030*sin(x*(10.+fi*2.)-T*(11.-fi)); float yc=.02+.05*fi+up*x+(.17+.07*fi)*x*x+sw*smoothstep(.0,.9,x),wd=(.012+.105*smoothstep(0.,1.7,x))*(1.-.18*fi),dy=(e.y-yc)/wd; float n1=ff(vec2(x*2.2-T*4.2+fi*5.,e.y*6.5)),n2=ff(vec2(x*5.5-T*6.5,e.y*13.+fi*3.)+n1*1.7),env=smoothstep(.0,.30,x)*smoothstep(uTr*(3.2-.5*fi),uTr*(3.2-.5*fi)-1.3,x); float b=exp(-dy*dy*.9)*env,k=b*(.62+.9*n1)-(.10+.62*smoothstep(.2,1.6,x))*n2; float a_=smoothstep(.10,.16,k)*.30+smoothstep(.26,.32,k)*.36+smoothstep(.46,.54,k)*.5; vec3 tone=i==1?mix(vec3(.62,.012,.012),vec3(1.3,.16,.10),smoothstep(.3,.6,k)):mix(vec3(.015,.24,.44),vec3(.55,1.,1.12),smoothstep(.34,.62,k)); sm_=max(sm_,tone*a_*(1.-.12*fi)); } c+=sm_*uTr*(1.-uIn)*1.05;
        for(int i=0;i<3;i++){ float n=5.+4.*float(i); vec2 g=q*n+vec2(-uT*(5.-float(i)),-uT*(2.2+float(i)*.6))+float(i)*7.3; vec2 ic=floor(g),f2=fract(g)-.5; float h=hh(ic); f2+=(vec2(h,fract(h*31.))-.5)*.7; float s=length(f2*vec2(.55,1.)); c+=mix(vec3(.25,.95,1.2),vec3(1.5,.16,.07),step(.6,fract(h*13.)))*step(.83,h)*smoothstep(.085,.02,s)*uTr*(1.-uIn)*exp(-length(q-o-vec2(.5,.1))*.7)*1.1; } }
      if(uRg>=0.){ float d=(length((q-o)*vec2(1.,1.12))-.385-uRg*3.1)/(.007+uRg*.045); c+=vec3(.35,.85,1.05)*(exp(-d*d)+.28*exp(-abs(d)*.35)*step(d,0.))*exp(-uRg*3.6)*.8; }
      c*=1.-.45*smoothstep(1.,2.1,r)*(1.-uIn); if(uNeg>.5){ float g=dot(c,vec3(.33)); c=mix(vec3(.50,.49,.46),vec3(.002),smoothstep(.074,.080,g)); if(f.a>.5&&length(q-o)<.385)c=mix(vec3(.02,.55,.75),vec3(.002),step(length(q-o),uPu)); }
      c=mix(c,vec3(.0016,.0040,.0080),uGone); gl_FragColor=vec4(max(c,0.),1.); }`);function x(){if(f)return;let T=new An().setFromObject(t);isFinite(T.max.y)&&(T.getCenter(r),r.y=T.max.y-.16*(T.max.y-T.min.y),f=!0)}function m(T){x(),ve.uZoom.value=ze(0,.3,T),u.copy(n.position);let A=qe(_e.rush,_e.cut,T),S=-.03*Math.sin(Math.PI*on(A*3))+Math.pow(A,3.1),P=Math.max(.001,u.distanceTo(r));a.copy(r).sub(u).normalize(),n.position.copy(u).addScaledVector(a,(P-2.3)*S),o.copy(n.quaternion),c.lookAt(u,r,h),l.setFromRotationMatrix(c),n.quaternion.copy(o).slerp(l,ze(0,.7,A)),n.fov=je(n.fov,26,A*A),n.updateProjectionMatrix(),n.updateMatrixWorld(),a.copy(r).project(n),p.uC.value.set(on(a.x*.5+.5),on(a.y*.5+.5))}let d=T=>{i.visible=T<.3},y=T=>{let A=0;for(let[S,P]of $y)T>=S&&(A=P);return A};function v(T,A,S){p.t.value=T.texture,p.uAs.value=n.aspect,p.uT.value=S,p.uD.value=Ui(S);let P=S>=_e.cut;p.uE.value=P?1:0;let Z=qe(_e.dive,_e.inside+.75,S);if(!P)p.uB.value=.2*Math.pow(qe(_e.rush,_e.cut,S),2.2);else{let w=1+.035*en(qe(_e.cut,_e.open,S),2)+.11*(S>_e.open?en(qe(_e.open,_e.open+.5,S),4):0)+.035*qe(_e.open+.3,_e.dive,S)+.1*(S>_e.snap?en(qe(_e.snap,_e.snap+.16,S),3):0)+.62*ze(_e.snap+.1,_e.lock+.05,S);p.uZ.value=w*Math.exp(4.6*Math.pow(Z,1.65)),p.uPx.value=Math.min(.004,1.5/T.height)/Math.min(w,1.2)*(p.uZ.value>2?2/p.uZ.value:1)+2e-4,p.uO.value=y(S),p.uB.value=S>_e.open+.16?je(.95,.5,qe(_e.open+.16,_e.open+.5,S)):0,p.uGl.value=S>_e.open+.16?1-ze(_e.snap+.12,_e.snap+.34,S):0,p.uHa.value=1-ze(_e.dive,_e.dive+.3,S),p.uLit.value=S>_e.glint?ze(_e.glint,_e.glint+.2,S):0,p.uIce.value=S>=_e.snap?en(qe(_e.snap,_e.snap+.56,S),1.6):0,p.uPu.value=S<_e.snap?.165-.012*ze(_e.open,_e.snap,S):je(.155,.062,en(qe(_e.snap,_e.snap+.1,S),2))+.1*ze(_e.dive,_e.inside,S),p.uLk.value.set(0,0),S<_e.glint&&S>_e.open&&p.uLk.value.set(-.05,-.03),p.uNeg.value=S>=_e.snap&&S<_e.snap+.042||S>=_e.lock&&S<_e.lock+.034?1:0;let R=S<_e.snap?0:en(qe(_e.snap+.04,_e.snap+.24,S),2),N=S<_e.snap?0:en(qe(_e.snap+.1,_e.lock,S),2.6);p.uPow.value=R,p.uBl.value=S<_e.snap+.16?0:en(qe(_e.snap+.16,_e.snap+.98,S),2.4),p.uRot.value=2.9*N-.16*yt(S-_e.lock,16)+(S>_e.lock?.5*(S-_e.lock):0),p.uLock.value=S<_e.lock?0:yt(S-_e.lock,6),p.uRg.value=S>=_e.lock?S-_e.lock:S>=_e.snap+.04?S-_e.snap-.04:-1,p.uHue.value=ze(_e.inside-.16,_e.inside+.26,S),p.uTr.value=en(qe(_e.snap+.22,_e.snap+.72,S),2),p.uIn.value=ze(_e.dive+.1,_e.inside,S),p.uRun.value=S*1.2+3.4*Math.pow(Z,1.5)+5*ze(_e.inside,_e.arrive,S),p.uGone.value=ze(_e.inside+.55,_e.inside+1.35,S)}e.setRenderTarget(A),g.render(e)}function _(T,A,S){if(S<_e.inside-.3)return;let P=qe(_e.inside-.3,_e.arrive-.06,S),Z=en(qe(_e.inside-.3,_e.arrive-.35,S),2.6),w=S>=_e.arrive-.35?1:je(.015,1,Z);s.arrive(e,T,A,{way:1,b:Math.max(1e-4,Math.min(1,P*1.02)),back:ze(_e.inside+.55,_e.inside+1.35,S),t:S,a:ze(_e.inside-.3,_e.inside,S)*je(1.4,1,P),glow:ze(.35,.97,P),spin:-1.6*Math.pow(1-P,2.4),near:0,at:w===1?null:{x:0,y:0,k:w},tint:Zy})}return{X:_e,solo:T=>T>=_e.cut,camera:m,world:d,paint:v,over:_,reset:()=>{i.visible=!0},tests:[.4,.8,1.5,_e.snap+.02,2.7,3.5,4.4]}}var zi,Ds,Ky=.5;function iu(n,e,t,i){let s=n.sampleRate,r=n.createGain(),a=n.createGain(),o=n.createConvolver();r.connect(e),a.gain.value=.34,r.connect(a),a.connect(o),o.connect(e);{let d=s*2.2|0,y=n.createBuffer(2,d,s);for(let v=0;v<2;v++){let _=y.getChannelData(v),T=0;for(let A=0;A<d;A++){let S=Math.exp(-A/s*2.9),P=Math.max(.12,.75*Math.exp(-A/s*2.2));T+=P*(Math.random()*2-1-T),_[A]=T*S}}o.buffer=y}let l=n.createBuffer(1,s*3|0,s);{let d=l.getChannelData(0);for(let y=0;y<d.length;y++)d[y]=Math.random()*2-1}let c=(d,y,v=0,_=r)=>{let T=n.createGain(),A=n.createStereoPanner();A.pan.value=v,T.gain.setValueAtTime(1e-4,d);for(let[S,P]of y)T.gain.exponentialRampToValueAtTime(Math.max(P,1e-4),d+S);return T.connect(A),A.connect(_),T},u=(d,y,v,_,T,A,{pan:S=0,type:P="bandpass",bend:Z=1}={})=>{let w=n.createBufferSource(),R=n.createBiquadFilter();w.buffer=l,w.loop=!0,R.type=P,R.Q.value=T,R.frequency.setValueAtTime(v,d),R.frequency.exponentialRampToValueAtTime(_,d+y*Z),w.connect(R),R.connect(c(d,A,S)),w.start(d,Math.random()*2),w.stop(d+y+.05)},h=(d,y,v,_,T,{pan:A=0,type:S="sine",bend:P=.6}={})=>{let Z=n.createOscillator();Z.type=S,Z.frequency.setValueAtTime(v,d),Z.frequency.exponentialRampToValueAtTime(_,d+y*P),Z.connect(c(d,T,A)),Z.start(d),Z.stop(d+y+.02)},f=(d,y,v,_=1)=>{y*=1.9,u(d-.035,.15,1400,7800,1.1,[[.03,y*.9],[.06,y*.5],[.14,1e-4]],{pan:v,bend:.5}),u(d,.2,5200,2400,3,[[.006,y*.45],[.19,1e-4]],{pan:-v});for(let[T,A,S]of[[2637,.09,.7],[3951,.06,.55],[5870,.045,.4],[7912,.03,.28]])h(d,S*_,T*(1+v*.02),T*(1+v*.02)*.996,[[.004,A*y],[S*_,1e-4]],{pan:v*.6})},p=(d,y,v=92,_=27,T=1.5)=>{y*=.82,h(d,T,v,_,[[.008,y],[.25,y*.7],[T,1e-4]],{bend:.35}),h(d,T*.7,v*1.5,_*1.5,[[.006,y*.35],[T*.6,1e-4]],{bend:.25}),u(d,.5,900,90,.5,[[.006,y*.5],[.45,1e-4]],{type:"lowpass",bend:.4})},g=(d,y)=>{u(d,.34,6400,3e3,.7,[[.004,y],[.09,y*.4],[.32,1e-4]]);for(let v=0;v<46;v++){let _=d+Math.pow(Math.random(),2.1)*.95,T=2300+Math.random()*6200,A=.05+Math.random()*.22;h(_,A,T,T*.995,[[.002,y*(.02+.07*Math.random())*(1-(_-d)*.7)],[A,1e-4]],{pan:Math.random()*1.6-.8})}},x=(d,y,v)=>{let _=y-d;u(d,_,260,5200,1.4,[[_*.55,v*.22],[_*.96,v*.95],[_,1e-4]]);for(let[T,A]of[[110,1],[164.8,.7],[220,.5]])h(d,_,T,T*4,[[_*.5,v*.035*A],[_*.96,v*.15*A],[_,1e-4]],{type:"triangle",bend:1});h(d,_,38,74,[[_*.9,v*.5],[_,1e-4]],{bend:1})},m=d=>{p(d,1.15,118,30,2.3),u(d,1.4,7e3,420,.5,[[.006,.75],[.2,.3],[1.3,1e-4]],{bend:.7});for(let[y,v,_]of[[220,.1,0],[329.6,.085,.02],[440,.07,.04],[554.4,.055,.07],[659.3,.05,.1],[987.8,.03,.14]])for(let T of[-1,1])h(d+_,2.6,y*(1+T*.0022),y*(1+T*.0022),[[.05,v],[.7,v*.55],[2.5,1e-4]],{pan:T*.5,type:y<400?"triangle":"sine"});for(let y=0;y<34;y++){let v=d+.06+Math.pow(Math.random(),1.4)*.95,_=[1318.5,1760,2217.5,2637,3520,4435][Math.random()*6|0];h(v,.3,_,_,[[.004,.022*(1.1-(v-d)*.8)],[.28,1e-4]],{pan:Math.random()*1.8-.9})}};if(t==="gate")Ze.cuts.forEach((d,y)=>{let v=y===Ze.cuts.length-1;f(i+d+.02,y===0?1:.5+y*.06,y%2?.55:-.55,y===0?1.5:.8),h(i+d+.02,.16,y?150:110,48,[[.004,y?.32:.75],[.15,1e-4]]),v&&h(i+Ze.ink,.12,1200,900,[[.002,.1],[.1,1e-4]],{type:"triangle"})}),p(i+Ze.fall,1.1,96,29,1.2),g(i+Ze.fall,.62),u(i+Ze.fall+.1,Ze.out-Ze.fall-.1,180,1500,.7,[[.5,.16],[1.2,.34],[Ze.out-Ze.fall-.12,.85],[Ze.out-Ze.fall-.1,1e-4]],{bend:1}),Wa.forEach((d,y)=>{if(d<Ze.fall+.1)return;let v=(Wa[y+1]||Ze.out)-d,_=Math.min(.34,Math.max(.07,v*1.5)),T=y%2?1:-1,A=.55+.75*y/Wa.length;u(i+d-_*.55,_*1.3,420+y*34,210+y*12,1.1,[[_*.5,A],[_*1.25,1e-4]],{pan:T*.5,bend:1}),h(i+d-.01,Math.max(.07,_*.7),84+y*2,44,[[.01,A*.55],[Math.max(.06,_*.65),1e-4]])}),x(i+Ze.draw,i+Ze.form+.02,.85),m(i+Ze.burst);else if(t==="storm"){u(i,Se.hush,180,620,.6,[[Se.hush*.7,.55],[Se.hush-.02,.8],[Se.hush,1e-4]],{bend:1}),u(i,Se.hush,6200,7400,.5,[[.2,.1],[Se.hush-.02,.17],[Se.hush,1e-4]]),h(i+.05,Se.hush,46,34,[[.3,.5],[Se.hush,1e-4]]);let d=Se.strike-Se.hush;for(let[v,_]of[[2093,.022],[3136,.018],[4699,.013]])h(i+Se.hush+.1,d-.1,v,v*1.5,[[d*.6,_*.5],[d-.13,_*1.7],[d-.1,1e-4]],{bend:1});h(i+Se.hush,d,58,61,[[d*.5,.05],[d-.02,.22],[d,1e-4]],{type:"sawtooth"});for(let v=0;v<46;v++){let _=Math.pow(Math.random(),.45),T=i+Se.hush+.12+_*(d-.14);u(T,.012,5200+Math.random()*3600,3e3,1.5,[[.001,.04+.26*_*Math.random()],[.011,1e-4]],{pan:Math.random()*1.2-.6})}let y=i+Se.strike;u(y,.1,9e3,3200,.4,[[.0015,1.5],[.03,.8],[.095,1e-4]]),[0,.05,.115,.2,.27].forEach((v,_)=>u(y+v,.16,5200-_*600,500,.5,[[.002,1.05-_*.14],[.03,.4],[.15,1e-4]],{pan:_%2?.5:-.4})),p(y,1.35,122,23,1.9),f(y+.01,.7,0,1.8);for(let v=0;v<9;v++)u(y+.16+v*.13+Math.random()*.05,.5,260-v*14,70,.7,[[.05,.62*Math.exp(-v*.22)*(.6+Math.random()*.7)],[.48,1e-4]],{type:"lowpass",pan:Math.random()*1.4-.7});u(i+Se.climb,Se.ride-Se.climb+.1,240,2600,.7,[[.4,.2],[Se.ride-Se.climb-.05,.62],[Se.ride-Se.climb+.1,1e-4]],{bend:1}),x(i+Se.climb+.2,i+Se.core+.02,.72),h(i+Se.ride,Se.core-Se.ride,60,240,[[.4,.06],[Se.core-Se.ride-.04,.2],[Se.core-Se.ride,1e-4]],{type:"sawtooth",bend:1}),m(i+Se.core)}else if(t==="moon"){u(i,Ne.lift+.1,420,150,.7,[[.05,.3],[Ne.lift+.08,1e-4]],{bend:1});for(let S=0;S<16;S++){let P=i+.15+Math.pow(S/16,.8)*(Ne.lift-.15);u(P,.03,900+S*60,500,2,[[.002,.05+.012*S],[.028,1e-4]],{pan:.3})}let d=Ne.aim-Ne.lift;u(i+Ne.lift,d,1500,6400,5,[[.1,.16],[d*.55,.2],[d-.02,1e-4]],{bend:.9}),h(i+Ne.lift,d,62,92,[[d*.6,.3],[d,1e-4]],{bend:1});for(let[S,P]of[[2489,.05],[3729,.036],[6271,.02]])h(i+Ne.lift+.34,.9,S,S*1.004,[[.03,P],[.86,1e-4]]);u(i+Ne.turn+.1,.46,800,380,1.2,[[.22,.26],[.45,1e-4]],{pan:.4}),h(i+Ne.aim,.07,1800,1500,[[.002,.1],[.06,1e-4]],{type:"triangle"});let y=i+Ne.loose,v=Ne.hit-Ne.loose;p(y,1.25,116,27,1.1),f(y+.02,1.1,.1,1.3),u(y+.03,v,420,2700,.7,[[.05,.55],[v*.6,.5],[v-.05,.95],[v-.02,1e-4]],{bend:1}),[[.72,.6],[.9,-.6]].forEach(([S,P])=>{u(y+S-.05,.24,1500,380,1,[[.05,.9],[.23,1e-4]],{pan:P}),h(y+S-.02,.18,96,44,[[.01,.5],[.17,1e-4]])});let _=i+Ne.hit;for(let[S,P]of[[1864.7,.16],[2793.8,.1],[4186,.07],[6644,.04]])h(_,1.3,S,S*.999,[[.002,P],[1.25,1e-4]]);h(_,.3,70,38,[[.004,.7],[.28,1e-4]]);let T=(S,P,Z=0)=>{u(S,.07,2600,420,.8,[[.0015,P],[.025,P*.4],[.065,1e-4]],{pan:Z}),u(S+.005,.34,420,90,.7,[[.01,P*.9],[.32,1e-4]],{type:"lowpass",pan:Z}),h(S,.22,96,42,[[.003,P*.9],[.21,1e-4]])};ss.forEach((S,P)=>{T(i+S,.42+P*.15,P%2?.35:-.35);for(let Z=0;Z<3+P*3;Z++)u(i+S+.02+Math.random()*.12,.02,1500+Math.random()*2200,700,2,[[.001,.1+.05*P],[.018,1e-4]],{pan:Math.random()*1.4-.7})});let A=i+Ne.burst;p(A,1.3,104,22,2.4);for(let S=0;S<16;S++)T(A+Math.pow(Math.random(),1.6)*1.25,.16+.42*Math.random()*(1-S/22),Math.random()*1.6-.8);u(A,1.9,300,70,.6,[[.03,.8],[.7,.42],[1.85,1e-4]],{type:"lowpass"}),m(A+.06),u(A+.85,.8,500,1700,1,[[.42,.34],[.78,1e-4]],{pan:-.3}),u(A+1,.7,620,1500,1,[[.36,.3],[.68,1e-4]],{pan:.5})}else if(t==="water"){let d=Ye.still-Ye.flood;u(i+Ye.flood,d+.1,200,460,.5,[[d*.4,.3],[d*.75,.4],[d,.1],[d+.08,1e-4]],{type:"lowpass",bend:1}),u(i+.3,d-.2,900,1500,1.2,[[d*.5,.05],[d-.25,1e-4]]);for(let P=0;P<26;P++){let Z=i+.4+Math.random()*(d-.6),w=240+Math.random()*420;h(Z,.09,w,w*1.7,[[.01,.045],[.085,1e-4]],{pan:Math.random()*1.2-.6})}let y=i+Ye.drop;h(y,.1,720,1680,[[.003,.55],[.09,1e-4]],{bend:.8}),h(y+.012,.5,1244.5,1240,[[.004,.12],[.48,1e-4]]),h(y+.16,.07,980,1900,[[.003,.2],[.065,1e-4]],{bend:.8,pan:.2});for(let[P,Z]of[[622.3,.07],[932.3,.05],[1864.7,.025]])h(y+.02,1.6,P,P,[[.03,Z],[1.5,1e-4]]);let v=i+Ye.turn+.36;u(i+Ye.turn,.38,200,900,.8,[[.3,.34],[.37,1e-4]],{bend:1}),u(v,1.1,1700,120,.6,[[.02,.95],[.22,.42],[1.05,1e-4]],{type:"lowpass",bend:.3}),h(v,1.3,78,34,[[.02,.85],[1.25,1e-4]]);let _=Ye.arrive-Ye.turn-.36;h(v,_,55,55,[[.5,.2],[_*.7,.26],[_,1e-4]]),u(v,_,170,240,.8,[[.4,.34],[_*.6,.22],[_,1e-4]],{type:"lowpass"});for(let P=0;P<46;P++){let Z=v+.05+Math.pow(Math.random(),1.4)*2.6,w=240+Math.random()*620,R=.04+Math.random()*.05;h(Z,R,w,w*1.8,[[.006,.1*(1-(Z-v)*.28)],[R,1e-4]],{pan:Math.random()*1.4-.7})}let T=i+Ye.pass+.55;u(T,1.3,150,330,.9,[[.55,.62],[1.25,1e-4]],{type:"lowpass",pan:-.4}),u(T+.45,1.1,260,170,1,[[.35,.45],[1.05,1e-4]],{type:"lowpass",pan:.5}),h(T+.1,1.4,92,61,[[.5,.26],[1.35,1e-4]]);let A=i+Ye.gather-.75,S=Ye.arrive-Ye.gather+1.85;for(let[P,Z,w]of[[110,.13,0],[164.8,.11,.25],[220,.1,.6],[277.2,.07,1],[329.6,.07,1.4],[493.9,.045,1.8],[659.3,.035,2.1]])for(let R of[-1,1])h(A+w,S-w,P*(1+R*.0025),P*(1+R*.0025),[[.7,Z*.5],[(S-w)*.62,Z],[S-w,1e-4]],{pan:R*.55,type:P<300?"triangle":"sine"});for(let P=0;P<46;P++){let Z=Math.pow(Math.random(),.6),w=A+.4+Z*2.1,R=[1318.5,1760,2217.5,2637,3520][Math.random()*5|0];h(w,.34,R,R,[[.01,.008+.018*Z],[.32,1e-4]],{pan:Math.random()*1.8-.9})}h(i+Ye.gather+1.6,1.4,88,55,[[.05,.42],[1.3,1e-4]])}else if(t==="eye"){u(i,_e.cut,320,4200,.8,[[_e.cut*.5,.22],[_e.cut-.02,1.15],[_e.cut,1e-4]],{bend:1}),h(i,_e.cut,44,130,[[_e.cut-.03,.7],[_e.cut,1e-4]],{bend:1}),u(i+_e.cut+.08,_e.dive-_e.cut,340,480,1.4,[[.5,.055],[1.2,.045],[_e.dive-_e.cut,1e-4]]),h(i+_e.open,.04,420,300,[[.003,.05],[.036,1e-4]]),h(i+_e.open+.083,.05,380,250,[[.003,.08],[.045,1e-4]]);let d=i+_e.open+.166;h(d,1.1,74,33,[[.006,.95],[1.05,1e-4]]),f(d,.75,0,1.6),u(d,.5,900,260,.6,[[.01,.5],[.48,1e-4]],{type:"lowpass"});for(let[T,A]of[[1760,.045],[2637,.035],[3951,.02]])h(i+_e.glint,.8,T,T*1.002,[[.1,A],[.78,1e-4]],{pan:.2});let y=i+_e.snap,v=_e.lock-_e.snap;u(y-.1,.1,700,6200,1.2,[[.09,.55],[.1,1e-4]],{bend:1}),u(y,.14,7600,1500,.7,[[.002,1],[.13,1e-4]]),p(y,.95,128,30,1);for(let[T,A]of[[3322,.06],[4978,.045]])h(y,.9,T,T*1.01,[[.004,A],[.85,1e-4]]);for(let[T,A]of[[55,.3],[82.4,.2],[110,.14],[164.8,.08]])for(let S of[-1,1])h(y+.12,v-.12,T*(1+S*.004),T*1.12*(1+S*.004),[[.3,A*.45],[v-.2,A],[v-.12,1e-4]],{pan:S*.5,type:"sawtooth",bend:1});u(y+.15,v-.15,500,2300,.9,[[.35,.2],[v-.22,.55],[v-.15,1e-4]],{bend:1});for(let T=0;T<30;T++)u(y+.2+Math.random()*(v-.3),.05,900+Math.random()*1900,600,1.6,[[.004,.05+.1*Math.random()],[.046,1e-4]],{pan:Math.random()*1.2-.1});for(let T=0;T<6;T++)h(y+.22+T*.11,.5,[659.3,740,880,987.8,1108.7,1318.5][T],[659.3,740,880,987.8,1108.7,1318.5][T],[[.02,.05],[.48,1e-4]],{pan:T%2?.4:-.4});let _=i+_e.lock;f(_,1,0,1.9),p(_,1,112,27,1.1),h(_,.05,1500,900,[[.002,.3],[.045,1e-4]],{type:"square"}),x(i+_e.dive,i+_e.inside+.36,.95),m(i+_e.inside+.34)}else{u(i,ye.still+.06,260,1900,.8,[[ye.still-.04,.42],[ye.still+.05,1e-4]],{bend:1}),h(i+ye.still,.5,64,36,[[.006,.6],[.45,1e-4]]),u(i+ye.still,1.24,130,520,.8,[[.7,.34],[ye.blade-ye.still-.06,.6],[ye.blade-ye.still-.02,1e-4]],{bend:1}),h(i+ye.still,ye.blade-ye.still,33,58,[[.9,.42],[ye.blade-ye.still-.02,1e-4]],{bend:1}),u(i+ye.close+.03,.26,2200,6400,6,[[.03,.16],[.22,.22],[.26,1e-4]],{bend:1});for(let[d,y]of[[2140,.05],[3420,.035],[5230,.02]])h(i+ye.close+.05,.5,d,d*1.01,[[.02,y],[.36,1e-4]]);f(i+ye.blade+.02,1.25,.2,1.9),h(i+ye.blade,.3,130,44,[[.004,.7],[.28,1e-4]]),p(i+ye.wide,1.2,104,25,1.7),u(i+ye.wide,.72,2600,240,.5,[[.01,.8],[.25,.42],[.7,1e-4]],{bend:.8}),u(i+ye.wide+.1,1.1,480,1500,.6,[[.3,.3],[.8,.16],[1.05,1e-4]]);for(let d=0;d<40;d++){let y=i+ye.wide+.1+Math.random()*1.1;u(y,.03,2600+Math.random()*3e3,1600,2,[[.002,.05+.14*Math.random()],[.028,1e-4]],{pan:Math.random()*1.6-.8})}x(i+ye.rise,i+ye.form+.02,.85),m(i+ye.burst)}}function Bd(n){try{zi=zi||new(window.AudioContext||window.webkitAudioContext),zi.resume()}catch{return}su();let e=zi.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=5,e.attack.value=.003,e.release.value=.18,Ds=zi.createGain(),Ds.gain.value=Ky,e.connect(Ds),Ds.connect(zi.destination),iu(zi,e,n,zi.currentTime+.02)}function su(n){if(Ds){let e=Ds;Ds=null,e.gain.setTargetAtTime(0,zi.currentTime,n?.06:.01),setTimeout(()=>e.disconnect(),500)}}var jy=`
.leaving .ui,.leaving #song,.leaving #star,.expanding #tone{opacity:0!important;transition:opacity .16s!important}
#gate{position:fixed;inset:0;width:100%;height:100%;z-index:50;display:none;background:#05080d}#gate.on{display:block}`,ru=["gate","expand","storm","moon","water","eye"],Hd="ronin.ways";function Vd({send:n,snap:e,still:t,expand:i,warm:s}){let r=document.createElement("style");r.textContent=jy,document.head.append(r);let a=Rd(i),o="/",l=o,c=!1,u=!1,h="",f="",p="",g=[];try{g=JSON.parse(localStorage.getItem(Hd)||"[]").filter(T=>ru.includes(T))}catch{}let x=()=>{try{localStorage.setItem(Hd,JSON.stringify(g))}catch{}};function m(){if(!g.length){g=[...ru];for(let T=g.length-1;T>0;T--){let A=Math.random()*(T+1)|0;[g[T],g[A]]=[g[A],g[T]]}g[0]===p&&g.push(g.shift())}return g[0]}let d=()=>{u||(u=!0,n({type:"asfaOpen",path:l}))};function y(T){t||c||(h=ru.includes(T)?T:h||m(),f!==h&&(f||a.prepare(),f=h,h!=="gate"&&(i.pick(h),s())))}function v(T=o,A){if(c)return;l=T,l===o?y(A):f||y(),c=!0,u=!1;let S=t||l!==o?"gate":h,P=S==="gate"&&!t?e():null;document.body.classList.add("leaving"),document.body.classList.toggle("expanding",S!=="gate"),n({type:"asfaLoad",path:l===o&&!t?"/?in=expand":l}),l===o&&(p=S,g[0]===S?g.shift():g=g.filter(Z=>Z!==S),x(),h=""),t?d():(Bd(S),S==="gate"?a.play(P,d,l===o):i.pick(S).play(d))}addEventListener("pointerdown",()=>{c&&!u&&(su(!0),d())},!0);function _(){c=!1,a.clear(),i.clear(),document.body.classList.remove("leaving","expanding"),setTimeout(()=>y(),1200)}return{enter:v,back:_,sound:iu,warm:y,gate:a,film:i,T:Ze,get way(){return p},get next(){return h}}}var Jy=`
#morn{margin-top:1.15em;max-width:min(30vw,440px);text-shadow:0 1px 10px rgba(5,10,14,.95),0 0 3px rgba(5,10,14,.6)}#morn[hidden]{display:none}
#morn h2{font:400 clamp(19px,1.45vw,25px)/1.2 Yuji,serif;margin:0 0 .3em}#morn ul{list-style:none;margin:0;padding:0}
#morn button{all:unset;box-sizing:border-box;cursor:pointer;display:block;width:100%;padding:.28em 0 .28em .85em;position:relative;font-size:clamp(14.5px,1.08vw,18.5px);line-height:1.35}
#morn button::before{content:'';position:absolute;left:0;top:.45em;bottom:.45em;width:3px;background:#f3eee2;opacity:.55;clip-path:polygon(30% 0,100% 6%,70% 100%,0 92%)}#morn .hot::before{background:#e5383b;opacity:1}
#morn span{display:block;opacity:.82;font-size:.92em}#morn button:hover::before,#morn button:focus-visible::before{background:#e5383b;opacity:1}#morn button:hover b{color:#fff}#morn b{font-weight:500}
#morn button:focus-visible{outline:2px solid #f3eee2;outline-offset:2px}
#morn.in li{animation:morn .7s cubic-bezier(.2,.7,.2,1) both;animation-delay:calc(var(--n)*.13s + .3s)}@keyframes morn{from{opacity:0;transform:translateX(-18px)}}
@media (max-aspect-ratio:1/1){#home header{position:relative}#morn{position:absolute;top:36vh;margin:0;width:62vw;max-width:none}.mornon #menu{margin-top:19vh}}
@media (min-aspect-ratio:2/1){#home header{position:relative}#morn{position:absolute;left:18.4vw;top:.25em;margin:0;width:16.4vw;max-width:none}#morn h2{font-size:clamp(22px,1.25vw,34px)}}
@media (min-aspect-ratio:1/1) and (max-aspect-ratio:2/1){.mornon #today3 span{-webkit-line-clamp:1}#morn{margin-top:.5em}#morn h2{position:absolute;clip-path:inset(50%)}#morn button{padding:.08em 0 .08em .85em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#morn button::before{top:.25em;bottom:.25em}#morn span{display:inline;margin-left:.5em}}`,Gd=[5,12];function Wd({open:n}){let e=document.createElement("style");e.textContent=Jy,document.head.append(e);let t=document.getElementById("morn"),i=t.querySelector("ul"),s=null,r="",a=!1;function o(){let l=new Date().getHours(),c=new Date,u=`${c.getFullYear()}-${String(c.getMonth()+1).padStart(2,"0")}-${String(c.getDate()).padStart(2,"0")}`,h=!!s?.lines?.length&&(a||s.date===u&&l>=Gd[0]&&l<Gd[1]),f=!t.hidden;if(t.hidden=!h,document.body.classList.toggle("mornon",h),!h)return;let p=JSON.stringify(s.lines);p!==r&&(r=p,i.innerHTML="",s.lines.slice(0,3).forEach((g,x)=>{let m=document.createElement("li"),d=document.createElement("button"),y=document.createElement("b");if(m.style.setProperty("--n",x),y.textContent=g.t,d.append(y),g.d){let v=document.createElement("span");v.textContent=g.d,d.append(v)}g.hot&&(d.className="hot"),d.onclick=()=>n(/^\/(?!\/)/.test(g.page||"")?g.page:"/"),m.append(d),i.append(m)})),f||(t.classList.remove("in"),t.offsetWidth,t.classList.add("in"))}return setInterval(o,3e4),{receive(l){s=l,o()},preview(){a=!0,o()},get on(){return!t.hidden}}}function qd(n){let e=Cd(n),{birth:t,mind:i}=e,s=Pd(),r={...n,birth:t,mind:i,bolts:s,expand:e},a={expand:e,storm:lo(Ld(r)),moon:lo(Ud(r)),water:lo(Od(r)),eye:lo(kd(r))},o=e;return{films:a,mind:i,names:Object.keys(a),pick(l){return o=a[l]||e,this},get film(){return o},get name(){return Object.keys(a).find(l=>a[l]===o)},get X(){return o.X},camera(){o.camera()},tick(l){o.tick(l)},render(l,c){o.render(l,c)},top(l,c){o.top(l,c)},impact:()=>o.impact(),play(l){o.play(l)},seek(l){o.seek(l)},clear(){o.clear()},prepare(l,c){o.prepare(l,c)},pace:()=>o.pace(),free(){o.free()},get t(){return o.t},get active(){return o.active},get solo(){return!!o.solo},get rest(){return o.rest}}}var nt=n=>document.querySelector(n),Mt=(n,e,t)=>Math.min(t,Math.max(e,n)),Qy=n=>1-Math.pow(1-n,4),vi=n=>{try{window.webkit.messageHandlers.ronin.postMessage(n)}catch{window.__sent=(window.__sent||[]).concat(n)}};window.addEventListener("error",n=>vi({type:"log",msg:"error: "+n.message}));window.addEventListener("unhandledrejection",n=>vi({type:"log",msg:"reject: "+n.reason}));var ls=matchMedia("(prefers-reduced-motion: reduce)").matches,Nt=new Ms({canvas:nt("#scene"),antialias:!1,powerPreference:"high-performance"});Nt.toneMapping=si;Nt.outputColorSpace=Xn;var Bi=new hn,pt=new Pt(45,1.6,.05,700);ve.uNoise.value=qf();var hp=new vt,yo=Oa(),Mn=jf(),pu=Kf(),mo=hd(),ei=fd(),Za=ud();hp.add(yo,Mn,pu);var ot=Qf(Bi,pt,{p:new C(1.12,gn(1.12,3.35)+1.5,3.35),q:new dt().setFromEuler(new ri(.06,-.5,.2,"ZYX"))},{ron:Mn,tor:yo}),bu=ot.me,as=rd(Bi,pt,vi),fp,$a=nd();Bi.add($a,od(),$c(52e3,30,5.1,-16,1.25,.42,.98,.0085,4,11),$c(3e4,120,-13,-56,1.35,.7,1.5,.035,2,23),ad(900,36,3.4,-22,1.15,31),fp=ld(300,32,47),dd(),cd(150),pd(),md(),mo,ei,Za,hp);var Jn=new Rt(4,4,{type:sn,samples:4}),mu=new Rt(4,4,{type:sn,depthBuffer:!1}),bo=()=>new Rt(4,4,{type:sn,depthBuffer:!1}),Fi=bo(),vu=bo(),vo=bo(),gu=bo(),xu=bo(),e2="varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",il=(n,e)=>new Cn(new Je({uniforms:e,vertexShader:e2,fragmentShader:n,depthTest:!1,depthWrite:!1})),uo=il(`uniform sampler2D t; uniform vec2 px,uL; uniform float uAs; varying vec2 v; void main(){ vec3 c=vec3(0.); float sky=0.; for(int i=0;i<4;i++){ vec2 o=vec2(i<2?-1.:1.,mod(float(i),2.)<.5?-1.:1.)*px; vec4 s=texture2D(t,v+o); float l=dot(s.rgb,vec3(.3,.6,.1)); c+=s.rgb*smoothstep(.62,1.5,l); sky+=step(.995,s.a)*min(l,2.5); }
  vec2 d=(v-uL)*vec2(uAs,1.); gl_FragColor=vec4(c*.25,sky*.25*exp(-dot(d,d)*11.)); }`,{t:{value:null},px:{value:new be},uL:{value:new be},uAs:{value:1.6}}),ho=il("uniform sampler2D t; uniform vec2 d; varying vec2 v; void main(){ vec4 c=texture2D(t,v)*.20; c+=(texture2D(t,v+d*1.4)+texture2D(t,v-d*1.4))*.165; c+=(texture2D(t,v+d*3.3)+texture2D(t,v-d*3.3))*.125; c+=(texture2D(t,v+d*5.2)+texture2D(t,v-d*5.2))*.075; c+=(texture2D(t,v+d*7.1)+texture2D(t,v-d*7.1))*.035; gl_FragColor=c; }",{t:{value:null},d:{value:new be}}),ou=il(`uniform sampler2D t; uniform vec2 uL; varying vec2 v; float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);} void main(){ vec2 d=(uL-v)/26.; vec2 p=v+d*h(v*700.); float a=0.,w=1.; for(int i=0;i<26;i++){ a+=texture2D(t,p).a*w; w*=.955; p+=d; } gl_FragColor=vec4(a/14.); }`,{t:{value:null},uL:{value:new be}}),Ka={on:!0};var t2=`uniform sampler2D tDiffuse,tB1,tB2,tSh; uniform vec3 uSh; uniform vec2 uDof; uniform float uT,uFade,uExp,uWet,uHz,uAs; uniform vec3 uTint; uniform vec2 uRon; uniform float uImp; uniform vec4 uCutL,uCutS,uCutC; uniform vec2 uRes; uniform sampler2D tVid,tK,tPl; uniform float uVid,uVa; varying vec2 v;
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
  c+=(h(v*900.+fract(uT))-.5)*.022; gl_FragColor=vec4(c*uFade,1.); }`,Oi=il(t2,{tDiffuse:{value:null},tB1:{value:null},tB2:{value:null},tSh:{value:null},uSh:{value:new C},uDof:{value:new be},uT:{value:0},uFade:{value:1},uExp:{value:1.55},uWet:{value:0},uHz:{value:0},uTint:{value:new C(1,1,1)},uAs:{value:1.6},uRon:{value:new be(-9,-9)},uImp:{value:0},uCutL:{value:new et},uCutS:{value:new et},uCutC:{value:new et},tVid:{value:null},tK:{value:null},tPl:{value:null},uVid:{value:0},uVa:{value:1.54},uRes:{value:new be(1,1)}}),Lr=1.3,tn=0,Kt=0;function go(){if(tn=innerWidth,Kt=innerHeight,!tn||!Kt)return;let n=Math.min(devicePixelRatio||1,Lr);Nt.setPixelRatio(n),Nt.setSize(tn,Kt,!1);let e=Math.round(tn*n),t=Math.round(Kt*n);Jn.setSize(e,t),mu.setSize(e,t);for(let i of[Fi,vu,xu])i.setSize(e>>2,t>>2);for(let i of[vo,gu])i.setSize(e>>3,t>>3);pt.aspect=tn/Kt,pt.fov=dp=tn/Kt<1.5?49:45,pt.updateProjectionMatrix()}addEventListener("resize",()=>{go(),rl()});var yn=qd({scene:Bi,cam:pt,renderer:Nt,ron:Mn,kat:bu,lil:fp,tor:yo,stars:as.group}),sl=!1,dp=45,mi={apps:[],menu:[],games:[],insets:{}},Vt=[],ki=null,wn="home",_n=0;var Fn=0,Eu=0,Su=0,Xa=0,Ya=0,Us=1,pi=20,Ir=!1,pp=30,yu=0,_o=-1,Xd=new C(0,1.42,6),mp=n=>mi.apps.find(e=>e.id===n),Tu={rain:0,snow:0,cloud:0,temp:12,thunder:!1},_u={lat:51.51,lon:-.13},Qn=null;function vp(n,e,t){let i=Math.PI/180,s=n/864e5+24405875e-1-2451545,r=(280.46+.9856474*s)%360,a=(357.528+.9856003*s)%360*i,o=(r+1.915*Math.sin(a)+.02*Math.sin(2*a))*i,l=(23.439-4e-7*s)*i,c=Math.asin(Math.sin(l)*Math.sin(o)),u=Math.atan2(Math.cos(l)*Math.sin(o),Math.cos(o))/i,h=((280.46061837+360.98564736629*s+t-u)%360+540)%360-180;return{h:Math.asin(Math.sin(e*i)*Math.sin(c)+Math.cos(e*i)*Math.cos(c)*Math.cos(h*i))/i,rising:h<0}}var On=n=>new He(n),Yd={night:{moon:16771528,glow:9413542,mist:4939880,zen:726300,ink:857369,amb:[1,1,1],exp:1.55,clk:8327705},dusk:{moon:16759180,glow:11108492,mist:5068404,zen:1186360,ink:1053471,amb:[1.05,.98,1.12],exp:1.5,clk:3803670},sunset:{moon:16725776,glow:15764050,mist:8410730,zen:2763864,ink:1839642,amb:[1.5,1,.84],exp:1.22,clk:3998984},dawn:{moon:16741444,glow:15902864,mist:8159894,zen:2837108,ink:1579039,amb:[1.4,1.12,1.02],exp:1.22,clk:4852240},gold:{moon:16760937,glow:15646860,mist:9407628,zen:3498122,ink:2104346,amb:[1.9,1.55,1.12],exp:1.15,clk:7147528},day:{moon:16770992,glow:11848914,mist:7773356,zen:1923718,ink:1845803,amb:[2.1,2.05,1.75],exp:1.02,clk:9049618}},mt={moon:On(16771528),glow:On(9413542),mist:On(4939880),zen:On(726300),ink:On(857369),amb:new He(1,1,1),clk:On(8327705),exp:1.55,sun:0,day:0,warm:0,y:.262,tint:new C(1,1,1),frost:0,heat:0,wet:0},Zd=[[0,.4,9313554,12076570,0,13220004,14207928,[1,1,1]],[0,.3,9313554,12076570,0,14857917,15847378,[1,1,.98]],[1,.55,15909836,16770278,.55,15243947,16503768,[.94,1.08,.9]],[1,1,15774656,16769252,1,15110052,16569562,[.8,1.16,.72]],[0,.22,5208620,8824900,1,3099174,6257728,[.72,1.22,.6]],[0,.2,5208620,8824900,1,2506783,5139510,[.7,1.2,.58]],[0,.2,5208620,8824900,1,2374686,4875827,[.78,1.16,.6]],[0,.24,5929516,10135620,1,2901024,6254132,[.92,1.1,.66]],[0,.55,10703386,13208106,1,6244896,9071148,[1.08,1.02,.74]],[0,1,9378320,13652506,1,6167056,10239768,[1.16,.98,.74]],[0,1,9376272,12859924,.8,5772302,9384472,[1.1,.97,.82]],[0,.55,9313554,12076570,0,9180944,12076570,[1,1,1]]];function gp(n){let e=n/864e5+24405875e-1-2451545,t=Math.PI/180,i=(357.528+.9856003*e)*t,s=280.46+.9856474*e+1.915*Math.sin(i)+.02*Math.sin(2*i),r=(134.963+13.064993*e)*t,a=(297.85+12.190749*e)*t,l=((218.316+13.176396*e+6.289*Math.sin(r)+1.274*Math.sin(2*a-r)+.658*Math.sin(2*a)-.186*Math.sin(i)+.214*Math.sin(2*r)-s)%360+360)%360;return{angle:l,lit:(1-Math.cos(l*t))/2}}var xp=!1,ja=6,fi=-1,xo=1,Ns=null;function n2(){let n=new Date,e=Qn?.month!=null?Qn.month+.5:n.getMonth()+(n.getDate()-1)/31,t=Math.floor(e+12-.5)%12,i=(t+1)%12,s=(e+12-.5)%1,r=Zd[t],a=Zd[i],o=h=>r[h]+(a[h]-r[h])*s,l=(h,f)=>h.copy(On(r[f])).lerp(On(a[f]),s),c=s<.5?r[0]:a[0],u=s<.5?r:a;return Sr.uPet.value=c,Sr.uMuch.value=o(1),Sr.cA.value.copy(On(u[2])),Sr.cB.value.copy(On(u[3])),oo.uLeaf.value=o(4),l(oo.cL1.value,5),l(oo.cL2.value,6),ve.uGreen.value.set(...[0,1,2].map(h=>r[7][h]+(a[7][h]-r[7][h])*s)),e}function i2(n){let e=di?.wx||Tu,t=1-mt.day,i=1-Mt(e.rain*3+e.snow*3,0,1),s=n2(),r=Mt((e.temp-11)/5,0,1)*Mt((s-4.4)/.8,0,1)*Mt((8.4-s)/.8,0,1);mo.material.uniforms.uAmt.value+=(r*i*(1-mt.sun)-mo.material.uniforms.uAmt.value)*(1-Math.exp(-n*.6)),mo.visible=mo.material.uniforms.uAmt.value>.01;let a=ei.material.uniforms;if(fi<0)ja-=n,ja<0&&(mt.sun>.5&&i>.7&&!ot.active&&(fi=0,xo=Math.random()<.7?1:-1,a.uDir.value=xo,ei.userData={y:8.5+Math.random()*5,z:-34-Math.random()*16,v:4.6+Math.random()*1.4}),ja=(di?.low?16:45)+Math.random()*(di?.low?20:60));else{fi+=n;let u=ei.userData,h=-44+fi*u.v;a.uAt.value.set(Fn+h*xo,u.y+h*.035+Math.sin(fi*.5)*.35,u.z),a.uSz.value=1.05,ei.visible=!0,h>46&&(fi=-1,ei.visible=!1)}let o=new C(Mn.position.x,Mn.position.y+2.1,Mn.position.z);pt.updateMatrixWorld(),o.project(pt),Ns=[(o.x+1)/2*tn,(1-o.y)/2*Kt],Oi.material.uniforms.uRon.value.set((o.x+1)/2,(o.y+1)/2+.012);let l=(Eu+1)/2*tn-Ns[0],c=(Su+1)/2*Kt-Ns[1];Mn.userData.update(n,{away:!ot.active&&(Qn?.away??xp),wet:e.rain>.05||e.snow>.05,near:ot.active||Mu>0&&pi-Mu<4&&!document.body.classList.contains("open"),lx:ot.active?0:Mt(l/tn*1.5,-.75,.75),ly:ot.active?0:Mt(c/Kt*.5,-.22,.16),lamp:Mt(1-mt.day*1.6,0,1)*(1-mt.warm*.35)})}var Mu=-99,$d=!1,bn={x:0,z:0,s:0,ok:!1},fo=new C;function s2(n,e){if(wn!=="home"||document.body.classList.contains("open"))return;if(fo.set(n/tn*2-1,1-e/Kt*2,.5).unproject(pt).sub(pt.position).normalize(),fo.y>-.03){bn.ok=!1;return}let t=.3,i=0,s=0;for(let r=0;r<3;r++){let a=(t-pt.position.y)/fo.y;i=pt.position.x+fo.x*a,s=pt.position.z+fo.z*a,t=gn(i,s)+.35}if(pt.position.z-s>22){bn.ok=!1;return}bn.ok&&(bn.s=Math.min(1,bn.s+Math.hypot(i-bn.x,s-bn.z)*.55)),bn.x=i,bn.z=s,bn.ok=!0}var yp=(n,e)=>Ns&&wn==="home"&&!document.body.classList.contains("open")&&Math.abs(n-Ns[0])<Kt*.045&&Math.abs(e-Ns[1])<Kt*.07,di=null,Kd=!0;function Mo(){let n=Qn?.sun!=null?{h:Qn.sun,rising:!!Qn.rising}:vp(Date.now(),_u.lat,_u.lon),e=n.rising?"dawn":"sunset",t=[[-11,"night"],[-5,"dusk"],[-.5,e],[3,e],[7,"gold"],[11,"day"]],i=0;for(;i<t.length-1&&n.h>t[i+1][0];)i++;let s=Yd[t[i][1]],r=Yd[(t[i+1]||t[i])[1]],a=i<t.length-1?Mt((n.h-t[i][0])/(t[i+1][0]-t[i][0]),0,1):0,o={sun:n.h>-4?1:0,exp:s.exp+(r.exp-s.exp)*a,day:Mt((n.h-2)/8,0,1),warm:Mt((n.h+7)/5,0,1)*Mt((11-n.h)/6,0,1),low:n.h>-3&&n.h<7},l=Qn?.phase!=null?{angle:Qn.phase,lit:(1-Math.cos(Qn.phase*Math.PI/180))/2}:gp(Date.now());ve.uPhase.value.set(-Math.cos(l.angle*Math.PI/180),Math.sin(l.angle*Math.PI/180)),ve.uLit.value=.3+.7*l.lit;for(let g of["moon","glow","mist","zen","ink","clk"])o[g]=On(s[g]).lerp(On(r[g]),a);o.amb=new He(...s.amb).lerp(new He(...r.amb),a);let c=[[-11,.262],[-4.01,-.17],[-4,-.17],[-.8,.035],[4,.125],[10,.25],[30,.285]],u=0;for(;u<c.length-2&&n.h>c[u+1][0];)u++;o.y=c[u][1]+(c[u+1][1]-c[u][1])*Mt((n.h-c[u][0])/(c[u+1][0]-c[u][0]),0,1);let h=Qn?.wx||Tu,f=window.__fightClear?{...h,rain:0,snow:0,cloud:.3,thunder:!1}:h,p=g=>{let x=g.r*.3+g.g*.55+g.b*.15;return g.lerp(new He(x*.93,x*1,x*1.06),Mt(f.cloud,0,1)*(.3+.25*o.day)+.15*f.rain)};for(let g of["glow","mist","zen"])p(o[g]);o.zen.lerp(o.mist,f.cloud*.35*o.day),o.exp*=1-.12*f.rain*(.4+.6*o.day)-.05*f.cloud*o.day,o.amb.multiplyScalar(1-.16*f.cloud*o.day-.12*f.rain*o.day),o.frost=Mt((3.5-f.temp)/4,0,1),o.heat=Mt((f.temp-23)/8,0,1),o.wet=Mt(f.rain*1.15,0,1),o.tint=new C(1+.07*o.heat-.05*o.frost,1+.015*o.heat,1-.1*o.heat+.06*o.frost),o.wx=f,di=o}var au=0,lu=0,jd=!1;function r2(n){!!window.__fightClear!==jd&&(jd=!!window.__fightClear,Mo()),di||Mo();let e=Kd?1:1-Math.exp(-n*.9);Kd=!1;for(let s of["moon","glow","mist","zen","ink","clk","amb"])mt[s].lerp(di[s],e);for(let s of["exp","sun","day","warm","frost","heat","wet"])mt[s]+=(di[s]-mt[s])*e;mt.y+=(di.y-mt.y)*e,mt.tint.lerp(di.tint,e),ve.cMoon.value.copy(mt.moon),ve.cGlow.value.copy(mt.glow),ve.cMist.value.copy(mt.mist),ve.cZen.value.copy(mt.zen),ve.cInk.value.copy(mt.ink),ve.cClk.value.copy(mt.clk),ve.uAmb.value.copy(mt.amb),ve.uSun.value=mt.sun,ve.uDay.value=mt.day,ve.uWarm.value=mt.warm,ve.uFrost.value=mt.frost,ve.uHeat.value=mt.heat,ve.uMoon.value.set(.118,mt.y,-1).normalize();let t=di.wx;ve.uRain.value+=(t.rain-ve.uRain.value)*e,ve.uSnow.value+=(t.snow-ve.uSnow.value)*e,ve.uCloud.value+=(t.cloud-ve.uCloud.value)*e,t.thunder&&!ls?(pi>au&&(au&&(lu=1),au=pi+5+Math.random()*13),lu*=Math.exp(-n*5),ve.uFlash.value=lu*(.55+.45*Math.sin(pi*47))):ve.uFlash.value=0,ve.uFlash.value+=ot.flash;let i=Oi.material.uniforms;i.uExp.value=mt.exp*(1-.24*ot.dim),i.uWet.value=mt.wet,i.uHz.value=mt.heat,i.uTint.value.copy(mt.tint),i.uAs.value=pt.aspect}setInterval(Mo,2e4);var o2=n=>{if(!Vt.length)return Ba;let e=Mt(Math.floor(n),0,Vt.length-1),t=Math.min(e+1,Vt.length-1);return Vt[e].x+(Vt[t].x-Vt[e].x)*(n-e)};function wo(n){let e=ot.tick(n);as.tick(n,pi,ot.active),n*=e,ot.world(n),Za.visible=ot.age>=0,Za.material.uniforms.uAge.value=ot.age,Za.material.uniforms.uFrom.value.copy(ot.from),ot.hits===1&&!$d&&fi<0&&mt.sun>.5&&ve.uRain.value<.1&&(xo=1,ei.material.uniforms.uDir.value=1,ei.userData={y:9.5,z:-40,v:10},fi=1.1),$d=ot.hits>0,Oi.material.uniforms.uImp.value=ot.impact>2?3+mt.day:ot.impact;{let u=Oi.material.uniforms;u.uCutL.value.copy(ot.L),u.uCutS.value.copy(ot.S),u.uCutC.value.copy(ot.C),u.uRes.value.set(innerWidth,innerHeight)}yn.tick(n),yn.active&&(Oi.material.uniforms.uImp.value=yn.impact()),pi+=n,ve.uTime.value=pi,Oi.material.uniforms.uT.value=pi,r2(n),bn.s*=Math.exp(-n*1.5);let t=ve.uPtr.value,i=1-Math.exp(-n*14);t.x+=(bn.x-t.x)*i,t.y+=(bn.z-t.y)*i,t.z=ls?0:bn.s;let s=1-Math.exp(-n*3.2);{let u=ot.filmOn,h=u?Math.max(s,1-Math.exp(-n*4)):s;Xa+=((u?0:Eu)-Xa)*h,Ya+=((u?0:Su)-Ya)*h}let r=wn==="games"?o2(_n)-1.25:0;Fn+=(r-Fn)*(1-Math.exp(-n*(wn==="games"&&Fn>Ba-4?5.5:2.6))),Math.abs(r-Fn)<5e-4&&(Fn=r),Us<1&&(Us=Math.min(1,Us+n/3.4));let a=Qy(Us),o=Mt(Fn/8,0,1),l=Xd.z-o*.35;pt.position.set(Fn+Xa*.16+(1-a)*.95,Xd.y+Ya*-.07+(1-a)*.35+Math.sin(pi*.35)*.012,l-(1-a)*1.75),ot.active&&pt.position.add(ot.camOff),pt.rotation.set(Lf.degToRad(5.6+(1-a)*7)-Ya*.012+o*.03,-Xa*.022,(1-a)*.05,"YXZ");{let u=ot.zoom;if(ve.uZoom.value=window.__noclock?1:u,u>0){let f=ot.look.clone().sub(pt.position);pt.rotation.x+=(Math.atan2(f.y,Math.hypot(f.x,f.z))-pt.rotation.x)*u,pt.rotation.y+=(Math.atan2(-f.x,-f.z)-pt.rotation.y)*u}let h=dp*(1-(window.__zk||.6)*u);Math.abs(pt.fov-h)>1e-4&&(pt.fov=h,pt.updateProjectionMatrix())}yn.camera(),ve.uCam.value.copy(pt.position),ve.uHillX.value=5+Fn*.86,ve.uLow.value=o;let c=ve.uHillX.value;yo.position.set(c-2.6,gn(c-2.6,-41)-.15,-41),yo.rotation.y=.34,Mn.position.set(c+2.7,gn(c+2.7,-37.5)+.25,-37.5),Mn.scale.setScalar(1.35),pu.position.set(c-11.2,gn(c-11.2,-42)-.2,-42),pu.scale.setScalar(1.16),i2(n),bu.visible=Fn<6&&ot.shown&&!window.__noclock,Mn.visible=!window.__noronin,a2(Ja?ot.hideRonin?0:ot.ronA:1),ki&&(ki.visible=Fn>2.5,ki.children.forEach((u,h)=>{let f=u.userData.u.uHot;f.value+=((wn==="games"&&(h===_o||_o<0&&h===Math.round(_n))?1:0)-f.value)*(1-Math.exp(-n*8))}))}var Jd=1,cu=[];function a2(n){if(n!==Jd){cu.length||Mn.traverse(e=>{if(e.isMesh&&!e.userData.lamp){let t=e.material;cu.push([e,t,e.renderOrder,{blending:t.blending,blendSrc:t.blendSrc,blendDst:t.blendDst,blendSrcAlpha:t.blendSrcAlpha,blendDstAlpha:t.blendDstAlpha}])}});for(let[e,t,i,s]of cu)if(e.layers.set(n>0?0:31),n>=1)Object.assign(t,s),e.renderOrder=i;else{let r=s.blendDst===Et;Object.assign(t,{blending:Bt,blendSrc:Uc,blendDst:r?Et:zc,blendSrcAlpha:Ss,blendDstAlpha:Et,blendAlpha:n}),e.renderOrder=Math.max(i,1)}Jd=n}}var uu=new C,Rr=null,Cr=null,Pr=null,Ja=!1,Qd=new He;function Dr(){let n=Oi.material.uniforms;Nt.setRenderTarget(Jn),yn.solo||Nt.render(Bi,pt);let e=yn.active?mu:Jn;if(yn.active&&yn.render(Jn,mu),Ka.on){uu.copy(ve.uMoon.value).multiplyScalar(300).add(pt.position).project(pt);let i=uu.x*.5+.5,s=uu.y*.5+.5,r=(c,u)=>{Nt.setRenderTarget(u),c.render(Nt)};uo.material.uniforms.t.value=e.texture,uo.material.uniforms.px.value.set(1/Jn.width,1/Jn.height),uo.material.uniforms.uL.value.set(i,s),uo.material.uniforms.uAs.value=pt.aspect,r(uo,Fi);let a=ho.material.uniforms;a.t.value=Fi.texture,a.d.value.set(1/Fi.width,0),r(ho,vu),a.t.value=vu.texture,a.d.value.set(0,1/Fi.height),r(ho,Fi),a.t.value=Fi.texture,a.d.value.set(1/vo.width,0),r(ho,vo),a.t.value=vo.texture,a.d.value.set(0,1/vo.height),r(ho,gu),ou.material.uniforms.t.value=Fi.texture,ou.material.uniforms.uL.value.set(i,s),r(ou,xu);let o=(mt.sun>.5?.2+.4*mt.warm:.13*ve.uLit.value)*(1-.85*ve.uCloud.value),l=ve.cMoon.value;n.uSh.value.set(l.r*o,l.g*o,l.b*o),n.uDof.value.set(.0085/pt.aspect,.0085),n.tB1.value=Fi.texture,n.tB2.value=gu.texture,n.tSh.value=xu.texture}else n.uSh.value.set(0,0,0),n.uDof.value.set(0,0),n.tB1.value=n.tB2.value=n.tSh.value=_p;ot.filmOn&&!Rr&&(Rr=new _a(ot.vid),Rr.colorSpace=Wt),Ja=!!(Rr&&Rr.version>2&&ot.filmOn),ot.texReady=Ja;let t=Ja?ot.filmA:0;if(n.uVid.value=t,t>0){Cr||(Cr=new Rt(Math.ceil(Jn.width/2),Math.ceil(Jn.height/2))),Cr.width!==Math.ceil(Jn.width/2)&&Cr.setSize(Math.ceil(Jn.width/2),Math.ceil(Jn.height/2));let i=ot.vid;i.videoWidth&&(n.uVa.value=i.videoWidth/i.videoHeight),$a.material.uniforms.uKOnly.value=1,Nt.getClearColor(Qd);let s=Nt.getClearAlpha();Nt.setClearColor(0,1),Nt.setRenderTarget(Cr),Nt.clear(),Nt.render($a,pt),Nt.setClearColor(Qd,s),$a.material.uniforms.uKOnly.value=0,n.tVid.value=Rr,n.tK.value=Cr.texture;let r=ot.plate;r&&(!Pr||Pr.image!==r)&&(Pr?.dispose(),Pr=new vn(r),Pr.colorSpace=Wt),n.tPl.value=Pr}n.tDiffuse.value=e.texture,Nt.setRenderTarget(null),Oi.render(Nt),yn.active&&yn.top(tn,Kt)}var _p=new es(new Uint8Array(4),1,1);_p.needsUpdate=!0;var Qa=0,el=0,hu=0,ep=1.3,Nn=[];window.__pace=Nn;function Mp(n){if(requestAnimationFrame(Mp),Nn.push(-n),Ir||!tn||Os.gate.busy||yn.rest)return;let e=yn.active?120:pp;if(n<hu-5)return;hu=Math.max(hu+1e3/e,n);let t=Math.min(.1,(n-yu)/1e3);yu=n;let i=performance.now();wo(t);let s=performance.now();Dr(),Nn.push(n,s-i,performance.now()-s),Nn.length>4e3&&(Nn.length=0),Qa++,n-el>2e3&&(window.__fps=Qa/(n-el)*1e3,Qa=0,el=n)}function Au(n,e,t,i){n.innerHTML="";let s=document.createElement("span");s.className="ink-stroke";let r=document.createElement("span");r.className="lbl",r.textContent=e;let a=r.cloneNode(!0);a.className="lbl over",a.ariaHidden="true",n.append(s,r,a),n._s=t}function Ru(n){let e=n.querySelector(".lbl");if(!e)return;let t=parseFloat(getComputedStyle(n).fontSize),i=Math.round(e.offsetWidth+t*1.7),s=Math.round(t*1.95),r=n.querySelector(".ink-stroke");r.style.cssText=`width:${i}px;height:${s}px;left:${-t*.75}px;top:${(n.offsetHeight-s)/2}px`,r.innerHTML=xd(i,s,n._s,n.classList.contains("red")?"#a8171b":"#f3eee2")}function rl(){document.querySelectorAll(".ink").forEach(Ru)}function Ni(n,e,t,i=""){let s=document.createElement("button");return s.className="ink "+i,Au(s,n,e),s.onclick=t,s}function l2(n,e){if(ls)return;let t=nt("#cut");t.style.setProperty("--x",n+"px"),t.style.setProperty("--y",e+"px"),t.classList.remove("go"),t.offsetWidth,t.classList.add("go")}function ol(n,e,t){l2(e??tn/2,t??Kt/2),setTimeout(()=>vi({type:"launch",id:n}),ls?0:170)}var Os=Vd({send:vi,still:ls,expand:yn,warm:()=>yn.prepare(wo,Dr),snap:()=>{Dr();let n=document.createElement("canvas"),e=Nt.domElement;return n.width=e.width,n.height=e.height,n.getContext("2d").drawImage(e,0,0),n}}),c2=()=>{let n=Ni("ASFA",45,()=>Os.enter(),"red");return n.addEventListener("pointerenter",()=>Os.warm()),n};setTimeout(()=>Os.warm(),9e3);var tp=Wd({open:n=>Os.enter(n)});function np(){let n=nt("#menu");n.innerHTML="",mi.menu.map(mp).filter(Boolean).slice(0,8).forEach((r,a)=>n.append(Ni(r.name,a+3,o=>ol(r.id,o.clientX||void 0,o.clientY||void 0))));let e=nt("#foot");e.innerHTML="",sl&&e.append(Ni("Games",41,()=>Hi("games"),"red")),e.append(Ni("All apps",42,()=>ti(!0),"red"),Ni("Notes",44,()=>as.panel(!0),"red"),c2(),Ni("Power",43,()=>tl(!0),"red"));let t=nt("#power");t.innerHTML="",[["Lock","lock"],["Sleep","sleep"],["Restart","restart"],["Shut down","shutdown"]].forEach(([r,a],o)=>t.append(Ni(r,61+o,()=>{tl(!1),vi({type:"power",action:a})},"red"))),t.append(Ni("Cancel",66,()=>tl(!1)));let i=document.documentElement.style,s=mi.insets||{};for(let r of["top","bottom","left","right"])i.setProperty("--"+r,(s[r]||0)+"px");rl()}function tl(n){document.body.classList.toggle("power",n),rl(),nt(n?"#power":"#foot").firstElementChild?.focus({preventScroll:!0}),document.activeElement?.blur()}function u2(n){let e=nt("#song");if(document.body.classList.toggle("music",!!n),!n)return;let t=n.name||"Nothing playing";nt("#title").textContent!==t&&(nt("#title").textContent=t,e.classList.remove("swap"),e.offsetWidth,e.classList.add("swap")),nt("#artist").textContent=n.artist||n.app||"",e.classList.toggle("paused",!n.playing),v2(!!n.playing)}function h2(n){let e=[];if(n.place&&(_u=n.place),n.weather){e.push(`${Math.round(n.weather.temp)}\xB0 ${n.weather.text}`);let t=n.weather;Object.assign(Tu,{rain:t.rain,snow:t.snow,cloud:t.cloud,temp:t.temp,thunder:!!t.thunder})}Mo(),n.battery!=null&&e.push(`Battery ${n.battery}%${n.charging?", charging":""}`),nt("#wx").innerHTML="",e.forEach(t=>{let i=document.createElement("p");i.textContent=t,nt("#wx").append(i)})}var ip=0;async function f2(){if(!sl)return;let n=++ip,e=mi.genres||{};Vt=mi.games.map(mp).filter(Boolean).map(s=>({...s,genre:e[s.id]||"Other"})).sort((s,r)=>s.genre.localeCompare(r.genre)),Vt.push({name:"Add a game",add:!0});let t=Ba;Vt.forEach((s,r)=>{r&&(t+=vd+(s.genre!==Vt[r-1].genre?.75:0)),s.x=t});let i=await gd(Vt);n===ip&&(ki&&(Bi.remove(ki),ki.traverse(s=>{s.geometry?.dispose(),s.material&&(s.material.uniforms?.uT?.value?.dispose(),s.material.dispose())})),ki=i,Bi.add(i),_n=Mt(_n,0,Vt.length-1),al())}var wu=-9;function al(){let n=Mt(Math.round(_n),0,Vt.length-1);if(n===wu&&nt("#gname").dataset.n===Vt[n]?.name)return;wu=n;let e=Vt[n];if(!e)return;let t=nt("#gname");t.dataset.n=e.name,t.textContent=e.name,t.classList.remove("in"),t.offsetWidth,t.classList.add("in"),nt("#gcount").textContent=e.add?"Choose what hangs here":`${e.genre}, ${n+1} of ${Vt.length-1}`,Au(nt("#gplay"),e.add?"Choose a game":"Play "+e.name,77),Ru(nt("#gplay"))}function Hi(n){n===wn||n==="games"&&!sl||(wn=n,document.body.dataset.view=n,_o=-1,n==="games"&&(wu=-9,al(),rl()))}function Cu(n,e,t){let i=Vt[n];i&&(i.add?vi({type:"settings"}):ol(i.id,e,t))}nt("#gplay").onclick=n=>Cu(Math.round(_n),n.clientX||void 0,n.clientY||void 0);nt("#gback").onclick=()=>Hi("home");Au(nt("#gback"),"Back",88);var zs=0,Fs=[],wp=0,sp=0,d2=document.querySelector(".rod.a"),p2=document.querySelector(".rod.b");function os(n,e,t){wp=n;let i=nt("#roll"),s=i.offsetWidth,r=74-34*Math.max(0,n),a=r/2+(s/2-r/2)*n,o=s/2-a,l=(a*1).toFixed(1);i.style.visibility=e>=1?"hidden":"visible",i.style.transform=`translateY(${(-e*46).toFixed(1)}vh) rotate(${(e*-7).toFixed(2)}deg)`,i.style.opacity=Mt((1-e)*3,0,1),nt("#sheet").style.clipPath=nt("#under").style.clipPath=`inset(-60px ${o.toFixed(1)}px)`;for(let[u,h,f]of[[d2,o-r/2,-1],[p2,s-o-r/2,1]])u.style.setProperty("--x",h.toFixed(1)+"px"),u.style.setProperty("--w",r.toFixed(1)+"px"),u.style.setProperty("--o",f*l+"px"),u.style.setProperty("--c",(.35+.65*(1-n)).toFixed(2));let c=nt("#tie").style;c.opacity=n>.02?0:Mt((1-t)*2,0,1),c.transform=`translateY(${(t*70).toFixed(1)}px) rotate(${(t*24).toFixed(1)}deg) scaleX(${(1+t*.35).toFixed(2)})`}function m2(n,e){let t=++sp,i=performance.now(),s=wp,r=f=>f<.5?4*f*f*f:1-Math.pow(-2*f+2,3)/2,a=nt("#roll").style.visibility!=="visible";if(ls){os(n?1:0,n?0:1,1);return}let o=n&&a?e?120:330:0,l=n&&a?e?60:210:0,c=n?(e?420:900)*(1-s*.6):520*Math.max(.3,s),u=n?0:260,h=f=>{if(t!==sp)return;let p=Math.max(0,f-i);if(n)if(p<o)os(0,Math.pow(1-p/o,3)*.999,0);else if(p<o+l)os(0,0,(p-o)/l);else{let g=Mt((p-o-l)/c,0,1);if(os(s+(1-s)*(1-Math.pow(1-g,3.4)+Math.sin(g*Math.PI)*0),0,1),g>=1)return}else{let g=Mt(p/c,0,1);if(g<1)os(s*(1-r(g)),0,1);else{let x=Mt((p-c)/u,0,1);if(os(0,x*x,x<1?0:1),x>=1)return}}requestAnimationFrame(h)};h(i)}addEventListener("resize",()=>{document.body.classList.contains("open")&&os(1,0,1)});function ti(n,e=""){let t=document.body.classList.contains("open");document.body.classList.toggle("open",n),n&&(nt("#find").value=e,bp()),n!==t&&m2(n,!!e),n?nt("#find").focus({preventScroll:!0}):nt("#find").blur()}var rp=null,fu=(n,e,t)=>Ni(n,e,()=>vi({type:"music",action:t}));function v2(n){if(n===rp)return;rp=n;let e=nt("#sc");e.innerHTML="",e.append(fu("Back",71,"previous"),fu(n?"Pause":"Play",72,"toggle"),fu("Next",73,"next")),e.querySelectorAll(".ink").forEach(Ru)}function bp(){let n=nt("#find").value.trim().toLowerCase();Fs=mi.apps.filter(t=>t.name.toLowerCase().includes(n)).sort((t,i)=>n&&i.name.toLowerCase().startsWith(n)-t.name.toLowerCase().startsWith(n)||t.name.localeCompare(i.name)),zs=0;let e=nt("#grid");e.innerHTML="",Fs.forEach((t,i)=>{let s=document.createElement("button");s.className="app";let r=t.icon?Object.assign(new Image,{src:t.icon,alt:"",loading:"lazy"}):Object.assign(document.createElement("i"),{textContent:t.name[0]}),a=document.createElement("span");a.textContent=t.name,s.append(r,a),s.onclick=o=>{ti(!1),ol(t.id,o.clientX||void 0,o.clientY||void 0)},e.append(s)}),nt("#none").hidden=!!Fs.length,Ep()}function Ep(){[...nt("#grid").children].forEach((n,e)=>{n.classList.toggle("sel",e===zs),e===zs&&n.scrollIntoView({block:"nearest"})})}nt("#find").oninput=bp;nt("#shade").onclick=()=>ti(!1);nt("#close").onclick=()=>ti(!1);addEventListener("keydown",n=>{if(document.body.classList.contains("open")){let e=Math.max(1,getComputedStyle(nt("#grid")).gridTemplateColumns.split(" ").length),t={ArrowRight:1,ArrowLeft:-1,ArrowDown:e,ArrowUp:-e}[n.key];if(n.key==="Escape")ti(!1);else if(t&&Fs.length)n.preventDefault(),zs=Mt(zs+t,0,Fs.length-1),Ep();else if(n.key==="Enter"&&Fs[zs]&&n.target.id!=="close"){n.preventDefault();let i=Fs[zs];ti(!1),ol(i.id)}return}if(!(n.metaKey||n.ctrlKey)){if(document.body.classList.contains("power")&&n.key==="Escape"){tl(!1);return}if(wn==="games"){n.key==="ArrowRight"?nl(Math.round(_n)+1):n.key==="ArrowLeft"?nl(Math.round(_n)-1):n.key==="Escape"?Hi("home"):n.key==="Enter"&&n.target.tagName!=="BUTTON"?Cu(Math.round(_n)):/^[a-z0-9]$/i.test(n.key)&&(n.preventDefault(),ti(!0,n.key));return}if(n.key==="ArrowRight")Hi("games");else if(n.key==="ArrowDown"||n.key==="ArrowUp"){n.preventDefault();let e=[...document.querySelectorAll("#menu button,#foot button,#power button")].filter(i=>i.offsetParent&&getComputedStyle(i).visibility!=="hidden"),t=e.indexOf(document.activeElement);e[(t+(n.key==="ArrowDown"?1:-1)+e.length)%e.length]?.focus()}else/^[a-z0-9]$/i.test(n.key)&&(n.preventDefault(),ti(!0,n.key))}});var op;function nl(n){_n=Mt(n,0,Vt.length-1),al()}var rs=0,po=0,ap=0,lp=0;addEventListener("wheel",n=>{if(document.body.classList.contains("open"))return;let e=Math.abs(n.deltaX)>Math.abs(n.deltaY)?n.deltaX:n.deltaY,t=performance.now(),i=t-ap,s=Math.abs(e)>lp*1.6+12;if(ap=t,lp=Math.abs(e),po){if(i<130&&!(s&&t-po>350))return;po=0}if(wn==="home"){if(!sl)return;rs=e>0?rs+e:0,rs>60&&(rs=0,_n=0,Hi("games"),po=t);return}if(_n<=0&&e<0){rs+=e,rs<-160&&(rs=0,Hi("home"),po=t);return}rs=0,_n=Mt(_n+Mt(e,-70,70)*.0024,0,Vt.length-1),al(),clearTimeout(op),op=setTimeout(()=>nl(Math.round(_n)),170)},{passive:!0});var cp=new Ca;function Sp(n,e){if(wn!=="games"||!ki)return-1;cp.setFromCamera(new be(n/tn*2-1,1-e/Kt*2),pt);let t=cp.intersectObjects(ki.children.map(i=>i.userData.hit))[0];return t?t.object.userData.k:-1}var du=null;function Tp(n,e){Eu=n/tn*2-1,Su=e/Kt*2-1,Mu=pi,s2(n,e);let t=document.elementFromPoint(n,e),i=t&&t.closest&&t.closest(".ink,.app");i!==du&&(du?.classList.remove("hot"),du=i,i?.classList.add("hot")),_o=i||document.body.classList.contains("open")?-1:Sp(n,e);let s=wn==="home"&&!i?as.move(n,e):as.move(-1e5,-1e5),r=i||_o>=0||s||yp(n,e)||!ot.active&&wn==="home"&&ot.hit(n,e,tn,Kt)?"pointer":"";document.body.style.cursor!==r&&(document.body.style.cursor=r)}addEventListener("pointermove",n=>Tp(n.clientX,n.clientY));nt("#scene").addEventListener("click",n=>{if(wn==="home"&&!ls&&!document.body.classList.contains("open")&&ot.hit(n.clientX,n.clientY,tn,Kt)){ot.start();return}if(wn==="home"&&as.click(n.clientX,n.clientY))return;if(yp(n.clientX,n.clientY)){Mn.userData.bow();return}let e=Sp(n.clientX,n.clientY);e>=0&&Cu(e,n.clientX,n.clientY)});addEventListener("contextmenu",n=>n.preventDefault());function Ap(){let n=new Date,e=n.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"});nt("#time").textContent=e,ed(e),nt("#date").textContent=n.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"}),setTimeout(Ap,(60-n.getSeconds())*1e3+30)}function up(){if(Hi("home"),ti(!1),ls){Us=1,document.body.classList.add("ready");return}Us=0,Fn=0,document.body.classList.remove("ready","cutting");let n=nt("#intro");n.style.display="block",n.offsetWidth,document.body.classList.add("cutting"),setTimeout(()=>document.body.classList.add("ready"),1500),setTimeout(()=>{n.style.display="none",document.body.classList.remove("cutting")},2300)}window.ronin={async receive(n){if(n.type==="asfaClosed"){Os.back();return}if(n.type==="morning"){tp.receive(n);return}if(n.type==="vault"||n.type==="noteText"){as.receive(n);return}if(n.type==="init"){let e=!mi.apps.length;mi=n,np(),await f2(),e&&(n.intro?up():(nt("#intro").style.display="none",document.body.classList.add("ready")))}else n.type==="insets"?(mi.insets=n.insets,np()):n.type==="pause"?(Ir=n.on,Ir||(yu=performance.now()-40,el=performance.now(),Qa=0)):n.type==="power"?(pp=n.low?24:30,Lr=n.low?Math.min(1,ep):ep,go()):n.type==="status"?h2(n):n.type==="away"?xp=n.on:n.type==="preview"?(Qn=n.look,fi=-1,ja=4,ei.visible=!1,Mo(),nt("#pv").textContent=n.label?`Preview: ${n.label}`:""):n.type==="music"?u2(n.track):n.type==="intro"?up():n.type==="move"?Tp(n.x,n.y):n.type==="home"&&(ti(!1),Hi("home"))},L:{cam:pt,ron:Mn,kat:bu,scene:Bi},xp:yn,go:Hi,snap:nl,scroll:ti,poseScroll:os,duel:ot,vault:as,asfa:Os,morning:tp,post:Ka,grade:Oi,pace(){let n=Nn.filter(r=>r<0).map(r=>-r),e=[];for(let r=1;r<n.length;r++)e.push(n[r]-n[r-1]);let t=[];for(let r=0;r<Nn.length;r++)Nn[r]>0&&Nn[r]>1e3&&(t.push([Nn[r],Nn[r+1],Nn[r+2]]),r+=2);let i=[];for(let r=1;r<t.length;r++)i.push(t[r][0]-t[r-1][0]);let s=(r,a)=>(r=[...r].sort((o,l)=>o-l),+(r[Math.floor(r.length*a)]||0).toFixed(1));return JSON.stringify({raf:[s(e,.5),s(e,.95)],frame:[s(i,.5),s(i,.9),s(i,.99)],step:[s(t.map(r=>r[1]),.5),s(t.map(r=>r[1]),.95)],draw:[s(t.map(r=>r[2]),.5),s(t.map(r=>r[2]),.95)],n:i.length})},sunHeight:vp,moonPhase:gp,bow(){Mn.userData.bow()},ron:()=>({...Mn.userData.S,xy:Ns}),flyNow(){fi=5.5,xo=1,ei.material.uniforms.uDir.value=1,ei.userData={y:10,z:-38,v:5}},step:wo,draw:Dr,bench(){let n=Nt.getContext(),e=new Uint8Array(4),t=["sky","ground","nearGrass","farGrass","plumes","lilies","mist","leaves","wisps","weather","hill","katana"],i=Bi.children.slice(0,12);Ir=!0;let s=(o=14)=>{let l=()=>{wo(.01),Dr(),n.readPixels(0,0,1,1,n.RGBA,n.UNSIGNED_BYTE,e)};l(),l();let c=performance.now();for(let u=0;u<o;u++)l();return+((performance.now()-c)/o).toFixed(1)},r={all:s()};i.forEach((o,l)=>{o.visible=!1,r["-"+t[l]]=s(8),o.visible=!0}),Ka.on=!1,r["-lens"]=s(8),Ka.on=!0;let a=Lr;for(let o of[1,.8])Lr=o,go(),r["ratio"+o]=s(8);return Lr=a,go(),r.allAgain=s(),Ir=!1,JSON.stringify(r)},set introT(n){Us=n},set paused(n){Ir=n},info:()=>({fps:window.__fps,w:tn,h:Kt,view:wn,ratio:Lr,games:Vt.length,apps:mi.apps.length,calls:Nt.info.render.calls})};(async()=>(go(),document.body.dataset.view="home",await Promise.all([document.fonts.load("40px Yuji"),td().catch(n=>vi({type:"log",msg:""+n}))]),Ap(),wo(.001),window.__test||(Dr(),requestAnimationFrame(Mp)),vi({type:"ready"})))();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
