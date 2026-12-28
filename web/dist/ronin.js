(()=>{var Dp=0,Bu=1,Up=2;var bf=1,Fp=2,wi=3,Zi=0,rn=1,it=2,Hn=0,ir=1,cn=2,Hu=3,Vu=4,Zt=5,Ei=100,Np=101,zp=102,Gu=103,Ko=104,Ms=200,bt=201,Op=202,kp=203,vs=204,Vn=205,Bp=206,Hp=207,Vp=208,Gp=209,Wp=210,qp=211,Xp=212,Dc=213,Uc=214,Yp=0,Zp=1,$p=2,Jo=3,Kp=4,Jp=5,jp=6,Qp=7,Ef=0,em=1,tm=2,si=0,nm=1,im=2,sm=3,rm=4,om=5,am=6;var Sf=300,ar=301,lr=302,Wl=303,ql=304,Ta=306,Hr=1e3,kn=1001,Vr=1002,Jt=1003,Wu=1004;var Cr=1005;var Rt=1006,hl=1007;var Ti=1008;var Xi=1009,lm=1010,cm=1011,Fc=1012,Tf=1013,qi=1014,Si=1015,un=1016,Af=1017,Rf=1018,ds=1020,um=1021,Bn=1023,hm=1024,fm=1025,ps=1026,cr=1027,dm=1028,Cf=1029,pm=1030,Pf=1031,Lf=1033,fl=33776,dl=33777,pl=33778,ml=33779,qu=35840,Xu=35841,Yu=35842,Zu=35843,If=36196,$u=37492,Ku=37496,Ju=37808,ju=37809,Qu=37810,eh=37811,th=37812,nh=37813,ih=37814,sh=37815,rh=37816,oh=37817,ah=37818,lh=37819,ch=37820,uh=37821,vl=36492,hh=36494,fh=36495,mm=36283,dh=36284,ph=36285,mh=36286;var jo=2300,Qo=2301,gl=2302,vh=2400,gh=2401,xh=2402;var Df=3e3,ms=3001,vm=3200,gm=3201,xm=0,ym=1,Ot="",zt="srgb",Gn="srgb-linear",Nc="display-p3",Aa="display-p3-linear",ea="linear",wt="srgb",ta="rec709",na="p3";var Fs=7680;var yh=519,_m=512,Mm=513,wm=514,Uf=515,bm=516,Em=517,Sm=518,Tm=519,_h=35044,zc=35048;var Mh="300 es",Xl=1035,Ai=2e3,ia=2001,$i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wh=1234567,Nr=Math.PI/180,Gr=180/Math.PI;function ws(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]).toLowerCase()}function Yt(n,e,t){return Math.max(e,Math.min(t,n))}function Oc(n,e){return(n%e+e)%e}function Am(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Rm(n,e,t){return n!==e?(t-n)/(e-n):0}function zr(n,e,t){return(1-t)*n+t*e}function Cm(n,e,t,i){return zr(n,e,1-Math.exp(-t*i))}function Pm(n,e=1){return e-Math.abs(Oc(n,e*2)-e)}function Lm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Im(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Dm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Um(n,e){return n+Math.random()*(e-n)}function Fm(n){return n*(.5-Math.random())}function Nm(n){n!==void 0&&(wh=n);let e=wh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zm(n){return n*Nr}function Om(n){return n*Gr}function Yl(n){return(n&n-1)===0&&n!==0}function km(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function sa(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Bm(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),h=r((e-i)/2),f=a((e-i)/2),m=r((i-e)/2),v=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*h,l*f,o*c);break;case"YZY":n.set(l*f,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*f,o*u,o*c);break;case"XZX":n.set(o*u,l*v,l*m,o*c);break;case"YXY":n.set(l*m,o*u,l*v,o*c);break;case"ZYZ":n.set(l*v,l*m,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function js(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function an(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ff={DEG2RAD:Nr,RAD2DEG:Gr,generateUUID:ws,clamp:Yt,euclideanModulo:Oc,mapLinear:Am,inverseLerp:Rm,lerp:zr,damp:Cm,pingpong:Pm,smoothstep:Lm,smootherstep:Im,randInt:Dm,randFloat:Um,randFloatSpread:Fm,seededRandom:Nm,degToRad:zm,radToDeg:Om,isPowerOfTwo:Yl,ceilPowerOfTwo:km,floorPowerOfTwo:sa,setQuaternionFromProperEuler:Bm,normalize:an,denormalize:js},Me=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},at=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],m=i[5],v=i[8],x=s[0],p=s[3],d=s[6],y=s[1],g=s[4],_=s[7],T=s[2],S=s[5],R=s[8];return r[0]=a*x+o*y+l*T,r[3]=a*p+o*g+l*S,r[6]=a*d+o*_+l*R,r[1]=c*x+u*y+h*T,r[4]=c*p+u*g+h*S,r[7]=c*d+u*_+h*R,r[2]=f*x+m*y+v*T,r[5]=f*p+m*g+v*S,r[8]=f*d+m*_+v*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,m=c*r-a*l,v=t*h+i*f+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return e[0]=h*x,e[1]=(s*c-u*i)*x,e[2]=(o*i-s*a)*x,e[3]=f*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=m*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(xl.makeScale(e,t)),this}rotate(e){return this.premultiply(xl.makeRotation(-e)),this}translate(e,t){return this.premultiply(xl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xl=new at;function Nf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ra(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Hm(){let n=ra("canvas");return n.style.display="block",n}var bh={};function sr(n){n in bh||(bh[n]=!0,console.warn(n))}var Eh=new at().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Sh=new at().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Mo={[Gn]:{transfer:ea,primaries:ta,toReference:n=>n,fromReference:n=>n},[zt]:{transfer:wt,primaries:ta,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Aa]:{transfer:ea,primaries:na,toReference:n=>n.applyMatrix3(Sh),fromReference:n=>n.applyMatrix3(Eh)},[Nc]:{transfer:wt,primaries:na,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Sh),fromReference:n=>n.applyMatrix3(Eh).convertLinearToSRGB()}},Vm=new Set([Gn,Aa]),vt={enabled:!0,_workingColorSpace:Gn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Vm.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Mo[e].toReference,s=Mo[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Mo[n].primaries},getTransfer:function(n){return n===Ot?ea:Mo[n].transfer}};function rr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function yl(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ns,oa=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ns===void 0&&(Ns=ra("canvas")),Ns.width=e.width,Ns.height=e.height;let i=Ns.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ns}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ra("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=rr(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(rr(t[i]/255)*255):t[i]=rr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gm=0,aa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=ws(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(_l(s[a].image)):r.push(_l(s[a]))}else r=_l(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function _l(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?oa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wm=0,kt=class n extends $i{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=kn,s=kn,r=Rt,a=Ti,o=Bn,l=Xi,c=n.DEFAULT_ANISOTROPY,u=Ot){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=ws(),this.name="",this.source=new aa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===ms?zt:Ot),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hr:e.x=e.x-Math.floor(e.x);break;case kn:e.x=e.x<0?0:1;break;case Vr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hr:e.y=e.y-Math.floor(e.y);break;case kn:e.y=e.y<0?0:1;break;case Vr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===zt?ms:Df}set encoding(e){sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===ms?zt:Ot}};kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=Sf;kt.DEFAULT_ANISOTROPY=1;var Je=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],m=l[5],v=l[9],x=l[2],p=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(v-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(v+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(c+1)/2,_=(m+1)/2,T=(d+1)/2,S=(u+f)/4,R=(h+x)/4,C=(v+p)/4;return g>_&&g>T?g<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(g),s=S/i,r=R/i):_>T?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=S/s,r=C/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=R/r,s=C/r),this.set(i,s,r,t),this}let y=Math.sqrt((p-v)*(p-v)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(p-v)/y,this.y=(h-x)/y,this.z=(f-u)/y,this.w=Math.acos((c+m+d-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zl=class extends $i{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Je(0,0,e,t),this.scissorTest=!1,this.viewport=new Je(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(sr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===ms?zt:Ot),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new kt(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new aa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ct=class extends Zl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},la=class extends kt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $l=class extends kt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _t=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[a+0],m=r[a+1],v=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=v,e[t+3]=x;return}if(h!==x||l!==f||c!==m||u!==v){let p=1-o,d=l*f+c*m+u*v+h*x,y=d>=0?1:-1,g=1-d*d;if(g>Number.EPSILON){let T=Math.sqrt(g),S=Math.atan2(T,d*y);p=Math.sin(p*S)/T,o=Math.sin(o*S)/T}let _=o*y;if(l=l*p+f*_,c=c*p+m*_,u=u*p+v*_,h=h*p+x*_,p===1-o){let T=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=T,c*=T,u*=T,h*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],f=r[a+1],m=r[a+2],v=r[a+3];return e[t]=o*v+u*h+l*m-c*f,e[t+1]=l*v+u*f+c*h-o*m,e[t+2]=c*v+u*m+o*f-l*h,e[t+3]=u*v-o*h-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),f=l(i/2),m=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*m*v,this._y=c*m*h-f*u*v,this._z=c*u*v+f*m*h,this._w=c*u*h-f*m*v;break;case"YXZ":this._x=f*u*h+c*m*v,this._y=c*m*h-f*u*v,this._z=c*u*v-f*m*h,this._w=c*u*h+f*m*v;break;case"ZXY":this._x=f*u*h-c*m*v,this._y=c*m*h+f*u*v,this._z=c*u*v+f*m*h,this._w=c*u*h-f*m*v;break;case"ZYX":this._x=f*u*h-c*m*v,this._y=c*m*h+f*u*v,this._z=c*u*v-f*m*h,this._w=c*u*h+f*m*v;break;case"YZX":this._x=f*u*h+c*m*v,this._y=c*m*h+f*u*v,this._z=c*u*v-f*m*h,this._w=c*u*h-f*m*v;break;case"XZY":this._x=f*u*h-c*m*v,this._y=c*m*h-f*u*v,this._z=c*u*v+f*m*h,this._w=c*u*h+f*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+o+h;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>o&&i>h){let m=2*Math.sqrt(1+i-o-h);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>h){let m=2*Math.sqrt(1+o-i-h);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+h-i-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Yt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=a*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Th.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Th.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ml.copy(this).projectOnVector(e),this.sub(Ml)}reflect(e){return this.sub(Ml.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ml=new L,Th=new _t,Wn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Nn):Nn.fromBufferAttribute(r,a),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wo.copy(i.boundingBox)),wo.applyMatrix4(e.matrixWorld),this.union(wo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pr),bo.subVectors(this.max,Pr),zs.subVectors(e.a,Pr),Os.subVectors(e.b,Pr),ks.subVectors(e.c,Pr),ki.subVectors(Os,zs),Bi.subVectors(ks,Os),as.subVectors(zs,ks);let t=[0,-ki.z,ki.y,0,-Bi.z,Bi.y,0,-as.z,as.y,ki.z,0,-ki.x,Bi.z,0,-Bi.x,as.z,0,-as.x,-ki.y,ki.x,0,-Bi.y,Bi.x,0,-as.y,as.x,0];return!wl(t,zs,Os,ks,bo)||(t=[1,0,0,0,1,0,0,0,1],!wl(t,zs,Os,ks,bo))?!1:(Eo.crossVectors(ki,Bi),t=[Eo.x,Eo.y,Eo.z],wl(t,zs,Os,ks,bo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},gi=[new L,new L,new L,new L,new L,new L,new L,new L],Nn=new L,wo=new Wn,zs=new L,Os=new L,ks=new L,ki=new L,Bi=new L,as=new L,Pr=new L,bo=new L,Eo=new L,ls=new L;function wl(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ls.fromArray(n,r);let o=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),l=e.dot(ls),c=t.dot(ls),u=i.dot(ls);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var qm=new Wn,Lr=new L,bl=new L,Ri=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):qm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Lr.subVectors(e,this.center);let t=Lr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Lr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Lr.copy(e.center).add(bl)),this.expandByPoint(Lr.copy(e.center).sub(bl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},xi=new L,El=new L,So=new L,Hi=new L,Sl=new L,To=new L,Tl=new L,ur=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){El.copy(e).add(t).multiplyScalar(.5),So.copy(t).sub(e).normalize(),Hi.copy(this.origin).sub(El);let r=e.distanceTo(t)*.5,a=-this.direction.dot(So),o=Hi.dot(this.direction),l=-Hi.dot(So),c=Hi.lengthSq(),u=Math.abs(1-a*a),h,f,m,v;if(u>0)if(h=a*l-o,f=a*o-l,v=r*u,h>=0)if(f>=-v)if(f<=v){let x=1/u;h*=x,f*=x,m=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*l)+c;else f<=-v?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),m=-h*h+f*(f+2*l)+c):f<=v?(h=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),m=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(El).addScaledVector(So,f),m}intersectSphere(e,t){xi.subVectors(e.center,this.origin);let i=xi.dot(this.direction),s=xi.dot(xi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,i,s,r){Sl.subVectors(t,e),To.subVectors(i,e),Tl.crossVectors(Sl,To);let a=this.direction.dot(Tl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Hi.subVectors(this.origin,e);let l=o*this.direction.dot(To.crossVectors(Hi,To));if(l<0)return null;let c=o*this.direction.dot(Sl.cross(Hi));if(c<0||l+c>a)return null;let u=-o*Hi.dot(Tl);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ut=class n{constructor(e,t,i,s,r,a,o,l,c,u,h,f,m,v,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,h,f,m,v,x,p)}set(e,t,i,s,r,a,o,l,c,u,h,f,m,v,x,p){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=m,d[7]=v,d[11]=x,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Bs.setFromMatrixColumn(e,0).length(),r=1/Bs.setFromMatrixColumn(e,1).length(),a=1/Bs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,m=a*h,v=o*u,x=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=m+v*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=v+m*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,m=l*h,v=c*u,x=c*h;t[0]=f+x*o,t[4]=v*o-m,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=m*o-v,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,m=l*h,v=c*u,x=c*h;t[0]=f-x*o,t[4]=-a*h,t[8]=v+m*o,t[1]=m+v*o,t[5]=a*u,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,m=a*h,v=o*u,x=o*h;t[0]=l*u,t[4]=v*c-m,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=m*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,m=a*c,v=o*l,x=o*c;t[0]=l*u,t[4]=x-f*h,t[8]=v*h+m,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=m*h+v,t[10]=f-x*h}else if(e.order==="XZY"){let f=a*l,m=a*c,v=o*l,x=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=a*u,t[9]=m*h-v,t[2]=v*h-m,t[6]=o*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xm,e,Ym)}lookAt(e,t,i){let s=this.elements;return Mn.subVectors(e,t),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Vi.crossVectors(i,Mn),Vi.lengthSq()===0&&(Math.abs(i.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Vi.crossVectors(i,Mn)),Vi.normalize(),Ao.crossVectors(Mn,Vi),s[0]=Vi.x,s[4]=Ao.x,s[8]=Mn.x,s[1]=Vi.y,s[5]=Ao.y,s[9]=Mn.y,s[2]=Vi.z,s[6]=Ao.z,s[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],m=i[13],v=i[2],x=i[6],p=i[10],d=i[14],y=i[3],g=i[7],_=i[11],T=i[15],S=s[0],R=s[4],C=s[8],Y=s[12],M=s[1],A=s[5],I=s[9],Z=s[13],D=s[2],k=s[6],X=s[10],ee=s[14],Q=s[3],te=s[7],ae=s[11],le=s[15];return r[0]=a*S+o*M+l*D+c*Q,r[4]=a*R+o*A+l*k+c*te,r[8]=a*C+o*I+l*X+c*ae,r[12]=a*Y+o*Z+l*ee+c*le,r[1]=u*S+h*M+f*D+m*Q,r[5]=u*R+h*A+f*k+m*te,r[9]=u*C+h*I+f*X+m*ae,r[13]=u*Y+h*Z+f*ee+m*le,r[2]=v*S+x*M+p*D+d*Q,r[6]=v*R+x*A+p*k+d*te,r[10]=v*C+x*I+p*X+d*ae,r[14]=v*Y+x*Z+p*ee+d*le,r[3]=y*S+g*M+_*D+T*Q,r[7]=y*R+g*A+_*k+T*te,r[11]=y*C+g*I+_*X+T*ae,r[15]=y*Y+g*Z+_*ee+T*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],m=e[14],v=e[3],x=e[7],p=e[11],d=e[15];return v*(+r*l*h-s*c*h-r*o*f+i*c*f+s*o*m-i*l*m)+x*(+t*l*m-t*c*f+r*a*f-s*a*m+s*c*u-r*l*u)+p*(+t*c*h-t*o*m-r*a*h+i*a*m+r*o*u-i*c*u)+d*(-s*o*u-t*l*h+t*o*f+s*a*h-i*a*f+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],m=e[11],v=e[12],x=e[13],p=e[14],d=e[15],y=h*p*c-x*f*c+x*l*m-o*p*m-h*l*d+o*f*d,g=v*f*c-u*p*c-v*l*m+a*p*m+u*l*d-a*f*d,_=u*x*c-v*h*c+v*o*m-a*x*m-u*o*d+a*h*d,T=v*h*l-u*x*l-v*o*f+a*x*f+u*o*p-a*h*p,S=t*y+i*g+s*_+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/S;return e[0]=y*R,e[1]=(x*f*r-h*p*r-x*s*m+i*p*m+h*s*d-i*f*d)*R,e[2]=(o*p*r-x*l*r+x*s*c-i*p*c-o*s*d+i*l*d)*R,e[3]=(h*l*r-o*f*r-h*s*c+i*f*c+o*s*m-i*l*m)*R,e[4]=g*R,e[5]=(u*p*r-v*f*r+v*s*m-t*p*m-u*s*d+t*f*d)*R,e[6]=(v*l*r-a*p*r-v*s*c+t*p*c+a*s*d-t*l*d)*R,e[7]=(a*f*r-u*l*r+u*s*c-t*f*c-a*s*m+t*l*m)*R,e[8]=_*R,e[9]=(v*h*r-u*x*r-v*i*m+t*x*m+u*i*d-t*h*d)*R,e[10]=(a*x*r-v*o*r+v*i*c-t*x*c-a*i*d+t*o*d)*R,e[11]=(u*o*r-a*h*r-u*i*c+t*h*c+a*i*m-t*o*m)*R,e[12]=T*R,e[13]=(u*x*s-v*h*s+v*i*f-t*x*f-u*i*p+t*h*p)*R,e[14]=(v*o*s-a*x*s-v*i*l+t*x*l+a*i*p-t*o*p)*R,e[15]=(a*h*s-u*o*s+u*i*l-t*h*l-a*i*f+t*o*f)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,m=r*u,v=r*h,x=a*u,p=a*h,d=o*h,y=l*c,g=l*u,_=l*h,T=i.x,S=i.y,R=i.z;return s[0]=(1-(x+d))*T,s[1]=(m+_)*T,s[2]=(v-g)*T,s[3]=0,s[4]=(m-_)*S,s[5]=(1-(f+d))*S,s[6]=(p+y)*S,s[7]=0,s[8]=(v+g)*R,s[9]=(p-y)*R,s[10]=(1-(f+x))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Bs.set(s[0],s[1],s[2]).length(),a=Bs.set(s[4],s[5],s[6]).length(),o=Bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],zn.copy(this);let c=1/r,u=1/a,h=1/o;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=u,zn.elements[5]*=u,zn.elements[6]*=u,zn.elements[8]*=h,zn.elements[9]*=h,zn.elements[10]*=h,t.setFromRotationMatrix(zn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Ai){let l=this.elements,c=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),m,v;if(o===Ai)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ia)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Ai){let l=this.elements,c=1/(t-e),u=1/(i-s),h=1/(a-r),f=(t+e)*c,m=(i+s)*u,v,x;if(o===Ai)v=(a+r)*h,x=-2*h;else if(o===ia)v=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Bs=new L,zn=new ut,Xm=new L(0,0,0),Ym=new L(1,1,1),Vi=new L,Ao=new L,Mn=new L,Ah=new ut,Rh=new _t,ri=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ah.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ah,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rh.setFromEuler(this),this.setFromQuaternion(Rh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var Wr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zm=0,Ch=new L,Hs=new _t,yi=new ut,Ro=new L,Ir=new L,$m=new L,Km=new _t,Ph=new L(1,0,0),Lh=new L(0,1,0),Ih=new L(0,0,1),Jm={type:"added"},jm={type:"removed"},bn=class n extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new ri,i=new _t,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new at}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.premultiply(Hs),this}rotateX(e){return this.rotateOnAxis(Ph,e)}rotateY(e){return this.rotateOnAxis(Lh,e)}rotateZ(e){return this.rotateOnAxis(Ih,e)}translateOnAxis(e,t){return Ch.copy(e).applyQuaternion(this.quaternion),this.position.add(Ch.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ph,e)}translateY(e){return this.translateOnAxis(Lh,e)}translateZ(e){return this.translateOnAxis(Ih,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ro.copy(e):Ro.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Ir,Ro,this.up):yi.lookAt(Ro,Ir,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(yi),this.quaternion.premultiply(Hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Jm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jm)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,e,$m),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,Km,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),m=a(e.animations),v=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};bn.DEFAULT_UP=new L(0,1,0);bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var On=new L,_i=new L,Al=new L,Mi=new L,Vs=new L,Gs=new L,Dh=new L,Rl=new L,Cl=new L,Pl=new L,Qs=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),On.subVectors(e,t),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){On.subVectors(s,t),_i.subVectors(i,t),Al.subVectors(e,t);let a=On.dot(On),o=On.dot(_i),l=On.dot(Al),c=_i.dot(_i),u=_i.dot(Al),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,m=(c*l-o*u)*f,v=(a*u-o*l)*f;return r.set(1-m-v,v,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mi.x),l.addScaledVector(a,Mi.y),l.addScaledVector(o,Mi.z),l)}static isFrontFacing(e,t,i,s){return On.subVectors(i,t),_i.subVectors(e,t),On.cross(_i).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),On.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Vs.subVectors(s,i),Gs.subVectors(r,i),Rl.subVectors(e,i);let l=Vs.dot(Rl),c=Gs.dot(Rl);if(l<=0&&c<=0)return t.copy(i);Cl.subVectors(e,s);let u=Vs.dot(Cl),h=Gs.dot(Cl);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(Vs,a);Pl.subVectors(e,r);let m=Vs.dot(Pl),v=Gs.dot(Pl);if(v>=0&&m<=v)return t.copy(r);let x=m*c-l*v;if(x<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(i).addScaledVector(Gs,o);let p=u*v-m*h;if(p<=0&&h-u>=0&&m-v>=0)return Dh.subVectors(r,s),o=(h-u)/(h-u+(m-v)),t.copy(s).addScaledVector(Dh,o);let d=1/(p+x+f);return a=x*d,o=f*d,t.copy(i).addScaledVector(Vs,a).addScaledVector(Gs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},Co={h:0,s:0,l:0};function Ll(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Oe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=i,vt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=vt.workingColorSpace){if(e=Oc(e,1),t=Yt(t,0,1),i=Yt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ll(a,r,e+1/3),this.g=Ll(a,r,e),this.b=Ll(a,r,e-1/3)}return vt.toWorkingColorSpace(this,s),this}setStyle(e,t=zt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let i=zf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}copyLinearToSRGB(e){return this.r=yl(e.r),this.g=yl(e.g),this.b=yl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return vt.fromWorkingColorSpace(sn.copy(this),e),Math.round(Yt(sn.r*255,0,255))*65536+Math.round(Yt(sn.g*255,0,255))*256+Math.round(Yt(sn.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.fromWorkingColorSpace(sn.copy(this),t);let i=sn.r,s=sn.g,r=sn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=vt.workingColorSpace){return vt.fromWorkingColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=zt){vt.fromWorkingColorSpace(sn.copy(this),e);let t=sn.r,i=sn.g,s=sn.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Gi),this.setHSL(Gi.h+e,Gi.s+t,Gi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Gi),e.getHSL(Co);let i=zr(Gi.h,Co.h,t),s=zr(Gi.s,Co.s,t),r=zr(Gi.l,Co.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new Oe;Oe.NAMES=zf;var Qm=0,Ki=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=ir,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vs,this.blendDst=Vn,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Jo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ir&&(i.blending=this.blending),this.side!==Zi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==vs&&(i.blendSrc=this.blendSrc),this.blendDst!==Vn&&(i.blendDst=this.blendDst),this.blendEquation!==Ei&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Jo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Fs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Fs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},hr=class extends Ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ef,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ut=new L,Po=new Me,jt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=_h,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return sr("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Po.fromBufferAttribute(this,t),Po.applyMatrix3(e),this.setXY(t,Po.x,Po.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=js(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=an(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=js(t,this.array)),t}setX(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=js(t,this.array)),t}setY(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=js(t,this.array)),t}setZ(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=js(t,this.array)),t}setW(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),i=an(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),i=an(i,this.array),s=an(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),i=an(i,this.array),s=an(s,this.array),r=an(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_h&&(e.usage=this.usage),e}};var ca=class extends jt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ua=class extends jt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Se=class extends jt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var e0=0,Cn=new ut,Il=new bn,Ws=new L,wn=new Wn,Dr=new Wn,Xt=new L,je=class n extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nf(e)?ua:ca)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new at().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,i){return Cn.makeTranslation(e,t,i),this.applyMatrix4(Cn),this}scale(e,t,i){return Cn.makeScale(e,t,i),this.applyMatrix4(Cn),this}lookAt(e){return Il.lookAt(e),Il.updateMatrix(),this.applyMatrix4(Il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Se(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Dr.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(wn.min,Dr.min),wn.expandByPoint(Xt),Xt.addVectors(wn.max,Dr.max),wn.expandByPoint(Xt)):(wn.expandByPoint(Dr.min),wn.expandByPoint(Dr.max))}wn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Xt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Xt.fromBufferAttribute(o,c),l&&(Ws.fromBufferAttribute(e,c),Xt.add(Ws)),s=Math.max(s,i.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],u=[];for(let M=0;M<o;M++)c[M]=new L,u[M]=new L;let h=new L,f=new L,m=new L,v=new Me,x=new Me,p=new Me,d=new L,y=new L;function g(M,A,I){h.fromArray(s,M*3),f.fromArray(s,A*3),m.fromArray(s,I*3),v.fromArray(a,M*2),x.fromArray(a,A*2),p.fromArray(a,I*2),f.sub(h),m.sub(h),x.sub(v),p.sub(v);let Z=1/(x.x*p.y-p.x*x.y);isFinite(Z)&&(d.copy(f).multiplyScalar(p.y).addScaledVector(m,-x.y).multiplyScalar(Z),y.copy(m).multiplyScalar(x.x).addScaledVector(f,-p.x).multiplyScalar(Z),c[M].add(d),c[A].add(d),c[I].add(d),u[M].add(y),u[A].add(y),u[I].add(y))}let _=this.groups;_.length===0&&(_=[{start:0,count:i.length}]);for(let M=0,A=_.length;M<A;++M){let I=_[M],Z=I.start,D=I.count;for(let k=Z,X=Z+D;k<X;k+=3)g(i[k+0],i[k+1],i[k+2])}let T=new L,S=new L,R=new L,C=new L;function Y(M){R.fromArray(r,M*3),C.copy(R);let A=c[M];T.copy(A),T.sub(R.multiplyScalar(R.dot(A))).normalize(),S.crossVectors(C,A);let Z=S.dot(u[M])<0?-1:1;l[M*4]=T.x,l[M*4+1]=T.y,l[M*4+2]=T.z,l[M*4+3]=Z}for(let M=0,A=_.length;M<A;++M){let I=_[M],Z=I.start,D=I.count;for(let k=Z,X=Z+D;k<X;k+=3)Y(i[k+0]),Y(i[k+1]),Y(i[k+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,u=new L,h=new L;if(e)for(let f=0,m=e.count;f<m;f+=3){let v=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(u),l.add(u),c.add(u),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),m=0,v=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?m=l[x]*o.data.stride+o.offset:m=l[x]*u;for(let d=0;d<u;d++)f[v++]=c[m++]}return new jt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],m=e(f,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let m=c[h];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,m=h.length;f<m;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uh=new ut,cs=new ur,Lo=new Ri,Fh=new L,qs=new L,Xs=new L,Ys=new L,Dl=new L,Io=new L,Do=new Me,Uo=new Me,Fo=new Me,Nh=new L,zh=new L,Oh=new L,No=new L,zo=new L,He=class extends bn{constructor(e=new je,t=new hr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Io.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(Dl.fromBufferAttribute(h,e),a?Io.addScaledVector(Dl,u):Io.addScaledVector(Dl.sub(t),u))}t.add(Io)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Lo.copy(i.boundingSphere),Lo.applyMatrix4(r),cs.copy(e.ray).recast(e.near),!(Lo.containsPoint(cs.origin)===!1&&(cs.intersectSphere(Lo,Fh)===null||cs.origin.distanceToSquared(Fh)>(e.far-e.near)**2))&&(Uh.copy(r).invert(),cs.copy(e.ray).applyMatrix4(Uh),!(i.boundingBox!==null&&cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,cs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,x=f.length;v<x;v++){let p=f[v],d=a[p.materialIndex],y=Math.max(p.start,m.start),g=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let _=y,T=g;_<T;_+=3){let S=o.getX(_),R=o.getX(_+1),C=o.getX(_+2);s=Oo(this,d,e,i,c,u,h,S,R,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let p=v,d=x;p<d;p+=3){let y=o.getX(p),g=o.getX(p+1),_=o.getX(p+2);s=Oo(this,a,e,i,c,u,h,y,g,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,x=f.length;v<x;v++){let p=f[v],d=a[p.materialIndex],y=Math.max(p.start,m.start),g=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let _=y,T=g;_<T;_+=3){let S=_,R=_+1,C=_+2;s=Oo(this,d,e,i,c,u,h,S,R,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let p=v,d=x;p<d;p+=3){let y=p,g=p+1,_=p+2;s=Oo(this,a,e,i,c,u,h,y,g,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function t0(n,e,t,i,s,r,a,o){let l;if(e.side===rn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Zi,o),l===null)return null;zo.copy(o),zo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(zo);return c<t.near||c>t.far?null:{distance:c,point:zo.clone(),object:n}}function Oo(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,qs),n.getVertexPosition(l,Xs),n.getVertexPosition(c,Ys);let u=t0(n,e,t,i,qs,Xs,Ys,No);if(u){s&&(Do.fromBufferAttribute(s,o),Uo.fromBufferAttribute(s,l),Fo.fromBufferAttribute(s,c),u.uv=Qs.getInterpolation(No,qs,Xs,Ys,Do,Uo,Fo,new Me)),r&&(Do.fromBufferAttribute(r,o),Uo.fromBufferAttribute(r,l),Fo.fromBufferAttribute(r,c),u.uv1=Qs.getInterpolation(No,qs,Xs,Ys,Do,Uo,Fo,new Me),u.uv2=u.uv1),a&&(Nh.fromBufferAttribute(a,o),zh.fromBufferAttribute(a,l),Oh.fromBufferAttribute(a,c),u.normal=Qs.getInterpolation(No,qs,Xs,Ys,Nh,zh,Oh,new L),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new L,materialIndex:0};Qs.getNormal(qs,Xs,Ys,h.normal),u.face=h}return u}var qr=class n extends je{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,m=0;v("z","y","x",-1,-1,i,t,e,a,r,0),v("z","y","x",1,-1,i,t,-e,a,r,1),v("x","z","y",1,1,e,i,t,s,a,2),v("x","z","y",1,-1,e,i,-t,s,a,3),v("x","y","z",1,-1,e,t,i,s,r,4),v("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(u,3)),this.setAttribute("uv",new Se(h,2));function v(x,p,d,y,g,_,T,S,R,C,Y){let M=_/R,A=T/C,I=_/2,Z=T/2,D=S/2,k=R+1,X=C+1,ee=0,Q=0,te=new L;for(let ae=0;ae<X;ae++){let le=ae*A-Z;for(let fe=0;fe<k;fe++){let _e=fe*M-I;te[x]=_e*y,te[p]=le*g,te[d]=D,c.push(te.x,te.y,te.z),te[x]=0,te[p]=0,te[d]=S>0?1:-1,u.push(te.x,te.y,te.z),h.push(fe/R),h.push(1-ae/C),ee+=1}}for(let ae=0;ae<C;ae++)for(let le=0;le<R;le++){let fe=f+le+k*ae,_e=f+le+k*(ae+1),G=f+(le+1)+k*(ae+1),z=f+(le+1)+k*ae;l.push(fe,_e,z),l.push(_e,G,z),Q+=6}o.addGroup(m,Q,Y),m+=Q,f+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function fr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function ln(n){let e={};for(let t=0;t<n.length;t++){let i=fr(n[t]);for(let s in i)e[s]=i[s]}return e}function n0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Of(n){return n.getRenderTarget()===null?n.outputColorSpace:vt.workingColorSpace}var i0={clone:fr,merge:ln},s0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,r0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends Ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=s0,this.fragmentShader=r0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fr(e.uniforms),this.uniformsGroups=n0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},oi=class extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=Ai}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wi=new L,kh=new Me,Bh=new Me,Lt=class extends oi{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Nr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gr*2*Math.atan(Math.tan(Nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z)}getViewSize(e,t){return this.getViewBounds(e,kh,Bh),t.subVectors(Bh,kh)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Nr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zs=-90,$s=1,Kl=class extends bn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Lt(Zs,$s,e,t);s.layers=this.layers,this.add(s);let r=new Lt(Zs,$s,e,t);r.layers=this.layers,this.add(r);let a=new Lt(Zs,$s,e,t);a.layers=this.layers,this.add(a);let o=new Lt(Zs,$s,e,t);o.layers=this.layers,this.add(o);let l=new Lt(Zs,$s,e,t);l.layers=this.layers,this.add(l);let c=new Lt(Zs,$s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ia)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,f,m),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},ha=class extends kt{constructor(e,t,i,s,r,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:ar,super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Jl=class extends Ct{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(sr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===ms?zt:Ot),this.texture=new ha(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Rt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qr(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:rn,blending:Hn});r.uniforms.tEquirect.value=t;let a=new He(s,r),o=t.minFilter;return t.minFilter===Ti&&(t.minFilter=Rt),new Kl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Ul=new L,o0=new L,a0=new at,bi=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ul.subVectors(i,t).cross(o0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ul),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||a0.getNormalMatrix(e),s=this.coplanarPoint(Ul).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},us=new Ri,ko=new L,fa=class{constructor(e=new bi,t=new bi,i=new bi,s=new bi,r=new bi,a=new bi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ai){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],f=s[7],m=s[8],v=s[9],x=s[10],p=s[11],d=s[12],y=s[13],g=s[14],_=s[15];if(i[0].setComponents(l-r,f-c,p-m,_-d).normalize(),i[1].setComponents(l+r,f+c,p+m,_+d).normalize(),i[2].setComponents(l+a,f+u,p+v,_+y).normalize(),i[3].setComponents(l-a,f-u,p-v,_-y).normalize(),i[4].setComponents(l-o,f-h,p-x,_-g).normalize(),t===Ai)i[5].setComponents(l+o,f+h,p+x,_+g).normalize();else if(t===ia)i[5].setComponents(o,h,x,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){return us.center.set(0,0,0),us.radius=.7071067811865476,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ko.x=s.normal.x>0?e.max.x:e.min.x,ko.y=s.normal.y>0?e.max.y:e.min.y,ko.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ko)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function kf(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function l0(n,e){let t=e.isWebGL2,i=new WeakMap;function s(c,u){let h=c.array,f=c.usage,m=h.byteLength,v=n.createBuffer();n.bindBuffer(u,v),n.bufferData(u,h,f),c.onUploadCallback();let x;if(h instanceof Float32Array)x=n.FLOAT;else if(h instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=n.SHORT;else if(h instanceof Uint32Array)x=n.UNSIGNED_INT;else if(h instanceof Int32Array)x=n.INT;else if(h instanceof Int8Array)x=n.BYTE;else if(h instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:v,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:m}}function r(c,u,h){let f=u.array,m=u._updateRange,v=u.updateRanges;if(n.bindBuffer(h,c),m.count===-1&&v.length===0&&n.bufferSubData(h,0,f),v.length!==0){for(let x=0,p=v.length;x<p;x++){let d=v[x];t?n.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count):n.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f.subarray(d.start,d.start+d.count))}u.clearUpdateRanges()}m.count!==-1&&(t?n.bufferSubData(h,m.offset*f.BYTES_PER_ELEMENT,f,m.offset,m.count):n.bufferSubData(h,m.offset*f.BYTES_PER_ELEMENT,f.subarray(m.offset,m.offset+m.count)),m.count=-1),u.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);u&&(n.deleteBuffer(u.buffer),i.delete(c))}function l(c,u){if(c.isGLBufferAttribute){let f=i.get(c);(!f||f.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);if(h===void 0)i.set(c,s(c,u));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,c,u),h.version=c.version}}return{get:a,remove:o,update:l}}var Bt=class n extends je{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,f=t/l,m=[],v=[],x=[],p=[];for(let d=0;d<u;d++){let y=d*f-a;for(let g=0;g<c;g++){let _=g*h-r;v.push(_,-y,0),x.push(0,0,1),p.push(g/o),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<o;y++){let g=y+c*d,_=y+c*(d+1),T=y+1+c*(d+1),S=y+1+c*d;m.push(g,_,S),m.push(_,T,S)}this.setIndex(m),this.setAttribute("position",new Se(v,3)),this.setAttribute("normal",new Se(x,3)),this.setAttribute("uv",new Se(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},c0=`#ifdef USE_ALPHAHASH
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
#endif`,F0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z0=`#ifdef USE_EMISSIVEMAP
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
}`,J0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,j0=`#ifdef USE_LIGHTMAP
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
#endif`,Fv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
#endif`,Jv=`#ifdef USE_SKINNING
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
#endif`,jv=`float specularStrength;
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
}`,Fg=`#define TOON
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
}`,Ng=`uniform float size;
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
}`,zg=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:c0,alphahash_pars_fragment:u0,alphamap_fragment:h0,alphamap_pars_fragment:f0,alphatest_fragment:d0,alphatest_pars_fragment:p0,aomap_fragment:m0,aomap_pars_fragment:v0,batching_pars_vertex:g0,batching_vertex:x0,begin_vertex:y0,beginnormal_vertex:_0,bsdfs:M0,iridescence_fragment:w0,bumpmap_pars_fragment:b0,clipping_planes_fragment:E0,clipping_planes_pars_fragment:S0,clipping_planes_pars_vertex:T0,clipping_planes_vertex:A0,color_fragment:R0,color_pars_fragment:C0,color_pars_vertex:P0,color_vertex:L0,common:I0,cube_uv_reflection_fragment:D0,defaultnormal_vertex:U0,displacementmap_pars_vertex:F0,displacementmap_vertex:N0,emissivemap_fragment:z0,emissivemap_pars_fragment:O0,colorspace_fragment:k0,colorspace_pars_fragment:B0,envmap_fragment:H0,envmap_common_pars_fragment:V0,envmap_pars_fragment:G0,envmap_pars_vertex:W0,envmap_physical_pars_fragment:nv,envmap_vertex:q0,fog_vertex:X0,fog_pars_vertex:Y0,fog_fragment:Z0,fog_pars_fragment:$0,gradientmap_pars_fragment:K0,lightmap_fragment:J0,lightmap_pars_fragment:j0,lights_lambert_fragment:Q0,lights_lambert_pars_fragment:ev,lights_pars_begin:tv,lights_toon_fragment:iv,lights_toon_pars_fragment:sv,lights_phong_fragment:rv,lights_phong_pars_fragment:ov,lights_physical_fragment:av,lights_physical_pars_fragment:lv,lights_fragment_begin:cv,lights_fragment_maps:uv,lights_fragment_end:hv,logdepthbuf_fragment:fv,logdepthbuf_pars_fragment:dv,logdepthbuf_pars_vertex:pv,logdepthbuf_vertex:mv,map_fragment:vv,map_pars_fragment:gv,map_particle_fragment:xv,map_particle_pars_fragment:yv,metalnessmap_fragment:_v,metalnessmap_pars_fragment:Mv,morphcolor_vertex:wv,morphnormal_vertex:bv,morphtarget_pars_vertex:Ev,morphtarget_vertex:Sv,normal_fragment_begin:Tv,normal_fragment_maps:Av,normal_pars_fragment:Rv,normal_pars_vertex:Cv,normal_vertex:Pv,normalmap_pars_fragment:Lv,clearcoat_normal_fragment_begin:Iv,clearcoat_normal_fragment_maps:Dv,clearcoat_pars_fragment:Uv,iridescence_pars_fragment:Fv,opaque_fragment:Nv,packing:zv,premultiplied_alpha_fragment:Ov,project_vertex:kv,dithering_fragment:Bv,dithering_pars_fragment:Hv,roughnessmap_fragment:Vv,roughnessmap_pars_fragment:Gv,shadowmap_pars_fragment:Wv,shadowmap_pars_vertex:qv,shadowmap_vertex:Xv,shadowmask_pars_fragment:Yv,skinbase_vertex:Zv,skinning_pars_vertex:$v,skinning_vertex:Kv,skinnormal_vertex:Jv,specularmap_fragment:jv,specularmap_pars_fragment:Qv,tonemapping_fragment:eg,tonemapping_pars_fragment:tg,transmission_fragment:ng,transmission_pars_fragment:ig,uv_pars_fragment:sg,uv_pars_vertex:rg,uv_vertex:og,worldpos_vertex:ag,background_vert:lg,background_frag:cg,backgroundCube_vert:ug,backgroundCube_frag:hg,cube_vert:fg,cube_frag:dg,depth_vert:pg,depth_frag:mg,distanceRGBA_vert:vg,distanceRGBA_frag:gg,equirect_vert:xg,equirect_frag:yg,linedashed_vert:_g,linedashed_frag:Mg,meshbasic_vert:wg,meshbasic_frag:bg,meshlambert_vert:Eg,meshlambert_frag:Sg,meshmatcap_vert:Tg,meshmatcap_frag:Ag,meshnormal_vert:Rg,meshnormal_frag:Cg,meshphong_vert:Pg,meshphong_frag:Lg,meshphysical_vert:Ig,meshphysical_frag:Dg,meshtoon_vert:Ug,meshtoon_frag:Fg,points_vert:Ng,points_frag:zg,shadow_vert:Og,shadow_frag:kg,sprite_vert:Bg,sprite_frag:Hg},Ie={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},ii={basic:{uniforms:ln([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:ln([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Oe(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:ln([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:ln([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:ln([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Oe(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:ln([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:ln([Ie.points,Ie.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:ln([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:ln([Ie.common,Ie.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:ln([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:ln([Ie.sprite,Ie.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:ln([Ie.common,Ie.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:ln([Ie.lights,Ie.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};ii.physical={uniforms:ln([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Bo={r:0,b:0,g:0};function Vg(n,e,t,i,s,r,a){let o=new Oe(0),l=r===!0?0:1,c,u,h=null,f=0,m=null;function v(p,d){let y=!1,g=d.isScene===!0?d.background:null;g&&g.isTexture&&(g=(d.backgroundBlurriness>0?t:e).get(g)),g===null?x(o,l):g&&g.isColor&&(x(g,1),y=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),g&&(g.isCubeTexture||g.mapping===Ta)?(u===void 0&&(u=new He(new qr(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:fr(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,S,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),u.material.uniforms.envMap.value=g,u.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,u.material.toneMapped=vt.getTransfer(g.colorSpace)!==wt,(h!==g||f!==g.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,h=g,f=g.version,m=n.toneMapping),u.layers.enableAll(),p.unshift(u,u.geometry,u.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new He(new Bt(2,2),new $e({name:"BackgroundMaterial",uniforms:fr(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,c.material.toneMapped=vt.getTransfer(g.colorSpace)!==wt,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||f!==g.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,h=g,f=g.version,m=n.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function x(p,d){p.getRGB(Bo,Of(n)),i.buffers.color.setClear(Bo.r,Bo.g,Bo.b,d,a)}return{getClearColor:function(){return o},setClearColor:function(p,d=1){o.set(p),l=d,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,x(o,l)},render:v}}function Gg(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=p(null),c=l,u=!1;function h(D,k,X,ee,Q){let te=!1;if(a){let ae=x(ee,X,k);c!==ae&&(c=ae,m(c.object)),te=d(D,ee,X,Q),te&&y(D,ee,X,Q)}else{let ae=k.wireframe===!0;(c.geometry!==ee.id||c.program!==X.id||c.wireframe!==ae)&&(c.geometry=ee.id,c.program=X.id,c.wireframe=ae,te=!0)}Q!==null&&t.update(Q,n.ELEMENT_ARRAY_BUFFER),(te||u)&&(u=!1,C(D,k,X,ee),Q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function f(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function m(D){return i.isWebGL2?n.bindVertexArray(D):r.bindVertexArrayOES(D)}function v(D){return i.isWebGL2?n.deleteVertexArray(D):r.deleteVertexArrayOES(D)}function x(D,k,X){let ee=X.wireframe===!0,Q=o[D.id];Q===void 0&&(Q={},o[D.id]=Q);let te=Q[k.id];te===void 0&&(te={},Q[k.id]=te);let ae=te[ee];return ae===void 0&&(ae=p(f()),te[ee]=ae),ae}function p(D){let k=[],X=[],ee=[];for(let Q=0;Q<s;Q++)k[Q]=0,X[Q]=0,ee[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:X,attributeDivisors:ee,object:D,attributes:{},index:null}}function d(D,k,X,ee){let Q=c.attributes,te=k.attributes,ae=0,le=X.getAttributes();for(let fe in le)if(le[fe].location>=0){let G=Q[fe],z=te[fe];if(z===void 0&&(fe==="instanceMatrix"&&D.instanceMatrix&&(z=D.instanceMatrix),fe==="instanceColor"&&D.instanceColor&&(z=D.instanceColor)),G===void 0||G.attribute!==z||z&&G.data!==z.data)return!0;ae++}return c.attributesNum!==ae||c.index!==ee}function y(D,k,X,ee){let Q={},te=k.attributes,ae=0,le=X.getAttributes();for(let fe in le)if(le[fe].location>=0){let G=te[fe];G===void 0&&(fe==="instanceMatrix"&&D.instanceMatrix&&(G=D.instanceMatrix),fe==="instanceColor"&&D.instanceColor&&(G=D.instanceColor));let z={};z.attribute=G,G&&G.data&&(z.data=G.data),Q[fe]=z,ae++}c.attributes=Q,c.attributesNum=ae,c.index=ee}function g(){let D=c.newAttributes;for(let k=0,X=D.length;k<X;k++)D[k]=0}function _(D){T(D,0)}function T(D,k){let X=c.newAttributes,ee=c.enabledAttributes,Q=c.attributeDivisors;X[D]=1,ee[D]===0&&(n.enableVertexAttribArray(D),ee[D]=1),Q[D]!==k&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,k),Q[D]=k)}function S(){let D=c.newAttributes,k=c.enabledAttributes;for(let X=0,ee=k.length;X<ee;X++)k[X]!==D[X]&&(n.disableVertexAttribArray(X),k[X]=0)}function R(D,k,X,ee,Q,te,ae){ae===!0?n.vertexAttribIPointer(D,k,X,Q,te):n.vertexAttribPointer(D,k,X,ee,Q,te)}function C(D,k,X,ee){if(i.isWebGL2===!1&&(D.isInstancedMesh||ee.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;g();let Q=ee.attributes,te=X.getAttributes(),ae=k.defaultAttributeValues;for(let le in te){let fe=te[le];if(fe.location>=0){let _e=Q[le];if(_e===void 0&&(le==="instanceMatrix"&&D.instanceMatrix&&(_e=D.instanceMatrix),le==="instanceColor"&&D.instanceColor&&(_e=D.instanceColor)),_e!==void 0){let G=_e.normalized,z=_e.itemSize,B=t.get(_e);if(B===void 0)continue;let H=B.buffer,K=B.type,$=B.bytesPerElement,de=i.isWebGL2===!0&&(K===n.INT||K===n.UNSIGNED_INT||_e.gpuType===Tf);if(_e.isInterleavedBufferAttribute){let ce=_e.data,w=ce.stride,W=_e.offset;if(ce.isInstancedInterleavedBuffer){for(let F=0;F<fe.locationSize;F++)T(fe.location+F,ce.meshPerAttribute);D.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let F=0;F<fe.locationSize;F++)_(fe.location+F);n.bindBuffer(n.ARRAY_BUFFER,H);for(let F=0;F<fe.locationSize;F++)R(fe.location+F,z/fe.locationSize,K,G,w*$,(W+z/fe.locationSize*F)*$,de)}else{if(_e.isInstancedBufferAttribute){for(let ce=0;ce<fe.locationSize;ce++)T(fe.location+ce,_e.meshPerAttribute);D.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let ce=0;ce<fe.locationSize;ce++)_(fe.location+ce);n.bindBuffer(n.ARRAY_BUFFER,H);for(let ce=0;ce<fe.locationSize;ce++)R(fe.location+ce,z/fe.locationSize,K,G,z*$,z/fe.locationSize*ce*$,de)}}else if(ae!==void 0){let G=ae[le];if(G!==void 0)switch(G.length){case 2:n.vertexAttrib2fv(fe.location,G);break;case 3:n.vertexAttrib3fv(fe.location,G);break;case 4:n.vertexAttrib4fv(fe.location,G);break;default:n.vertexAttrib1fv(fe.location,G)}}}}S()}function Y(){I();for(let D in o){let k=o[D];for(let X in k){let ee=k[X];for(let Q in ee)v(ee[Q].object),delete ee[Q];delete k[X]}delete o[D]}}function M(D){if(o[D.id]===void 0)return;let k=o[D.id];for(let X in k){let ee=k[X];for(let Q in ee)v(ee[Q].object),delete ee[Q];delete k[X]}delete o[D.id]}function A(D){for(let k in o){let X=o[k];if(X[D.id]===void 0)continue;let ee=X[D.id];for(let Q in ee)v(ee[Q].object),delete ee[Q];delete X[D.id]}}function I(){Z(),u=!0,c!==l&&(c=l,m(c.object))}function Z(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:I,resetDefaultState:Z,dispose:Y,releaseStatesOfGeometry:M,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:_,disableUnusedAttributes:S}}function Wg(n,e,t,i){let s=i.isWebGL2,r;function a(u){r=u}function o(u,h){n.drawArrays(r,u,h),t.update(h,r,1)}function l(u,h,f){if(f===0)return;let m,v;if(s)m=n,v="drawArraysInstanced";else if(m=e.get("ANGLE_instanced_arrays"),v="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[v](r,u,h,f),t.update(h,r,f)}function c(u,h,f){if(f===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<f;v++)this.render(u[v],h[v]);else{m.multiDrawArraysWEBGL(r,u,0,h,0,f);let v=0;for(let x=0;x<f;x++)v+=h[x];t.update(v,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function qg(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),d=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),g=f>0,_=a||e.has("OES_texture_float"),T=g&&_,S=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:v,maxAttributes:x,maxVertexUniforms:p,maxVaryings:d,maxFragmentUniforms:y,vertexTextures:g,floatFragmentTextures:_,floatVertexTextures:T,maxSamples:S}}function Xg(n){let e=this,t=null,i=0,s=!1,r=!1,a=new bi,o=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let m=h.length!==0||f||i!==0||s;return s=f,i=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,m){let v=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,d=n.get(h);if(!s||v===null||v.length===0||r&&!p)r?u(null):c();else{let y=r?0:i,g=y*4,_=d.clippingState||null;l.value=_,_=u(v,f,g,m);for(let T=0;T!==g;++T)_[T]=t[T];d.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,m,v){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=l.value,v!==!0||p===null){let d=m+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<d)&&(p=new Float32Array(d));for(let g=0,_=m;g!==x;++g,_+=4)a.copy(h[g]).applyMatrix4(y,o),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function Yg(n){let e=new WeakMap;function t(a,o){return o===Wl?a.mapping=ar:o===ql&&(a.mapping=lr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Wl||o===ql)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Jl(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Xr=class extends oi{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},er=4,Hh=[.125,.215,.35,.446,.526,.582],fs=20,Fl=new Xr,Vh=new Oe,Nl=null,zl=0,Ol=0,hs=(1+Math.sqrt(5))/2,Ks=1/hs,Gh=[new L(1,1,1),new L(-1,1,1),new L(1,1,-1),new L(-1,1,-1),new L(0,hs,Ks),new L(0,hs,-Ks),new L(Ks,0,hs),new L(-Ks,0,hs),new L(hs,Ks,0),new L(-hs,Ks,0)],da=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Nl=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Nl,zl,Ol),e.scissorTest=!1,Ho(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ar||e.mapping===lr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Nl=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Rt,minFilter:Rt,generateMipmaps:!1,type:un,format:Bn,colorSpace:Gn,depthBuffer:!1},s=Wh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wh(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zg(r)),this._blurMaterial=$g(r,e,t)}return s}_compileMaterial(e){let t=new He(this._lodPlanes[0],e);this._renderer.compile(t,Fl)}_sceneToCubeUV(e,t,i,s){let o=new Lt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Vh),u.toneMapping=si,u.autoClear=!1;let m=new hr({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),v=new He(new qr,m),x=!1,p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,x=!0):(m.color.copy(Vh),x=!0);for(let d=0;d<6;d++){let y=d%3;y===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):y===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let g=this._cubeSize;Ho(s,y*g,d>2?g:0,g,g),u.setRenderTarget(s),x&&u.render(v,o),u.render(e,o)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===ar||e.mapping===lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new He(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Ho(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Fl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Gh[(s-1)%Gh.length];this._blur(e,s-1,s,r,a)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new He(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*fs-1),x=r/v,p=isFinite(r)?1+Math.floor(u*x):fs;p>fs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${fs}`);let d=[],y=0;for(let R=0;R<fs;++R){let C=R/x,Y=Math.exp(-C*C/2);d.push(Y),R===0?y+=Y:R<p&&(y+=2*Y)}for(let R=0;R<d.length;R++)d[R]=d[R]/y;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:g}=this;f.dTheta.value=v,f.mipInt.value=g-i;let _=this._sizeLods[s],T=3*_*(s>g-er?s-g+er:0),S=4*(this._cubeSize-_);Ho(t,T,S,3*_,2*_),l.setRenderTarget(t),l.render(h,Fl)}};function Zg(n){let e=[],t=[],i=[],s=n,r=n-er+1+Hh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-er?l=Hh[a-n+er-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,v=6,x=3,p=2,d=1,y=new Float32Array(x*v*m),g=new Float32Array(p*v*m),_=new Float32Array(d*v*m);for(let S=0;S<m;S++){let R=S%3*2/3-1,C=S>2?0:-1,Y=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];y.set(Y,x*v*S),g.set(f,p*v*S);let M=[S,S,S,S,S,S];_.set(M,d*v*S)}let T=new je;T.setAttribute("position",new jt(y,x)),T.setAttribute("uv",new jt(g,p)),T.setAttribute("faceIndex",new jt(_,d)),e.push(T),s>er&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Wh(n,e,t){let i=new Ct(n,e,t);return i.texture.mapping=Ta,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ho(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function $g(n,e,t){let i=new Float32Array(fs),s=new L(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:fs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:kc(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function qh(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kc(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Xh(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function kc(){return`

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
	`}function Kg(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Wl||l===ql,u=l===ar||l===lr;if(c||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let h=e.get(o);return t===null&&(t=new da(n)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),e.set(o,h),h.texture}else{if(e.has(o))return e.get(o).texture;{let h=o.image;if(c&&h&&h.height>0||u&&h&&s(h)){t===null&&(t=new da(n));let f=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Jg(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function jg(n,e,t,i){let s={},r=new WeakMap;function a(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let v in f.attributes)e.remove(f.attributes[v]);for(let v in f.morphAttributes){let x=f.morphAttributes[v];for(let p=0,d=x.length;p<d;p++)e.remove(x[p])}f.removeEventListener("dispose",a),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let v in f)e.update(f[v],n.ARRAY_BUFFER);let m=h.morphAttributes;for(let v in m){let x=m[v];for(let p=0,d=x.length;p<d;p++)e.update(x[p],n.ARRAY_BUFFER)}}function c(h){let f=[],m=h.index,v=h.attributes.position,x=0;if(m!==null){let y=m.array;x=m.version;for(let g=0,_=y.length;g<_;g+=3){let T=y[g+0],S=y[g+1],R=y[g+2];f.push(T,S,S,R,R,T)}}else if(v!==void 0){let y=v.array;x=v.version;for(let g=0,_=y.length/3-1;g<_;g+=3){let T=g+0,S=g+1,R=g+2;f.push(T,S,S,R,R,T)}}else return;let p=new(Nf(f)?ua:ca)(f,1);p.version=x;let d=r.get(h);d&&e.remove(d),r.set(h,p)}function u(h){let f=r.get(h);if(f){let m=h.index;m!==null&&f.version<m.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function Qg(n,e,t,i){let s=i.isWebGL2,r;function a(m){r=m}let o,l;function c(m){o=m.type,l=m.bytesPerElement}function u(m,v){n.drawElements(r,v,o,m*l),t.update(v,r,1)}function h(m,v,x){if(x===0)return;let p,d;if(s)p=n,d="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[d](r,v,o,m*l,x),t.update(v,r,x)}function f(m,v,x){if(x===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<x;d++)this.render(m[d]/l,v[d]);else{p.multiDrawElementsWEBGL(r,v,0,o,m,0,x);let d=0;for(let y=0;y<x;y++)d+=v[y];t.update(d,r,1)}}this.setMode=a,this.setIndex=c,this.render=u,this.renderInstances=h,this.renderMultiDraw=f}function e1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function t1(n,e){return n[0]-e[0]}function n1(n,e){return Math.abs(e[1])-Math.abs(n[1])}function i1(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,a=new Je,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,u,h){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let m=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,v=m!==void 0?m.length:0,x=r.get(u);if(x===void 0||x.count!==v){let D=function(){I.dispose(),r.delete(u),u.removeEventListener("dispose",D)};x!==void 0&&x.texture.dispose();let y=u.morphAttributes.position!==void 0,g=u.morphAttributes.normal!==void 0,_=u.morphAttributes.color!==void 0,T=u.morphAttributes.position||[],S=u.morphAttributes.normal||[],R=u.morphAttributes.color||[],C=0;y===!0&&(C=1),g===!0&&(C=2),_===!0&&(C=3);let Y=u.attributes.position.count*C,M=1;Y>e.maxTextureSize&&(M=Math.ceil(Y/e.maxTextureSize),Y=e.maxTextureSize);let A=new Float32Array(Y*M*4*v),I=new la(A,Y,M,v);I.type=Si,I.needsUpdate=!0;let Z=C*4;for(let k=0;k<v;k++){let X=T[k],ee=S[k],Q=R[k],te=Y*M*4*k;for(let ae=0;ae<X.count;ae++){let le=ae*Z;y===!0&&(a.fromBufferAttribute(X,ae),A[te+le+0]=a.x,A[te+le+1]=a.y,A[te+le+2]=a.z,A[te+le+3]=0),g===!0&&(a.fromBufferAttribute(ee,ae),A[te+le+4]=a.x,A[te+le+5]=a.y,A[te+le+6]=a.z,A[te+le+7]=0),_===!0&&(a.fromBufferAttribute(Q,ae),A[te+le+8]=a.x,A[te+le+9]=a.y,A[te+le+10]=a.z,A[te+le+11]=Q.itemSize===4?a.w:1)}}x={count:v,texture:I,size:new Me(Y,M)},r.set(u,x),u.addEventListener("dispose",D)}let p=0;for(let y=0;y<f.length;y++)p+=f[y];let d=u.morphTargetsRelative?1:1-p;h.getUniforms().setValue(n,"morphTargetBaseInfluence",d),h.getUniforms().setValue(n,"morphTargetInfluences",f),h.getUniforms().setValue(n,"morphTargetsTexture",x.texture,t),h.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{let m=f===void 0?0:f.length,v=i[u.id];if(v===void 0||v.length!==m){v=[];for(let g=0;g<m;g++)v[g]=[g,0];i[u.id]=v}for(let g=0;g<m;g++){let _=v[g];_[0]=g,_[1]=f[g]}v.sort(n1);for(let g=0;g<8;g++)g<m&&v[g][1]?(o[g][0]=v[g][0],o[g][1]=v[g][1]):(o[g][0]=Number.MAX_SAFE_INTEGER,o[g][1]=0);o.sort(t1);let x=u.morphAttributes.position,p=u.morphAttributes.normal,d=0;for(let g=0;g<8;g++){let _=o[g],T=_[0],S=_[1];T!==Number.MAX_SAFE_INTEGER&&S?(x&&u.getAttribute("morphTarget"+g)!==x[T]&&u.setAttribute("morphTarget"+g,x[T]),p&&u.getAttribute("morphNormal"+g)!==p[T]&&u.setAttribute("morphNormal"+g,p[T]),s[g]=S,d+=S):(x&&u.hasAttribute("morphTarget"+g)===!0&&u.deleteAttribute("morphTarget"+g),p&&u.hasAttribute("morphNormal"+g)===!0&&u.deleteAttribute("morphNormal"+g),s[g]=0)}let y=u.morphTargetsRelative?1:1-d;h.getUniforms().setValue(n,"morphTargetBaseInfluence",y),h.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function s1(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var pa=class extends kt{constructor(e,t,i,s,r,a,o,l,c,u){if(u=u!==void 0?u:ps,u!==ps&&u!==cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===ps&&(i=qi),i===void 0&&u===cr&&(i=ds),super(null,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Jt,this.minFilter=l!==void 0?l:Jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Bf=new kt,Hf=new pa(1,1);Hf.compareFunction=Uf;var Vf=new la,Gf=new $l,Wf=new ha,Yh=[],Zh=[],$h=new Float32Array(16),Kh=new Float32Array(9),Jh=new Float32Array(4);function xr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Yh[s];if(r===void 0&&(r=new Float32Array(s),Yh[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ht(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Vt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ra(n,e){let t=Zh[e];t===void 0&&(t=new Int32Array(e),Zh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function r1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function o1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2fv(this.addr,e),Vt(t,e)}}function a1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;n.uniform3fv(this.addr,e),Vt(t,e)}}function l1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4fv(this.addr,e),Vt(t,e)}}function c1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,i))return;Jh.set(i),n.uniformMatrix2fv(this.addr,!1,Jh),Vt(t,i)}}function u1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,i))return;Kh.set(i),n.uniformMatrix3fv(this.addr,!1,Kh),Vt(t,i)}}function h1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,i))return;$h.set(i),n.uniformMatrix4fv(this.addr,!1,$h),Vt(t,i)}}function f1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function d1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2iv(this.addr,e),Vt(t,e)}}function p1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3iv(this.addr,e),Vt(t,e)}}function m1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4iv(this.addr,e),Vt(t,e)}}function v1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function g1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2uiv(this.addr,e),Vt(t,e)}}function x1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3uiv(this.addr,e),Vt(t,e)}}function y1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4uiv(this.addr,e),Vt(t,e)}}function _1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Hf:Bf;t.setTexture2D(e||r,s)}function M1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Gf,s)}function w1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Wf,s)}function b1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Vf,s)}function E1(n){switch(n){case 5126:return r1;case 35664:return o1;case 35665:return a1;case 35666:return l1;case 35674:return c1;case 35675:return u1;case 35676:return h1;case 5124:case 35670:return f1;case 35667:case 35671:return d1;case 35668:case 35672:return p1;case 35669:case 35673:return m1;case 5125:return v1;case 36294:return g1;case 36295:return x1;case 36296:return y1;case 35678:case 36198:case 36298:case 36306:case 35682:return _1;case 35679:case 36299:case 36307:return M1;case 35680:case 36300:case 36308:case 36293:return w1;case 36289:case 36303:case 36311:case 36292:return b1}}function S1(n,e){n.uniform1fv(this.addr,e)}function T1(n,e){let t=xr(e,this.size,2);n.uniform2fv(this.addr,t)}function A1(n,e){let t=xr(e,this.size,3);n.uniform3fv(this.addr,t)}function R1(n,e){let t=xr(e,this.size,4);n.uniform4fv(this.addr,t)}function C1(n,e){let t=xr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function P1(n,e){let t=xr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function L1(n,e){let t=xr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function I1(n,e){n.uniform1iv(this.addr,e)}function D1(n,e){n.uniform2iv(this.addr,e)}function U1(n,e){n.uniform3iv(this.addr,e)}function F1(n,e){n.uniform4iv(this.addr,e)}function N1(n,e){n.uniform1uiv(this.addr,e)}function z1(n,e){n.uniform2uiv(this.addr,e)}function O1(n,e){n.uniform3uiv(this.addr,e)}function k1(n,e){n.uniform4uiv(this.addr,e)}function B1(n,e,t){let i=this.cache,s=e.length,r=Ra(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Bf,r[a])}function H1(n,e,t){let i=this.cache,s=e.length,r=Ra(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Gf,r[a])}function V1(n,e,t){let i=this.cache,s=e.length,r=Ra(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Wf,r[a])}function G1(n,e,t){let i=this.cache,s=e.length,r=Ra(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Vf,r[a])}function W1(n){switch(n){case 5126:return S1;case 35664:return T1;case 35665:return A1;case 35666:return R1;case 35674:return C1;case 35675:return P1;case 35676:return L1;case 5124:case 35670:return I1;case 35667:case 35671:return D1;case 35668:case 35672:return U1;case 35669:case 35673:return F1;case 5125:return N1;case 36294:return z1;case 36295:return O1;case 36296:return k1;case 35678:case 36198:case 36298:case 36306:case 35682:return B1;case 35679:case 36299:case 36307:return H1;case 35680:case 36300:case 36308:case 36293:return V1;case 36289:case 36303:case 36311:case 36292:return G1}}var jl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=E1(t.type)}},Ql=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=W1(t.type)}},ec=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},kl=/(\w+)(\])?(\[|\.)?/g;function jh(n,e){n.seq.push(e),n.map[e.id]=e}function q1(n,e,t){let i=n.name,s=i.length;for(kl.lastIndex=0;;){let r=kl.exec(i),a=kl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){jh(t,c===void 0?new jl(o,n,e):new Ql(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new ec(o),jh(t,h)),t=h}}}var or=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);q1(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Qh(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var X1=37297,Y1=0;function Z1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function $1(n){let e=vt.getPrimaries(vt.workingColorSpace),t=vt.getPrimaries(n),i;switch(e===t?i="":e===na&&t===ta?i="LinearDisplayP3ToLinearSRGB":e===ta&&t===na&&(i="LinearSRGBToLinearDisplayP3"),n){case Gn:case Aa:return[i,"LinearTransferOETF"];case zt:case Nc:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function ef(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Z1(n.getShaderSource(e),a)}else return s}function K1(n,e){let t=$1(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function J1(n,e){let t;switch(e){case nm:t="Linear";break;case im:t="Reinhard";break;case sm:t="OptimizedCineon";break;case rm:t="ACESFilmic";break;case am:t="AgX";break;case om:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function j1(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.alphaToCoverage||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(tr).join(`
`)}function Q1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tr).join(`
`)}function ex(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function tx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function tr(n){return n!==""}function tf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function tc(n){return n.replace(nx,sx)}var ix=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function sx(n,e){let t=tt[e];if(t===void 0){let i=ix.get(e);if(i!==void 0)t=tt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return tc(t)}var rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sf(n){return n.replace(rx,ox)}function ox(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function ax(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===bf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Fp?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===wi&&(e="SHADOWMAP_TYPE_VSM"),e}function lx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ar:case lr:e="ENVMAP_TYPE_CUBE";break;case Ta:e="ENVMAP_TYPE_CUBE_UV";break}return e}function cx(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===lr&&(e="ENVMAP_MODE_REFRACTION"),e}function ux(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ef:e="ENVMAP_BLENDING_MULTIPLY";break;case em:e="ENVMAP_BLENDING_MIX";break;case tm:e="ENVMAP_BLENDING_ADD";break}return e}function hx(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function fx(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=ax(t),c=lx(t),u=cx(t),h=ux(t),f=hx(t),m=t.isWebGL2?"":j1(t),v=Q1(t),x=ex(r),p=s.createProgram(),d,y,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(tr).join(`
`),d.length>0&&(d+=`
`),y=[m,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(tr).join(`
`),y.length>0&&(y+=`
`)):(d=[rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tr).join(`
`),y=[m,rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?tt.tonemapping_pars_fragment:"",t.toneMapping!==si?J1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,K1("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(tr).join(`
`)),a=tc(a),a=tf(a,t),a=nf(a,t),o=tc(o),o=tf(o,t),o=nf(o,t),a=sf(a),o=sf(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,d=[v,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let _=g+d+a,T=g+y+o,S=Qh(s,s.VERTEX_SHADER,_),R=Qh(s,s.FRAGMENT_SHADER,T);s.attachShader(p,S),s.attachShader(p,R),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function C(I){if(n.debug.checkShaderErrors){let Z=s.getProgramInfoLog(p).trim(),D=s.getShaderInfoLog(S).trim(),k=s.getShaderInfoLog(R).trim(),X=!0,ee=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,S,R);else{let Q=ef(s,S,"vertex"),te=ef(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+Z+`
`+Q+`
`+te)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(D===""||k==="")&&(ee=!1);ee&&(I.diagnostics={runnable:X,programLog:Z,vertexShader:{log:D,prefix:d},fragmentShader:{log:k,prefix:y}})}s.deleteShader(S),s.deleteShader(R),Y=new or(s,p),M=tx(s,p)}let Y;this.getUniforms=function(){return Y===void 0&&C(this),Y};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,X1)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Y1++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=R,this}var dx=0,nc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ic(e),t.set(e,i)),i}},ic=class{constructor(e){this.id=dx++,this.code=e,this.usedTimes=0}};function px(n,e,t,i,s,r,a){let o=new Wr,l=new nc,c=new Set,u=[],h=s.isWebGL2,f=s.logarithmicDepthBuffer,m=s.vertexTextures,v=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(M){return c.add(M),M===0?"uv":`uv${M}`}function d(M,A,I,Z,D){let k=Z.fog,X=D.geometry,ee=M.isMeshStandardMaterial?Z.environment:null,Q=(M.isMeshStandardMaterial?t:e).get(M.envMap||ee),te=Q&&Q.mapping===Ta?Q.image.height:null,ae=x[M.type];M.precision!==null&&(v=s.getMaxPrecision(M.precision),v!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",v,"instead."));let le=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,fe=le!==void 0?le.length:0,_e=0;X.morphAttributes.position!==void 0&&(_e=1),X.morphAttributes.normal!==void 0&&(_e=2),X.morphAttributes.color!==void 0&&(_e=3);let G,z,B,H;if(ae){let dt=ii[ae];G=dt.vertexShader,z=dt.fragmentShader}else G=M.vertexShader,z=M.fragmentShader,l.update(M),B=l.getVertexShaderID(M),H=l.getFragmentShaderID(M);let K=n.getRenderTarget(),$=D.isInstancedMesh===!0,de=D.isBatchedMesh===!0,ce=!!M.map,w=!!M.matcap,W=!!Q,F=!!M.aoMap,N=!!M.lightMap,P=!!M.bumpMap,q=!!M.normalMap,j=!!M.displacementMap,b=!!M.emissiveMap,E=!!M.metalnessMap,V=!!M.roughnessMap,ne=M.anisotropy>0,ie=M.clearcoat>0,re=M.iridescence>0,be=M.sheen>0,ye=M.transmission>0,Ce=ne&&!!M.anisotropyMap,De=ie&&!!M.clearcoatMap,Pe=ie&&!!M.clearcoatNormalMap,J=ie&&!!M.clearcoatRoughnessMap,me=re&&!!M.iridescenceMap,Re=re&&!!M.iridescenceThicknessMap,oe=be&&!!M.sheenColorMap,ve=be&&!!M.sheenRoughnessMap,xe=!!M.specularMap,Fe=!!M.specularColorMap,Le=!!M.specularIntensityMap,Ue=ye&&!!M.transmissionMap,ke=ye&&!!M.thicknessMap,Ve=!!M.gradientMap,O=!!M.alphaMap,Te=M.alphaTest>0,Ae=!!M.alphaHash,Be=!!M.extensions,Ne=si;M.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ne=n.toneMapping);let rt={isWebGL2:h,shaderID:ae,shaderType:M.type,shaderName:M.name,vertexShader:G,fragmentShader:z,defines:M.defines,customVertexShaderID:B,customFragmentShaderID:H,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:v,batching:de,instancing:$,instancingColor:$&&D.instanceColor!==null,supportsVertexTextures:m,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Gn,alphaToCoverage:!!M.alphaToCoverage,map:ce,matcap:w,envMap:W,envMapMode:W&&Q.mapping,envMapCubeUVHeight:te,aoMap:F,lightMap:N,bumpMap:P,normalMap:q,displacementMap:m&&j,emissiveMap:b,normalMapObjectSpace:q&&M.normalMapType===ym,normalMapTangentSpace:q&&M.normalMapType===xm,metalnessMap:E,roughnessMap:V,anisotropy:ne,anisotropyMap:Ce,clearcoat:ie,clearcoatMap:De,clearcoatNormalMap:Pe,clearcoatRoughnessMap:J,iridescence:re,iridescenceMap:me,iridescenceThicknessMap:Re,sheen:be,sheenColorMap:oe,sheenRoughnessMap:ve,specularMap:xe,specularColorMap:Fe,specularIntensityMap:Le,transmission:ye,transmissionMap:Ue,thicknessMap:ke,gradientMap:Ve,opaque:M.transparent===!1&&M.blending===ir&&M.alphaToCoverage===!1,alphaMap:O,alphaTest:Te,alphaHash:Ae,combine:M.combine,mapUv:ce&&p(M.map.channel),aoMapUv:F&&p(M.aoMap.channel),lightMapUv:N&&p(M.lightMap.channel),bumpMapUv:P&&p(M.bumpMap.channel),normalMapUv:q&&p(M.normalMap.channel),displacementMapUv:j&&p(M.displacementMap.channel),emissiveMapUv:b&&p(M.emissiveMap.channel),metalnessMapUv:E&&p(M.metalnessMap.channel),roughnessMapUv:V&&p(M.roughnessMap.channel),anisotropyMapUv:Ce&&p(M.anisotropyMap.channel),clearcoatMapUv:De&&p(M.clearcoatMap.channel),clearcoatNormalMapUv:Pe&&p(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&p(M.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&p(M.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&p(M.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&p(M.sheenColorMap.channel),sheenRoughnessMapUv:ve&&p(M.sheenRoughnessMap.channel),specularMapUv:xe&&p(M.specularMap.channel),specularColorMapUv:Fe&&p(M.specularColorMap.channel),specularIntensityMapUv:Le&&p(M.specularIntensityMap.channel),transmissionMapUv:Ue&&p(M.transmissionMap.channel),thicknessMapUv:ke&&p(M.thicknessMap.channel),alphaMapUv:O&&p(M.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(q||ne),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!X.attributes.uv&&(ce||O),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:D.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:_e,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ne,useLegacyLights:n._useLegacyLights,decodeVideoTexture:ce&&M.map.isVideoTexture===!0&&vt.getTransfer(M.map.colorSpace)===wt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===it,flipSided:M.side===rn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:Be&&M.extensions.derivatives===!0,extensionFragDepth:Be&&M.extensions.fragDepth===!0,extensionDrawBuffers:Be&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:Be&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Be&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:Be&&M.extensions.multiDraw===!0&&i.has("WEBGL_multi_draw"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return rt.vertexUv1s=c.has(1),rt.vertexUv2s=c.has(2),rt.vertexUv3s=c.has(3),c.clear(),rt}function y(M){let A=[];if(M.shaderID?A.push(M.shaderID):(A.push(M.customVertexShaderID),A.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)A.push(I),A.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(g(A,M),_(A,M),A.push(n.outputColorSpace)),A.push(M.customProgramCacheKey),A.join()}function g(M,A){M.push(A.precision),M.push(A.outputColorSpace),M.push(A.envMapMode),M.push(A.envMapCubeUVHeight),M.push(A.mapUv),M.push(A.alphaMapUv),M.push(A.lightMapUv),M.push(A.aoMapUv),M.push(A.bumpMapUv),M.push(A.normalMapUv),M.push(A.displacementMapUv),M.push(A.emissiveMapUv),M.push(A.metalnessMapUv),M.push(A.roughnessMapUv),M.push(A.anisotropyMapUv),M.push(A.clearcoatMapUv),M.push(A.clearcoatNormalMapUv),M.push(A.clearcoatRoughnessMapUv),M.push(A.iridescenceMapUv),M.push(A.iridescenceThicknessMapUv),M.push(A.sheenColorMapUv),M.push(A.sheenRoughnessMapUv),M.push(A.specularMapUv),M.push(A.specularColorMapUv),M.push(A.specularIntensityMapUv),M.push(A.transmissionMapUv),M.push(A.thicknessMapUv),M.push(A.combine),M.push(A.fogExp2),M.push(A.sizeAttenuation),M.push(A.morphTargetsCount),M.push(A.morphAttributeCount),M.push(A.numDirLights),M.push(A.numPointLights),M.push(A.numSpotLights),M.push(A.numSpotLightMaps),M.push(A.numHemiLights),M.push(A.numRectAreaLights),M.push(A.numDirLightShadows),M.push(A.numPointLightShadows),M.push(A.numSpotLightShadows),M.push(A.numSpotLightShadowsWithMaps),M.push(A.numLightProbes),M.push(A.shadowMapType),M.push(A.toneMapping),M.push(A.numClippingPlanes),M.push(A.numClipIntersection),M.push(A.depthPacking)}function _(M,A){o.disableAll(),A.isWebGL2&&o.enable(0),A.supportsVertexTextures&&o.enable(1),A.instancing&&o.enable(2),A.instancingColor&&o.enable(3),A.matcap&&o.enable(4),A.envMap&&o.enable(5),A.normalMapObjectSpace&&o.enable(6),A.normalMapTangentSpace&&o.enable(7),A.clearcoat&&o.enable(8),A.iridescence&&o.enable(9),A.alphaTest&&o.enable(10),A.vertexColors&&o.enable(11),A.vertexAlphas&&o.enable(12),A.vertexUv1s&&o.enable(13),A.vertexUv2s&&o.enable(14),A.vertexUv3s&&o.enable(15),A.vertexTangents&&o.enable(16),A.anisotropy&&o.enable(17),A.alphaHash&&o.enable(18),A.batching&&o.enable(19),M.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.skinning&&o.enable(4),A.morphTargets&&o.enable(5),A.morphNormals&&o.enable(6),A.morphColors&&o.enable(7),A.premultipliedAlpha&&o.enable(8),A.shadowMapEnabled&&o.enable(9),A.useLegacyLights&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.alphaToCoverage&&o.enable(20),M.push(o.mask)}function T(M){let A=x[M.type],I;if(A){let Z=ii[A];I=i0.clone(Z.uniforms)}else I=M.uniforms;return I}function S(M,A){let I;for(let Z=0,D=u.length;Z<D;Z++){let k=u[Z];if(k.cacheKey===A){I=k,++I.usedTimes;break}}return I===void 0&&(I=new fx(n,A,M,r),u.push(I)),I}function R(M){if(--M.usedTimes===0){let A=u.indexOf(M);u[A]=u[u.length-1],u.pop(),M.destroy()}}function C(M){l.remove(M)}function Y(){l.dispose()}return{getParameters:d,getProgramCacheKey:y,getUniforms:T,acquireProgram:S,releaseProgram:R,releaseShaderCache:C,programs:u,dispose:Y}}function mx(){let n=new WeakMap;function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function t(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function vx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function of(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function af(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h,f,m,v,x,p){let d=n[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:m,groupOrder:v,renderOrder:h.renderOrder,z:x,group:p},n[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=m,d.groupOrder=v,d.renderOrder=h.renderOrder,d.z=x,d.group=p),e++,d}function o(h,f,m,v,x,p){let d=a(h,f,m,v,x,p);m.transmission>0?i.push(d):m.transparent===!0?s.push(d):t.push(d)}function l(h,f,m,v,x,p){let d=a(h,f,m,v,x,p);m.transmission>0?i.unshift(d):m.transparent===!0?s.unshift(d):t.unshift(d)}function c(h,f){t.length>1&&t.sort(h||vx),i.length>1&&i.sort(f||of),s.length>1&&s.sort(f||of)}function u(){for(let h=e,f=n.length;h<f;h++){let m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function gx(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new af,n.set(i,[a])):s>=r.length?(a=new af,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function xx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Oe};break;case"SpotLight":t={position:new L,direction:new L,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function yx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var _x=0;function Mx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function wx(n,e){let t=new xx,i=yx(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new L);let r=new L,a=new ut,o=new ut;function l(u,h){let f=0,m=0,v=0;for(let I=0;I<9;I++)s.probe[I].set(0,0,0);let x=0,p=0,d=0,y=0,g=0,_=0,T=0,S=0,R=0,C=0,Y=0;u.sort(Mx);let M=h===!0?Math.PI:1;for(let I=0,Z=u.length;I<Z;I++){let D=u[I],k=D.color,X=D.intensity,ee=D.distance,Q=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)f+=k.r*X*M,m+=k.g*X*M,v+=k.b*X*M;else if(D.isLightProbe){for(let te=0;te<9;te++)s.probe[te].addScaledVector(D.sh.coefficients[te],X);Y++}else if(D.isDirectionalLight){let te=t.get(D);if(te.color.copy(D.color).multiplyScalar(D.intensity*M),D.castShadow){let ae=D.shadow,le=i.get(D);le.shadowBias=ae.bias,le.shadowNormalBias=ae.normalBias,le.shadowRadius=ae.radius,le.shadowMapSize=ae.mapSize,s.directionalShadow[x]=le,s.directionalShadowMap[x]=Q,s.directionalShadowMatrix[x]=D.shadow.matrix,_++}s.directional[x]=te,x++}else if(D.isSpotLight){let te=t.get(D);te.position.setFromMatrixPosition(D.matrixWorld),te.color.copy(k).multiplyScalar(X*M),te.distance=ee,te.coneCos=Math.cos(D.angle),te.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),te.decay=D.decay,s.spot[d]=te;let ae=D.shadow;if(D.map&&(s.spotLightMap[R]=D.map,R++,ae.updateMatrices(D),D.castShadow&&C++),s.spotLightMatrix[d]=ae.matrix,D.castShadow){let le=i.get(D);le.shadowBias=ae.bias,le.shadowNormalBias=ae.normalBias,le.shadowRadius=ae.radius,le.shadowMapSize=ae.mapSize,s.spotShadow[d]=le,s.spotShadowMap[d]=Q,S++}d++}else if(D.isRectAreaLight){let te=t.get(D);te.color.copy(k).multiplyScalar(X),te.halfWidth.set(D.width*.5,0,0),te.halfHeight.set(0,D.height*.5,0),s.rectArea[y]=te,y++}else if(D.isPointLight){let te=t.get(D);if(te.color.copy(D.color).multiplyScalar(D.intensity*M),te.distance=D.distance,te.decay=D.decay,D.castShadow){let ae=D.shadow,le=i.get(D);le.shadowBias=ae.bias,le.shadowNormalBias=ae.normalBias,le.shadowRadius=ae.radius,le.shadowMapSize=ae.mapSize,le.shadowCameraNear=ae.camera.near,le.shadowCameraFar=ae.camera.far,s.pointShadow[p]=le,s.pointShadowMap[p]=Q,s.pointShadowMatrix[p]=D.shadow.matrix,T++}s.point[p]=te,p++}else if(D.isHemisphereLight){let te=t.get(D);te.skyColor.copy(D.color).multiplyScalar(X*M),te.groundColor.copy(D.groundColor).multiplyScalar(X*M),s.hemi[g]=te,g++}}y>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ie.LTC_FLOAT_1,s.rectAreaLTC2=Ie.LTC_FLOAT_2):(s.rectAreaLTC1=Ie.LTC_HALF_1,s.rectAreaLTC2=Ie.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ie.LTC_FLOAT_1,s.rectAreaLTC2=Ie.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ie.LTC_HALF_1,s.rectAreaLTC2=Ie.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=m,s.ambient[2]=v;let A=s.hash;(A.directionalLength!==x||A.pointLength!==p||A.spotLength!==d||A.rectAreaLength!==y||A.hemiLength!==g||A.numDirectionalShadows!==_||A.numPointShadows!==T||A.numSpotShadows!==S||A.numSpotMaps!==R||A.numLightProbes!==Y)&&(s.directional.length=x,s.spot.length=d,s.rectArea.length=y,s.point.length=p,s.hemi.length=g,s.directionalShadow.length=_,s.directionalShadowMap.length=_,s.pointShadow.length=T,s.pointShadowMap.length=T,s.spotShadow.length=S,s.spotShadowMap.length=S,s.directionalShadowMatrix.length=_,s.pointShadowMatrix.length=T,s.spotLightMatrix.length=S+R-C,s.spotLightMap.length=R,s.numSpotLightShadowsWithMaps=C,s.numLightProbes=Y,A.directionalLength=x,A.pointLength=p,A.spotLength=d,A.rectAreaLength=y,A.hemiLength=g,A.numDirectionalShadows=_,A.numPointShadows=T,A.numSpotShadows=S,A.numSpotMaps=R,A.numLightProbes=Y,s.version=_x++)}function c(u,h){let f=0,m=0,v=0,x=0,p=0,d=h.matrixWorldInverse;for(let y=0,g=u.length;y<g;y++){let _=u[y];if(_.isDirectionalLight){let T=s.directional[f];T.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(d),f++}else if(_.isSpotLight){let T=s.spot[v];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(d),T.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(d),v++}else if(_.isRectAreaLight){let T=s.rectArea[x];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(d),o.identity(),a.copy(_.matrixWorld),a.premultiply(d),o.extractRotation(a),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let T=s.point[m];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(d),m++}else if(_.isHemisphereLight){let T=s.hemi[p];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(d),p++}}}return{setup:l,setupView:c,state:s}}function lf(n,e){let t=new wx(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function a(h){i.push(h)}function o(h){s.push(h)}function l(h){t.setup(i,h)}function c(h){t.setupView(i,h)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function bx(n,e){let t=new WeakMap;function i(r,a=0){let o=t.get(r),l;return o===void 0?(l=new lf(n,e),t.set(r,[l])):a>=o.length?(l=new lf(n,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:i,dispose:s}}var sc=class extends Ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rc=class extends Ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ex=`void main() {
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
}`;function Tx(n,e,t){let i=new fa,s=new Me,r=new Me,a=new Je,o=new sc({depthPacking:gm}),l=new rc,c={},u=t.maxTextureSize,h={[Zi]:rn,[rn]:Zi,[it]:it},f=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:Ex,fragmentShader:Sx}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let v=new je;v.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new He(v,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bf;let d=this.type;this.render=function(S,R,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let Y=n.getRenderTarget(),M=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Hn),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let Z=d!==wi&&this.type===wi,D=d===wi&&this.type!==wi;for(let k=0,X=S.length;k<X;k++){let ee=S[k],Q=ee.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let te=Q.getFrameExtents();if(s.multiply(te),r.copy(Q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/te.x),s.x=r.x*te.x,Q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/te.y),s.y=r.y*te.y,Q.mapSize.y=r.y)),Q.map===null||Z===!0||D===!0){let le=this.type!==wi?{minFilter:Jt,magFilter:Jt}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Ct(s.x,s.y,le),Q.map.texture.name=ee.name+".shadowMap",Q.camera.updateProjectionMatrix()}n.setRenderTarget(Q.map),n.clear();let ae=Q.getViewportCount();for(let le=0;le<ae;le++){let fe=Q.getViewport(le);a.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),I.viewport(a),Q.updateMatrices(ee,le),i=Q.getFrustum(),_(R,C,Q.camera,ee,this.type)}Q.isPointLightShadow!==!0&&this.type===wi&&y(Q,C),Q.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(Y,M,A)};function y(S,R){let C=e.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ct(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(R,null,C,f,x,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value=S.mapSize,m.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(R,null,C,m,x,null)}function g(S,R,C,Y){let M=null,A=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)M=A;else if(M=C.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let I=M.uuid,Z=R.uuid,D=c[I];D===void 0&&(D={},c[I]=D);let k=D[Z];k===void 0&&(k=M.clone(),D[Z]=k,R.addEventListener("dispose",T)),M=k}if(M.visible=R.visible,M.wireframe=R.wireframe,Y===wi?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:h[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let I=n.properties.get(M);I.light=C}return M}function _(S,R,C,Y,M){if(S.visible===!1)return;if(S.layers.test(R.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===wi)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let Z=e.update(S),D=S.material;if(Array.isArray(D)){let k=Z.groups;for(let X=0,ee=k.length;X<ee;X++){let Q=k[X],te=D[Q.materialIndex];if(te&&te.visible){let ae=g(S,te,Y,M);S.onBeforeShadow(n,S,R,C,Z,ae,Q),n.renderBufferDirect(C,null,Z,ae,S,Q),S.onAfterShadow(n,S,R,C,Z,ae,Q)}}}else if(D.visible){let k=g(S,D,Y,M);S.onBeforeShadow(n,S,R,C,Z,k,null),n.renderBufferDirect(C,null,Z,k,S,null),S.onAfterShadow(n,S,R,C,Z,k,null)}}let I=S.children;for(let Z=0,D=I.length;Z<D;Z++)_(I[Z],R,C,Y,M)}function T(S){S.target.removeEventListener("dispose",T);for(let C in c){let Y=c[C],M=S.target.uuid;M in Y&&(Y[M].dispose(),delete Y[M])}}}function Ax(n,e,t){let i=t.isWebGL2;function s(){let O=!1,Te=new Je,Ae=null,Be=new Je(0,0,0,0);return{setMask:function(Ne){Ae!==Ne&&!O&&(n.colorMask(Ne,Ne,Ne,Ne),Ae=Ne)},setLocked:function(Ne){O=Ne},setClear:function(Ne,rt,dt,Dt,An){An===!0&&(Ne*=Dt,rt*=Dt,dt*=Dt),Te.set(Ne,rt,dt,Dt),Be.equals(Te)===!1&&(n.clearColor(Ne,rt,dt,Dt),Be.copy(Te))},reset:function(){O=!1,Ae=null,Be.set(-1,0,0,0)}}}function r(){let O=!1,Te=null,Ae=null,Be=null;return{setTest:function(Ne){Ne?$(n.DEPTH_TEST):de(n.DEPTH_TEST)},setMask:function(Ne){Te!==Ne&&!O&&(n.depthMask(Ne),Te=Ne)},setFunc:function(Ne){if(Ae!==Ne){switch(Ne){case Yp:n.depthFunc(n.NEVER);break;case Zp:n.depthFunc(n.ALWAYS);break;case $p:n.depthFunc(n.LESS);break;case Jo:n.depthFunc(n.LEQUAL);break;case Kp:n.depthFunc(n.EQUAL);break;case Jp:n.depthFunc(n.GEQUAL);break;case jp:n.depthFunc(n.GREATER);break;case Qp:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ae=Ne}},setLocked:function(Ne){O=Ne},setClear:function(Ne){Be!==Ne&&(n.clearDepth(Ne),Be=Ne)},reset:function(){O=!1,Te=null,Ae=null,Be=null}}}function a(){let O=!1,Te=null,Ae=null,Be=null,Ne=null,rt=null,dt=null,Dt=null,An=null;return{setTest:function(yt){O||(yt?$(n.STENCIL_TEST):de(n.STENCIL_TEST))},setMask:function(yt){Te!==yt&&!O&&(n.stencilMask(yt),Te=yt)},setFunc:function(yt,on,ni){(Ae!==yt||Be!==on||Ne!==ni)&&(n.stencilFunc(yt,on,ni),Ae=yt,Be=on,Ne=ni)},setOp:function(yt,on,ni){(rt!==yt||dt!==on||Dt!==ni)&&(n.stencilOp(yt,on,ni),rt=yt,dt=on,Dt=ni)},setLocked:function(yt){O=yt},setClear:function(yt){An!==yt&&(n.clearStencil(yt),An=yt)},reset:function(){O=!1,Te=null,Ae=null,Be=null,Ne=null,rt=null,dt=null,Dt=null,An=null}}}let o=new s,l=new r,c=new a,u=new WeakMap,h=new WeakMap,f={},m={},v=new WeakMap,x=[],p=null,d=!1,y=null,g=null,_=null,T=null,S=null,R=null,C=null,Y=new Oe(0,0,0),M=0,A=!1,I=null,Z=null,D=null,k=null,X=null,ee=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,te=0,ae=n.getParameter(n.VERSION);ae.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(ae)[1]),Q=te>=1):ae.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ae)[1]),Q=te>=2);let le=null,fe={},_e=n.getParameter(n.SCISSOR_BOX),G=n.getParameter(n.VIEWPORT),z=new Je().fromArray(_e),B=new Je().fromArray(G);function H(O,Te,Ae,Be){let Ne=new Uint8Array(4),rt=n.createTexture();n.bindTexture(O,rt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let dt=0;dt<Ae;dt++)i&&(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)?n.texImage3D(Te,0,n.RGBA,1,1,Be,0,n.RGBA,n.UNSIGNED_BYTE,Ne):n.texImage2D(Te+dt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ne);return rt}let K={};K[n.TEXTURE_2D]=H(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=H(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(K[n.TEXTURE_2D_ARRAY]=H(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=H(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),$(n.DEPTH_TEST),l.setFunc(Jo),j(!1),b(Bu),$(n.CULL_FACE),P(Hn);function $(O){f[O]!==!0&&(n.enable(O),f[O]=!0)}function de(O){f[O]!==!1&&(n.disable(O),f[O]=!1)}function ce(O,Te){return m[O]!==Te?(n.bindFramebuffer(O,Te),m[O]=Te,i&&(O===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=Te),O===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=Te)),!0):!1}function w(O,Te){let Ae=x,Be=!1;if(O)if(Ae=v.get(Te),Ae===void 0&&(Ae=[],v.set(Te,Ae)),O.isWebGLMultipleRenderTargets){let Ne=O.texture;if(Ae.length!==Ne.length||Ae[0]!==n.COLOR_ATTACHMENT0){for(let rt=0,dt=Ne.length;rt<dt;rt++)Ae[rt]=n.COLOR_ATTACHMENT0+rt;Ae.length=Ne.length,Be=!0}}else Ae[0]!==n.COLOR_ATTACHMENT0&&(Ae[0]=n.COLOR_ATTACHMENT0,Be=!0);else Ae[0]!==n.BACK&&(Ae[0]=n.BACK,Be=!0);Be&&(t.isWebGL2?n.drawBuffers(Ae):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Ae))}function W(O){return p!==O?(n.useProgram(O),p=O,!0):!1}let F={[Ei]:n.FUNC_ADD,[Np]:n.FUNC_SUBTRACT,[zp]:n.FUNC_REVERSE_SUBTRACT};if(i)F[Gu]=n.MIN,F[Ko]=n.MAX;else{let O=e.get("EXT_blend_minmax");O!==null&&(F[Gu]=O.MIN_EXT,F[Ko]=O.MAX_EXT)}let N={[Ms]:n.ZERO,[bt]:n.ONE,[Op]:n.SRC_COLOR,[vs]:n.SRC_ALPHA,[Wp]:n.SRC_ALPHA_SATURATE,[Vp]:n.DST_COLOR,[Bp]:n.DST_ALPHA,[kp]:n.ONE_MINUS_SRC_COLOR,[Vn]:n.ONE_MINUS_SRC_ALPHA,[Gp]:n.ONE_MINUS_DST_COLOR,[Hp]:n.ONE_MINUS_DST_ALPHA,[qp]:n.CONSTANT_COLOR,[Xp]:n.ONE_MINUS_CONSTANT_COLOR,[Dc]:n.CONSTANT_ALPHA,[Uc]:n.ONE_MINUS_CONSTANT_ALPHA};function P(O,Te,Ae,Be,Ne,rt,dt,Dt,An,yt){if(O===Hn){d===!0&&(de(n.BLEND),d=!1);return}if(d===!1&&($(n.BLEND),d=!0),O!==Zt){if(O!==y||yt!==A){if((g!==Ei||S!==Ei)&&(n.blendEquation(n.FUNC_ADD),g=Ei,S=Ei),yt)switch(O){case ir:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cn:n.blendFunc(n.ONE,n.ONE);break;case Hu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ir:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Hu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}_=null,T=null,R=null,C=null,Y.set(0,0,0),M=0,y=O,A=yt}return}Ne=Ne||Te,rt=rt||Ae,dt=dt||Be,(Te!==g||Ne!==S)&&(n.blendEquationSeparate(F[Te],F[Ne]),g=Te,S=Ne),(Ae!==_||Be!==T||rt!==R||dt!==C)&&(n.blendFuncSeparate(N[Ae],N[Be],N[rt],N[dt]),_=Ae,T=Be,R=rt,C=dt),(Dt.equals(Y)===!1||An!==M)&&(n.blendColor(Dt.r,Dt.g,Dt.b,An),Y.copy(Dt),M=An),y=O,A=!1}function q(O,Te){O.side===it?de(n.CULL_FACE):$(n.CULL_FACE);let Ae=O.side===rn;Te&&(Ae=!Ae),j(Ae),O.blending===ir&&O.transparent===!1?P(Hn):P(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),l.setFunc(O.depthFunc),l.setTest(O.depthTest),l.setMask(O.depthWrite),o.setMask(O.colorWrite);let Be=O.stencilWrite;c.setTest(Be),Be&&(c.setMask(O.stencilWriteMask),c.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),c.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),V(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):de(n.SAMPLE_ALPHA_TO_COVERAGE)}function j(O){I!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),I=O)}function b(O){O!==Dp?($(n.CULL_FACE),O!==Z&&(O===Bu?n.cullFace(n.BACK):O===Up?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):de(n.CULL_FACE),Z=O}function E(O){O!==D&&(Q&&n.lineWidth(O),D=O)}function V(O,Te,Ae){O?($(n.POLYGON_OFFSET_FILL),(k!==Te||X!==Ae)&&(n.polygonOffset(Te,Ae),k=Te,X=Ae)):de(n.POLYGON_OFFSET_FILL)}function ne(O){O?$(n.SCISSOR_TEST):de(n.SCISSOR_TEST)}function ie(O){O===void 0&&(O=n.TEXTURE0+ee-1),le!==O&&(n.activeTexture(O),le=O)}function re(O,Te,Ae){Ae===void 0&&(le===null?Ae=n.TEXTURE0+ee-1:Ae=le);let Be=fe[Ae];Be===void 0&&(Be={type:void 0,texture:void 0},fe[Ae]=Be),(Be.type!==O||Be.texture!==Te)&&(le!==Ae&&(n.activeTexture(Ae),le=Ae),n.bindTexture(O,Te||K[O]),Be.type=O,Be.texture=Te)}function be(){let O=fe[le];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ye(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ce(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function De(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pe(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function me(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Re(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function oe(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ve(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xe(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Fe(O){z.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),z.copy(O))}function Le(O){B.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),B.copy(O))}function Ue(O,Te){let Ae=h.get(Te);Ae===void 0&&(Ae=new WeakMap,h.set(Te,Ae));let Be=Ae.get(O);Be===void 0&&(Be=n.getUniformBlockIndex(Te,O.name),Ae.set(O,Be))}function ke(O,Te){let Be=h.get(Te).get(O);u.get(Te)!==Be&&(n.uniformBlockBinding(Te,Be,O.__bindingPointIndex),u.set(Te,Be))}function Ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},le=null,fe={},m={},v=new WeakMap,x=[],p=null,d=!1,y=null,g=null,_=null,T=null,S=null,R=null,C=null,Y=new Oe(0,0,0),M=0,A=!1,I=null,Z=null,D=null,k=null,X=null,z.set(0,0,n.canvas.width,n.canvas.height),B.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:$,disable:de,bindFramebuffer:ce,drawBuffers:w,useProgram:W,setBlending:P,setMaterial:q,setFlipSided:j,setCullFace:b,setLineWidth:E,setPolygonOffset:V,setScissorTest:ne,activeTexture:ie,bindTexture:re,unbindTexture:be,compressedTexImage2D:ye,compressedTexImage3D:Ce,texImage2D:ve,texImage3D:xe,updateUBOMapping:Ue,uniformBlockBinding:ke,texStorage2D:Re,texStorage3D:oe,texSubImage2D:De,texSubImage3D:Pe,compressedTexSubImage2D:J,compressedTexSubImage3D:me,scissor:Fe,viewport:Le,reset:Ve}}function Rx(n,e,t,i,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,h,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(b,E){return m?new OffscreenCanvas(b,E):ra("canvas")}function x(b,E,V,ne){let ie=1;if((b.width>ne||b.height>ne)&&(ie=ne/Math.max(b.width,b.height)),ie<1||E===!0)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap){let re=E?sa:Math.floor,be=re(ie*b.width),ye=re(ie*b.height);h===void 0&&(h=v(be,ye));let Ce=V?v(be,ye):h;return Ce.width=be,Ce.height=ye,Ce.getContext("2d").drawImage(b,0,0,be,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+be+"x"+ye+")."),Ce}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),b;return b}function p(b){return Yl(b.width)&&Yl(b.height)}function d(b){return o?!1:b.wrapS!==kn||b.wrapT!==kn||b.minFilter!==Jt&&b.minFilter!==Rt}function y(b,E){return b.generateMipmaps&&E&&b.minFilter!==Jt&&b.minFilter!==Rt}function g(b){n.generateMipmap(b)}function _(b,E,V,ne,ie=!1){if(o===!1)return E;if(b!==null){if(n[b]!==void 0)return n[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let re=E;if(E===n.RED&&(V===n.FLOAT&&(re=n.R32F),V===n.HALF_FLOAT&&(re=n.R16F),V===n.UNSIGNED_BYTE&&(re=n.R8)),E===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(re=n.R8UI),V===n.UNSIGNED_SHORT&&(re=n.R16UI),V===n.UNSIGNED_INT&&(re=n.R32UI),V===n.BYTE&&(re=n.R8I),V===n.SHORT&&(re=n.R16I),V===n.INT&&(re=n.R32I)),E===n.RG&&(V===n.FLOAT&&(re=n.RG32F),V===n.HALF_FLOAT&&(re=n.RG16F),V===n.UNSIGNED_BYTE&&(re=n.RG8)),E===n.RGBA){let be=ie?ea:vt.getTransfer(ne);V===n.FLOAT&&(re=n.RGBA32F),V===n.HALF_FLOAT&&(re=n.RGBA16F),V===n.UNSIGNED_BYTE&&(re=be===wt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(re=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(re=n.RGB5_A1)}return(re===n.R16F||re===n.R32F||re===n.RG16F||re===n.RG32F||re===n.RGBA16F||re===n.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function T(b,E,V){return y(b,V)===!0||b.isFramebufferTexture&&b.minFilter!==Jt&&b.minFilter!==Rt?Math.log2(Math.max(E.width,E.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?E.mipmaps.length:1}function S(b){return b===Jt||b===Wu||b===Cr?n.NEAREST:n.LINEAR}function R(b){let E=b.target;E.removeEventListener("dispose",R),Y(E),E.isVideoTexture&&u.delete(E)}function C(b){let E=b.target;E.removeEventListener("dispose",C),A(E)}function Y(b){let E=i.get(b);if(E.__webglInit===void 0)return;let V=b.source,ne=f.get(V);if(ne){let ie=ne[E.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&M(b),Object.keys(ne).length===0&&f.delete(V)}i.remove(b)}function M(b){let E=i.get(b);n.deleteTexture(E.__webglTexture);let V=b.source,ne=f.get(V);delete ne[E.__cacheKey],a.memory.textures--}function A(b){let E=b.texture,V=i.get(b),ne=i.get(E);if(ne.__webglTexture!==void 0&&(n.deleteTexture(ne.__webglTexture),a.memory.textures--),b.depthTexture&&b.depthTexture.dispose(),b.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(V.__webglFramebuffer[ie]))for(let re=0;re<V.__webglFramebuffer[ie].length;re++)n.deleteFramebuffer(V.__webglFramebuffer[ie][re]);else n.deleteFramebuffer(V.__webglFramebuffer[ie]);V.__webglDepthbuffer&&n.deleteRenderbuffer(V.__webglDepthbuffer[ie])}else{if(Array.isArray(V.__webglFramebuffer))for(let ie=0;ie<V.__webglFramebuffer.length;ie++)n.deleteFramebuffer(V.__webglFramebuffer[ie]);else n.deleteFramebuffer(V.__webglFramebuffer);if(V.__webglDepthbuffer&&n.deleteRenderbuffer(V.__webglDepthbuffer),V.__webglMultisampledFramebuffer&&n.deleteFramebuffer(V.__webglMultisampledFramebuffer),V.__webglColorRenderbuffer)for(let ie=0;ie<V.__webglColorRenderbuffer.length;ie++)V.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(V.__webglColorRenderbuffer[ie]);V.__webglDepthRenderbuffer&&n.deleteRenderbuffer(V.__webglDepthRenderbuffer)}if(b.isWebGLMultipleRenderTargets)for(let ie=0,re=E.length;ie<re;ie++){let be=i.get(E[ie]);be.__webglTexture&&(n.deleteTexture(be.__webglTexture),a.memory.textures--),i.remove(E[ie])}i.remove(E),i.remove(b)}let I=0;function Z(){I=0}function D(){let b=I;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),I+=1,b}function k(b){let E=[];return E.push(b.wrapS),E.push(b.wrapT),E.push(b.wrapR||0),E.push(b.magFilter),E.push(b.minFilter),E.push(b.anisotropy),E.push(b.internalFormat),E.push(b.format),E.push(b.type),E.push(b.generateMipmaps),E.push(b.premultiplyAlpha),E.push(b.flipY),E.push(b.unpackAlignment),E.push(b.colorSpace),E.join()}function X(b,E){let V=i.get(b);if(b.isVideoTexture&&q(b),b.isRenderTargetTexture===!1&&b.version>0&&V.__version!==b.version){let ne=b.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(V,b,E);return}}t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+E)}function ee(b,E){let V=i.get(b);if(b.version>0&&V.__version!==b.version){z(V,b,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+E)}function Q(b,E){let V=i.get(b);if(b.version>0&&V.__version!==b.version){z(V,b,E);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+E)}function te(b,E){let V=i.get(b);if(b.version>0&&V.__version!==b.version){B(V,b,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+E)}let ae={[Hr]:n.REPEAT,[kn]:n.CLAMP_TO_EDGE,[Vr]:n.MIRRORED_REPEAT},le={[Jt]:n.NEAREST,[Wu]:n.NEAREST_MIPMAP_NEAREST,[Cr]:n.NEAREST_MIPMAP_LINEAR,[Rt]:n.LINEAR,[hl]:n.LINEAR_MIPMAP_NEAREST,[Ti]:n.LINEAR_MIPMAP_LINEAR},fe={[_m]:n.NEVER,[Tm]:n.ALWAYS,[Mm]:n.LESS,[Uf]:n.LEQUAL,[wm]:n.EQUAL,[Sm]:n.GEQUAL,[bm]:n.GREATER,[Em]:n.NOTEQUAL};function _e(b,E,V){if(E.type===Si&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Rt||E.magFilter===hl||E.magFilter===Cr||E.magFilter===Ti||E.minFilter===Rt||E.minFilter===hl||E.minFilter===Cr||E.minFilter===Ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),V?(n.texParameteri(b,n.TEXTURE_WRAP_S,ae[E.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,ae[E.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,ae[E.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,le[E.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,le[E.minFilter])):(n.texParameteri(b,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(b,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(E.wrapS!==kn||E.wrapT!==kn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(b,n.TEXTURE_MAG_FILTER,S(E.magFilter)),n.texParameteri(b,n.TEXTURE_MIN_FILTER,S(E.minFilter)),E.minFilter!==Jt&&E.minFilter!==Rt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,fe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ne=e.get("EXT_texture_filter_anisotropic");if(E.magFilter===Jt||E.minFilter!==Cr&&E.minFilter!==Ti||E.type===Si&&e.has("OES_texture_float_linear")===!1||o===!1&&E.type===un&&e.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||i.get(E).__currentAnisotropy)&&(n.texParameterf(b,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy)}}function G(b,E){let V=!1;b.__webglInit===void 0&&(b.__webglInit=!0,E.addEventListener("dispose",R));let ne=E.source,ie=f.get(ne);ie===void 0&&(ie={},f.set(ne,ie));let re=k(E);if(re!==b.__cacheKey){ie[re]===void 0&&(ie[re]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ie[re].usedTimes++;let be=ie[b.__cacheKey];be!==void 0&&(ie[b.__cacheKey].usedTimes--,be.usedTimes===0&&M(E)),b.__cacheKey=re,b.__webglTexture=ie[re].texture}return V}function z(b,E,V){let ne=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ne=n.TEXTURE_3D);let ie=G(b,E),re=E.source;t.bindTexture(ne,b.__webglTexture,n.TEXTURE0+V);let be=i.get(re);if(re.version!==be.__version||ie===!0){t.activeTexture(n.TEXTURE0+V);let ye=vt.getPrimaries(vt.workingColorSpace),Ce=E.colorSpace===Ot?null:vt.getPrimaries(E.colorSpace),De=E.colorSpace===Ot||ye===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let Pe=d(E)&&p(E.image)===!1,J=x(E.image,Pe,!1,s.maxTextureSize);J=j(E,J);let me=p(J)||o,Re=r.convert(E.format,E.colorSpace),oe=r.convert(E.type),ve=_(E.internalFormat,Re,oe,E.colorSpace,E.isVideoTexture);_e(ne,E,me);let xe,Fe=E.mipmaps,Le=o&&E.isVideoTexture!==!0&&ve!==If,Ue=be.__version===void 0||ie===!0,ke=re.dataReady,Ve=T(E,J,me);if(E.isDepthTexture)ve=n.DEPTH_COMPONENT,o?E.type===Si?ve=n.DEPTH_COMPONENT32F:E.type===qi?ve=n.DEPTH_COMPONENT24:E.type===ds?ve=n.DEPTH24_STENCIL8:ve=n.DEPTH_COMPONENT16:E.type===Si&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===ps&&ve===n.DEPTH_COMPONENT&&E.type!==Fc&&E.type!==qi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=qi,oe=r.convert(E.type)),E.format===cr&&ve===n.DEPTH_COMPONENT&&(ve=n.DEPTH_STENCIL,E.type!==ds&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=ds,oe=r.convert(E.type))),Ue&&(Le?t.texStorage2D(n.TEXTURE_2D,1,ve,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,ve,J.width,J.height,0,Re,oe,null));else if(E.isDataTexture)if(Fe.length>0&&me){Le&&Ue&&t.texStorage2D(n.TEXTURE_2D,Ve,ve,Fe[0].width,Fe[0].height);for(let O=0,Te=Fe.length;O<Te;O++)xe=Fe[O],Le?ke&&t.texSubImage2D(n.TEXTURE_2D,O,0,0,xe.width,xe.height,Re,oe,xe.data):t.texImage2D(n.TEXTURE_2D,O,ve,xe.width,xe.height,0,Re,oe,xe.data);E.generateMipmaps=!1}else Le?(Ue&&t.texStorage2D(n.TEXTURE_2D,Ve,ve,J.width,J.height),ke&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,J.width,J.height,Re,oe,J.data)):t.texImage2D(n.TEXTURE_2D,0,ve,J.width,J.height,0,Re,oe,J.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Le&&Ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ve,ve,Fe[0].width,Fe[0].height,J.depth);for(let O=0,Te=Fe.length;O<Te;O++)xe=Fe[O],E.format!==Bn?Re!==null?Le?ke&&t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,O,0,0,0,xe.width,xe.height,J.depth,Re,xe.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,O,ve,xe.width,xe.height,J.depth,0,xe.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Le?ke&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,O,0,0,0,xe.width,xe.height,J.depth,Re,oe,xe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,O,ve,xe.width,xe.height,J.depth,0,Re,oe,xe.data)}else{Le&&Ue&&t.texStorage2D(n.TEXTURE_2D,Ve,ve,Fe[0].width,Fe[0].height);for(let O=0,Te=Fe.length;O<Te;O++)xe=Fe[O],E.format!==Bn?Re!==null?Le?ke&&t.compressedTexSubImage2D(n.TEXTURE_2D,O,0,0,xe.width,xe.height,Re,xe.data):t.compressedTexImage2D(n.TEXTURE_2D,O,ve,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Le?ke&&t.texSubImage2D(n.TEXTURE_2D,O,0,0,xe.width,xe.height,Re,oe,xe.data):t.texImage2D(n.TEXTURE_2D,O,ve,xe.width,xe.height,0,Re,oe,xe.data)}else if(E.isDataArrayTexture)Le?(Ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ve,ve,J.width,J.height,J.depth),ke&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,Re,oe,J.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,ve,J.width,J.height,J.depth,0,Re,oe,J.data);else if(E.isData3DTexture)Le?(Ue&&t.texStorage3D(n.TEXTURE_3D,Ve,ve,J.width,J.height,J.depth),ke&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,Re,oe,J.data)):t.texImage3D(n.TEXTURE_3D,0,ve,J.width,J.height,J.depth,0,Re,oe,J.data);else if(E.isFramebufferTexture){if(Ue)if(Le)t.texStorage2D(n.TEXTURE_2D,Ve,ve,J.width,J.height);else{let O=J.width,Te=J.height;for(let Ae=0;Ae<Ve;Ae++)t.texImage2D(n.TEXTURE_2D,Ae,ve,O,Te,0,Re,oe,null),O>>=1,Te>>=1}}else if(Fe.length>0&&me){Le&&Ue&&t.texStorage2D(n.TEXTURE_2D,Ve,ve,Fe[0].width,Fe[0].height);for(let O=0,Te=Fe.length;O<Te;O++)xe=Fe[O],Le?ke&&t.texSubImage2D(n.TEXTURE_2D,O,0,0,Re,oe,xe):t.texImage2D(n.TEXTURE_2D,O,ve,Re,oe,xe);E.generateMipmaps=!1}else Le?(Ue&&t.texStorage2D(n.TEXTURE_2D,Ve,ve,J.width,J.height),ke&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Re,oe,J)):t.texImage2D(n.TEXTURE_2D,0,ve,Re,oe,J);y(E,me)&&g(ne),be.__version=re.version,E.onUpdate&&E.onUpdate(E)}b.__version=E.version}function B(b,E,V){if(E.image.length!==6)return;let ne=G(b,E),ie=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+V);let re=i.get(ie);if(ie.version!==re.__version||ne===!0){t.activeTexture(n.TEXTURE0+V);let be=vt.getPrimaries(vt.workingColorSpace),ye=E.colorSpace===Ot?null:vt.getPrimaries(E.colorSpace),Ce=E.colorSpace===Ot||be===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let De=E.isCompressedTexture||E.image[0].isCompressedTexture,Pe=E.image[0]&&E.image[0].isDataTexture,J=[];for(let O=0;O<6;O++)!De&&!Pe?J[O]=x(E.image[O],!1,!0,s.maxCubemapSize):J[O]=Pe?E.image[O].image:E.image[O],J[O]=j(E,J[O]);let me=J[0],Re=p(me)||o,oe=r.convert(E.format,E.colorSpace),ve=r.convert(E.type),xe=_(E.internalFormat,oe,ve,E.colorSpace),Fe=o&&E.isVideoTexture!==!0,Le=re.__version===void 0||ne===!0,Ue=ie.dataReady,ke=T(E,me,Re);_e(n.TEXTURE_CUBE_MAP,E,Re);let Ve;if(De){Fe&&Le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ke,xe,me.width,me.height);for(let O=0;O<6;O++){Ve=J[O].mipmaps;for(let Te=0;Te<Ve.length;Te++){let Ae=Ve[Te];E.format!==Bn?oe!==null?Fe?Ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,Te,0,0,Ae.width,Ae.height,oe,Ae.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,Te,xe,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?Ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,Te,0,0,Ae.width,Ae.height,oe,ve,Ae.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,Te,xe,Ae.width,Ae.height,0,oe,ve,Ae.data)}}}else{Ve=E.mipmaps,Fe&&Le&&(Ve.length>0&&ke++,t.texStorage2D(n.TEXTURE_CUBE_MAP,ke,xe,J[0].width,J[0].height));for(let O=0;O<6;O++)if(Pe){Fe?Ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,J[O].width,J[O].height,oe,ve,J[O].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,xe,J[O].width,J[O].height,0,oe,ve,J[O].data);for(let Te=0;Te<Ve.length;Te++){let Be=Ve[Te].image[O].image;Fe?Ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,Te+1,0,0,Be.width,Be.height,oe,ve,Be.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,Te+1,xe,Be.width,Be.height,0,oe,ve,Be.data)}}else{Fe?Ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,oe,ve,J[O]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,xe,oe,ve,J[O]);for(let Te=0;Te<Ve.length;Te++){let Ae=Ve[Te];Fe?Ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,Te+1,0,0,oe,ve,Ae.image[O]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,Te+1,xe,oe,ve,Ae.image[O])}}}y(E,Re)&&g(n.TEXTURE_CUBE_MAP),re.__version=ie.version,E.onUpdate&&E.onUpdate(E)}b.__version=E.version}function H(b,E,V,ne,ie,re){let be=r.convert(V.format,V.colorSpace),ye=r.convert(V.type),Ce=_(V.internalFormat,be,ye,V.colorSpace);if(!i.get(E).__hasExternalTextures){let Pe=Math.max(1,E.width>>re),J=Math.max(1,E.height>>re);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,re,Ce,Pe,J,E.depth,0,be,ye,null):t.texImage2D(ie,re,Ce,Pe,J,0,be,ye,null)}t.bindFramebuffer(n.FRAMEBUFFER,b),P(E)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,ie,i.get(V).__webglTexture,0,N(E)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,ie,i.get(V).__webglTexture,re),t.bindFramebuffer(n.FRAMEBUFFER,null)}function K(b,E,V){if(n.bindRenderbuffer(n.RENDERBUFFER,b),E.depthBuffer&&!E.stencilBuffer){let ne=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(V||P(E)){let ie=E.depthTexture;ie&&ie.isDepthTexture&&(ie.type===Si?ne=n.DEPTH_COMPONENT32F:ie.type===qi&&(ne=n.DEPTH_COMPONENT24));let re=N(E);P(E)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,re,ne,E.width,E.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,re,ne,E.width,E.height)}else n.renderbufferStorage(n.RENDERBUFFER,ne,E.width,E.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,b)}else if(E.depthBuffer&&E.stencilBuffer){let ne=N(E);V&&P(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,n.DEPTH24_STENCIL8,E.width,E.height):P(E)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ne,n.DEPTH24_STENCIL8,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,b)}else{let ne=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let ie=0;ie<ne.length;ie++){let re=ne[ie],be=r.convert(re.format,re.colorSpace),ye=r.convert(re.type),Ce=_(re.internalFormat,be,ye,re.colorSpace),De=N(E);V&&P(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,De,Ce,E.width,E.height):P(E)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De,Ce,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Ce,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $(b,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,b),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),X(E.depthTexture,0);let ne=i.get(E.depthTexture).__webglTexture,ie=N(E);if(E.depthTexture.format===ps)P(E)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0);else if(E.depthTexture.format===cr)P(E)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function de(b){let E=i.get(b),V=b.isWebGLCubeRenderTarget===!0;if(b.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");$(E.__webglFramebuffer,b)}else if(V){E.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ne]),E.__webglDepthbuffer[ne]=n.createRenderbuffer(),K(E.__webglDepthbuffer[ne],b,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=n.createRenderbuffer(),K(E.__webglDepthbuffer,b,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(b,E,V){let ne=i.get(b);E!==void 0&&H(ne.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&de(b)}function w(b){let E=b.texture,V=i.get(b),ne=i.get(E);b.addEventListener("dispose",C),b.isWebGLMultipleRenderTargets!==!0&&(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=E.version,a.memory.textures++);let ie=b.isWebGLCubeRenderTarget===!0,re=b.isWebGLMultipleRenderTargets===!0,be=p(b)||o;if(ie){V.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(o&&E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[ye]=[];for(let Ce=0;Ce<E.mipmaps.length;Ce++)V.__webglFramebuffer[ye][Ce]=n.createFramebuffer()}else V.__webglFramebuffer[ye]=n.createFramebuffer()}else{if(o&&E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let ye=0;ye<E.mipmaps.length;ye++)V.__webglFramebuffer[ye]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(re)if(s.drawBuffers){let ye=b.texture;for(let Ce=0,De=ye.length;Ce<De;Ce++){let Pe=i.get(ye[Ce]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&b.samples>0&&P(b)===!1){let ye=re?E:[E];V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Ce=0;Ce<ye.length;Ce++){let De=ye[Ce];V.__webglColorRenderbuffer[Ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[Ce]);let Pe=r.convert(De.format,De.colorSpace),J=r.convert(De.type),me=_(De.internalFormat,Pe,J,De.colorSpace,b.isXRRenderTarget===!0),Re=N(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,Re,me,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,V.__webglColorRenderbuffer[Ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),K(V.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ie){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),_e(n.TEXTURE_CUBE_MAP,E,be);for(let ye=0;ye<6;ye++)if(o&&E.mipmaps&&E.mipmaps.length>0)for(let Ce=0;Ce<E.mipmaps.length;Ce++)H(V.__webglFramebuffer[ye][Ce],b,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ce);else H(V.__webglFramebuffer[ye],b,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);y(E,be)&&g(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(re){let ye=b.texture;for(let Ce=0,De=ye.length;Ce<De;Ce++){let Pe=ye[Ce],J=i.get(Pe);t.bindTexture(n.TEXTURE_2D,J.__webglTexture),_e(n.TEXTURE_2D,Pe,be),H(V.__webglFramebuffer,b,Pe,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,0),y(Pe,be)&&g(n.TEXTURE_2D)}t.unbindTexture()}else{let ye=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(o?ye=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ye,ne.__webglTexture),_e(ye,E,be),o&&E.mipmaps&&E.mipmaps.length>0)for(let Ce=0;Ce<E.mipmaps.length;Ce++)H(V.__webglFramebuffer[Ce],b,E,n.COLOR_ATTACHMENT0,ye,Ce);else H(V.__webglFramebuffer,b,E,n.COLOR_ATTACHMENT0,ye,0);y(E,be)&&g(ye),t.unbindTexture()}b.depthBuffer&&de(b)}function W(b){let E=p(b)||o,V=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let ne=0,ie=V.length;ne<ie;ne++){let re=V[ne];if(y(re,E)){let be=b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,ye=i.get(re).__webglTexture;t.bindTexture(be,ye),g(be),t.unbindTexture()}}}function F(b){if(o&&b.samples>0&&P(b)===!1){let E=b.isWebGLMultipleRenderTargets?b.texture:[b.texture],V=b.width,ne=b.height,ie=n.COLOR_BUFFER_BIT,re=[],be=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=i.get(b),Ce=b.isWebGLMultipleRenderTargets===!0;if(Ce)for(let De=0;De<E.length;De++)t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let De=0;De<E.length;De++){re.push(n.COLOR_ATTACHMENT0+De),b.depthBuffer&&re.push(be);let Pe=ye.__ignoreDepthValues!==void 0?ye.__ignoreDepthValues:!1;if(Pe===!1&&(b.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),Ce&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ye.__webglColorRenderbuffer[De]),Pe===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[be]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[be])),Ce){let J=i.get(E[De]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,J,0)}n.blitFramebuffer(0,0,V,ne,0,0,V,ne,ie,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,re)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ce)for(let De=0;De<E.length;De++){t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,ye.__webglColorRenderbuffer[De]);let Pe=i.get(E[De]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,Pe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}}function N(b){return Math.min(s.maxSamples,b.samples)}function P(b){let E=i.get(b);return o&&b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function q(b){let E=a.render.frame;u.get(b)!==E&&(u.set(b,E),b.update())}function j(b,E){let V=b.colorSpace,ne=b.format,ie=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||b.format===Xl||V!==Gn&&V!==Ot&&(vt.getTransfer(V)===wt?o===!1?e.has("EXT_sRGB")===!0&&ne===Bn?(b.format=Xl,b.minFilter=Rt,b.generateMipmaps=!1):E=oa.sRGBToLinear(E):(ne!==Bn||ie!==Xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}this.allocateTextureUnit=D,this.resetTextureUnits=Z,this.setTexture2D=X,this.setTexture2DArray=ee,this.setTexture3D=Q,this.setTextureCube=te,this.rebindTextures=ce,this.setupRenderTarget=w,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=F,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=H,this.useMultisampledRTT=P}function Cx(n,e,t){let i=t.isWebGL2;function s(r,a=Ot){let o,l=vt.getTransfer(a);if(r===Xi)return n.UNSIGNED_BYTE;if(r===Af)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Rf)return n.UNSIGNED_SHORT_5_5_5_1;if(r===lm)return n.BYTE;if(r===cm)return n.SHORT;if(r===Fc)return n.UNSIGNED_SHORT;if(r===Tf)return n.INT;if(r===qi)return n.UNSIGNED_INT;if(r===Si)return n.FLOAT;if(r===un)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===um)return n.ALPHA;if(r===Bn)return n.RGBA;if(r===hm)return n.LUMINANCE;if(r===fm)return n.LUMINANCE_ALPHA;if(r===ps)return n.DEPTH_COMPONENT;if(r===cr)return n.DEPTH_STENCIL;if(r===Xl)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===dm)return n.RED;if(r===Cf)return n.RED_INTEGER;if(r===pm)return n.RG;if(r===Pf)return n.RG_INTEGER;if(r===Lf)return n.RGBA_INTEGER;if(r===fl||r===dl||r===pl||r===ml)if(l===wt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===fl)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===dl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===pl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ml)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===fl)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===dl)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===pl)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ml)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===qu||r===Xu||r===Yu||r===Zu)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===qu)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Xu)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Yu)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Zu)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===If)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===$u||r===Ku)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===$u)return l===wt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Ku)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ju||r===ju||r===Qu||r===eh||r===th||r===nh||r===ih||r===sh||r===rh||r===oh||r===ah||r===lh||r===ch||r===uh)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Ju)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ju)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Qu)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===eh)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===th)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===nh)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ih)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===sh)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===rh)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===oh)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===ah)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===lh)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===ch)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===uh)return l===wt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===vl||r===hh||r===fh)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===vl)return l===wt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===hh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===fh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===mm||r===dh||r===ph||r===mh)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===vl)return o.COMPRESSED_RED_RGTC1_EXT;if(r===dh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ph)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===mh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ds?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var oc=class extends Lt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},pt=class extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Px={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),d=this._getHandJoint(c,x);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),m=.02,v=.005;c.inputState.pinching&&f>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Px)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new pt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Lx=`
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

}`,ac=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new kt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}render(e,t){if(this.texture!==null){if(this.mesh===null){let i=t.cameras[0].viewport,s=new $e({extensions:{fragDepth:!0},vertexShader:Lx,fragmentShader:Ix,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new He(new Bt(20,20),s)}e.render(this.mesh,t)}}reset(){this.texture=null,this.mesh=null}},lc=class extends $i{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,m=null,v=null,x=new ac,p=t.getContextAttributes(),d=null,y=null,g=[],_=[],T=new Me,S=null,R=new Lt;R.layers.enable(1),R.viewport=new Je;let C=new Lt;C.layers.enable(2),C.viewport=new Je;let Y=[R,C],M=new oc;M.layers.enable(1),M.layers.enable(2);let A=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let z=g[G];return z===void 0&&(z=new Or,g[G]=z),z.getTargetRaySpace()},this.getControllerGrip=function(G){let z=g[G];return z===void 0&&(z=new Or,g[G]=z),z.getGripSpace()},this.getHand=function(G){let z=g[G];return z===void 0&&(z=new Or,g[G]=z),z.getHandSpace()};function Z(G){let z=_.indexOf(G.inputSource);if(z===-1)return;let B=g[z];B!==void 0&&(B.update(G.inputSource,G.frame,c||a),B.dispatchEvent({type:G.type,data:G.inputSource}))}function D(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",k);for(let G=0;G<g.length;G++){let z=_[G];z!==null&&(_[G]=null,g[G].disconnect(z))}A=null,I=null,x.reset(),e.setRenderTarget(d),m=null,f=null,h=null,s=null,y=null,_e.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",D),s.addEventListener("inputsourceschange",k),p.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(T),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let z={antialias:s.renderState.layers===void 0?p.antialias:!0,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,z),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Ct(m.framebufferWidth,m.framebufferHeight,{format:Bn,type:Xi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let z=null,B=null,H=null;p.depth&&(H=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,z=p.stencil?cr:ps,B=p.stencil?ds:qi);let K={colorFormat:t.RGBA8,depthFormat:H,scaleFactor:r};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(K),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Ct(f.textureWidth,f.textureHeight,{format:Bn,type:Xi,depthTexture:new pa(f.textureWidth,f.textureHeight,B,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0});let $=e.properties.get(y);$.__ignoreDepthValues=f.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),_e.setContext(s),_e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function k(G){for(let z=0;z<G.removed.length;z++){let B=G.removed[z],H=_.indexOf(B);H>=0&&(_[H]=null,g[H].disconnect(B))}for(let z=0;z<G.added.length;z++){let B=G.added[z],H=_.indexOf(B);if(H===-1){for(let $=0;$<g.length;$++)if($>=_.length){_.push(B),H=$;break}else if(_[$]===null){_[$]=B,H=$;break}if(H===-1)break}let K=g[H];K&&K.connect(B)}}let X=new L,ee=new L;function Q(G,z,B){X.setFromMatrixPosition(z.matrixWorld),ee.setFromMatrixPosition(B.matrixWorld);let H=X.distanceTo(ee),K=z.projectionMatrix.elements,$=B.projectionMatrix.elements,de=K[14]/(K[10]-1),ce=K[14]/(K[10]+1),w=(K[9]+1)/K[5],W=(K[9]-1)/K[5],F=(K[8]-1)/K[0],N=($[8]+1)/$[0],P=de*F,q=de*N,j=H/(-F+N),b=j*-F;z.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(b),G.translateZ(j),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert();let E=de+j,V=ce+j,ne=P-b,ie=q+(H-b),re=w*ce/V*E,be=W*ce/V*E;G.projectionMatrix.makePerspective(ne,ie,re,be,E,V),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}function te(G,z){z===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(z.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;x.texture!==null&&(G.near=x.depthNear,G.far=x.depthFar),M.near=C.near=R.near=G.near,M.far=C.far=R.far=G.far,(A!==M.near||I!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),A=M.near,I=M.far,R.near=A,R.far=I,C.near=A,C.far=I,R.updateProjectionMatrix(),C.updateProjectionMatrix(),G.updateProjectionMatrix());let z=G.parent,B=M.cameras;te(M,z);for(let H=0;H<B.length;H++)te(B[H],z);B.length===2?Q(M,R,C):M.projectionMatrix.copy(R.projectionMatrix),ae(G,M,z)};function ae(G,z,B){B===null?G.matrix.copy(z.matrixWorld):(G.matrix.copy(B.matrixWorld),G.matrix.invert(),G.matrix.multiply(z.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(z.projectionMatrix),G.projectionMatrixInverse.copy(z.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Gr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(G){l=G,f!==null&&(f.fixedFoveation=G),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=G)},this.hasDepthSensing=function(){return x.texture!==null};let le=null;function fe(G,z){if(u=z.getViewerPose(c||a),v=z,u!==null){let B=u.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let H=!1;B.length!==M.cameras.length&&(M.cameras.length=0,H=!0);for(let $=0;$<B.length;$++){let de=B[$],ce=null;if(m!==null)ce=m.getViewport(de);else{let W=h.getViewSubImage(f,de);ce=W.viewport,$===0&&(e.setRenderTargetTextures(y,W.colorTexture,f.ignoreDepthValues?void 0:W.depthStencilTexture),e.setRenderTarget(y))}let w=Y[$];w===void 0&&(w=new Lt,w.layers.enable($),w.viewport=new Je,Y[$]=w),w.matrix.fromArray(de.transform.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale),w.projectionMatrix.fromArray(de.projectionMatrix),w.projectionMatrixInverse.copy(w.projectionMatrix).invert(),w.viewport.set(ce.x,ce.y,ce.width,ce.height),$===0&&(M.matrix.copy(w.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),H===!0&&M.cameras.push(w)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")){let $=h.getDepthInformation(B[0]);$&&$.isValid&&$.texture&&x.init(e,$,s.renderState)}}for(let B=0;B<g.length;B++){let H=_[B],K=g[B];H!==null&&K!==void 0&&K.update(H,z,c||a)}x.render(e,M),le&&le(G,z),z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:z}),v=null}let _e=new kf;_e.setAnimationLoop(fe),this.setAnimationLoop=function(G){le=G},this.dispose=function(){}}};function Dx(n,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,Of(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,y,g,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),h(p,d)):d.isMeshPhongMaterial?(r(p,d),u(p,d)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,_)):d.isMeshMatcapMaterial?(r(p,d),v(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),x(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?l(p,d,y,g):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===rn&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===rn&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let y=e.get(d).envMap;if(y&&(p.envMap.value=y,p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap){p.lightMap.value=d.lightMap;let g=n._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=d.lightMapIntensity*g,t(d.lightMap,p.lightMapTransform)}d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,y,g){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*y,p.scale.value=g*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function h(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),e.get(d).envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,y){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===rn&&p.clearcoatNormalScale.value.negate())),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,d){d.matcap&&(p.matcap.value=d.matcap)}function x(p,d){let y=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ux(n,e,t,i){let s={},r={},a=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,g){let _=g.program;i.uniformBlockBinding(y,_)}function c(y,g){let _=s[y.id];_===void 0&&(v(y),_=u(y),s[y.id]=_,y.addEventListener("dispose",p));let T=g.program;i.updateUBOMapping(y,T);let S=e.render.frame;r[y.id]!==S&&(f(y),r[y.id]=S)}function u(y){let g=h();y.__bindingPointIndex=g;let _=n.createBuffer(),T=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,T,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,g,_),_}function h(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let g=s[y.id],_=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,g);for(let S=0,R=_.length;S<R;S++){let C=Array.isArray(_[S])?_[S]:[_[S]];for(let Y=0,M=C.length;Y<M;Y++){let A=C[Y];if(m(A,S,Y,T)===!0){let I=A.__offset,Z=Array.isArray(A.value)?A.value:[A.value],D=0;for(let k=0;k<Z.length;k++){let X=Z[k],ee=x(X);typeof X=="number"||typeof X=="boolean"?(A.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,I+D,A.__data)):X.isMatrix3?(A.__data[0]=X.elements[0],A.__data[1]=X.elements[1],A.__data[2]=X.elements[2],A.__data[3]=0,A.__data[4]=X.elements[3],A.__data[5]=X.elements[4],A.__data[6]=X.elements[5],A.__data[7]=0,A.__data[8]=X.elements[6],A.__data[9]=X.elements[7],A.__data[10]=X.elements[8],A.__data[11]=0):(X.toArray(A.__data,D),D+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(y,g,_,T){let S=y.value,R=g+"_"+_;if(T[R]===void 0)return typeof S=="number"||typeof S=="boolean"?T[R]=S:T[R]=S.clone(),!0;{let C=T[R];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return T[R]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function v(y){let g=y.uniforms,_=0,T=16;for(let R=0,C=g.length;R<C;R++){let Y=Array.isArray(g[R])?g[R]:[g[R]];for(let M=0,A=Y.length;M<A;M++){let I=Y[M],Z=Array.isArray(I.value)?I.value:[I.value];for(let D=0,k=Z.length;D<k;D++){let X=Z[D],ee=x(X),Q=_%T;Q!==0&&T-Q<ee.boundary&&(_+=T-Q),I.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=ee.storage}}}let S=_%T;return S>0&&(_+=T-S),y.__size=_,y.__cache={},this}function x(y){let g={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(g.boundary=4,g.storage=4):y.isVector2?(g.boundary=8,g.storage=8):y.isVector3||y.isColor?(g.boundary=16,g.storage=12):y.isVector4?(g.boundary=16,g.storage=16):y.isMatrix3?(g.boundary=48,g.storage=48):y.isMatrix4?(g.boundary=64,g.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),g}function p(y){let g=y.target;g.removeEventListener("dispose",p);let _=a.indexOf(g.__bindingPointIndex);a.splice(_,1),n.deleteBuffer(s[g.id]),delete s[g.id],delete r[g.id]}function d(){for(let y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var gs=class{constructor(e={}){let{canvas:t=Hm(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=a;let m=new Uint32Array(4),v=new Int32Array(4),x=null,p=null,d=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=zt,this._useLegacyLights=!1,this.toneMapping=si,this.toneMappingExposure=1;let g=this,_=!1,T=0,S=0,R=null,C=-1,Y=null,M=new Je,A=new Je,I=null,Z=new Oe(0),D=0,k=t.width,X=t.height,ee=1,Q=null,te=null,ae=new Je(0,0,k,X),le=new Je(0,0,k,X),fe=!1,_e=new fa,G=!1,z=!1,B=null,H=new ut,K=new Me,$=new L,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ce(){return R===null?ee:1}let w=i;function W(U,se){for(let he=0;he<U.length;he++){let pe=U[he],ue=t.getContext(pe,se);if(ue!==null)return ue}return null}try{let U={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r161"),t.addEventListener("webglcontextlost",Ve,!1),t.addEventListener("webglcontextrestored",O,!1),t.addEventListener("webglcontextcreationerror",Te,!1),w===null){let se=["webgl2","webgl","experimental-webgl"];if(g.isWebGL1Renderer===!0&&se.shift(),w=W(se,U),w===null)throw W(se)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&w instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),w.getShaderPrecisionFormat===void 0&&(w.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let F,N,P,q,j,b,E,V,ne,ie,re,be,ye,Ce,De,Pe,J,me,Re,oe,ve,xe,Fe,Le;function Ue(){F=new Jg(w),N=new qg(w,F,e),F.init(N),xe=new Cx(w,F,N),P=new Ax(w,F,N),q=new e1(w),j=new mx,b=new Rx(w,F,P,j,N,xe,q),E=new Yg(g),V=new Kg(g),ne=new l0(w,N),Fe=new Gg(w,F,ne,N),ie=new jg(w,ne,q,Fe),re=new s1(w,ie,ne,q),Re=new i1(w,N,b),Pe=new Xg(j),be=new px(g,E,V,F,N,Fe,Pe),ye=new Dx(g,j),Ce=new gx,De=new bx(F,N),me=new Vg(g,E,V,P,re,f,l),J=new Tx(g,re,N),Le=new Ux(w,q,N,P),oe=new Wg(w,F,q,N),ve=new Qg(w,F,q,N),q.programs=be.programs,g.capabilities=N,g.extensions=F,g.properties=j,g.renderLists=Ce,g.shadowMap=J,g.state=P,g.info=q}Ue();let ke=new lc(g,w);this.xr=ke,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let U=F.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=F.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(U){U!==void 0&&(ee=U,this.setSize(k,X,!1))},this.getSize=function(U){return U.set(k,X)},this.setSize=function(U,se,he=!0){if(ke.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=U,X=se,t.width=Math.floor(U*ee),t.height=Math.floor(se*ee),he===!0&&(t.style.width=U+"px",t.style.height=se+"px"),this.setViewport(0,0,U,se)},this.getDrawingBufferSize=function(U){return U.set(k*ee,X*ee).floor()},this.setDrawingBufferSize=function(U,se,he){k=U,X=se,ee=he,t.width=Math.floor(U*he),t.height=Math.floor(se*he),this.setViewport(0,0,U,se)},this.getCurrentViewport=function(U){return U.copy(M)},this.getViewport=function(U){return U.copy(ae)},this.setViewport=function(U,se,he,pe){U.isVector4?ae.set(U.x,U.y,U.z,U.w):ae.set(U,se,he,pe),P.viewport(M.copy(ae).multiplyScalar(ee).floor())},this.getScissor=function(U){return U.copy(le)},this.setScissor=function(U,se,he,pe){U.isVector4?le.set(U.x,U.y,U.z,U.w):le.set(U,se,he,pe),P.scissor(A.copy(le).multiplyScalar(ee).floor())},this.getScissorTest=function(){return fe},this.setScissorTest=function(U){P.setScissorTest(fe=U)},this.setOpaqueSort=function(U){Q=U},this.setTransparentSort=function(U){te=U},this.getClearColor=function(U){return U.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor.apply(me,arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha.apply(me,arguments)},this.clear=function(U=!0,se=!0,he=!0){let pe=0;if(U){let ue=!1;if(R!==null){let ze=R.texture.format;ue=ze===Lf||ze===Pf||ze===Cf}if(ue){let ze=R.texture.type,qe=ze===Xi||ze===qi||ze===Fc||ze===ds||ze===Af||ze===Rf,Xe=me.getClearColor(),Ze=me.getClearAlpha(),nt=Xe.r,Ke=Xe.g,et=Xe.b;qe?(m[0]=nt,m[1]=Ke,m[2]=et,m[3]=Ze,w.clearBufferuiv(w.COLOR,0,m)):(v[0]=nt,v[1]=Ke,v[2]=et,v[3]=Ze,w.clearBufferiv(w.COLOR,0,v))}else pe|=w.COLOR_BUFFER_BIT}se&&(pe|=w.DEPTH_BUFFER_BIT),he&&(pe|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(pe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",O,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Ce.dispose(),De.dispose(),j.dispose(),E.dispose(),V.dispose(),re.dispose(),Fe.dispose(),Le.dispose(),be.dispose(),ke.dispose(),ke.removeEventListener("sessionstart",An),ke.removeEventListener("sessionend",yt),B&&(B.dispose(),B=null),on.stop()};function Ve(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let U=q.autoReset,se=J.enabled,he=J.autoUpdate,pe=J.needsUpdate,ue=J.type;Ue(),q.autoReset=U,J.enabled=se,J.autoUpdate=he,J.needsUpdate=pe,J.type=ue}function Te(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Ae(U){let se=U.target;se.removeEventListener("dispose",Ae),Be(se)}function Be(U){Ne(U),j.remove(U)}function Ne(U){let se=j.get(U).programs;se!==void 0&&(se.forEach(function(he){be.releaseProgram(he)}),U.isShaderMaterial&&be.releaseShaderCache(U))}this.renderBufferDirect=function(U,se,he,pe,ue,ze){se===null&&(se=de);let qe=ue.isMesh&&ue.matrixWorld.determinant()<0,Xe=Cp(U,se,he,pe,ue);P.setMaterial(pe,qe);let Ze=he.index,nt=1;if(pe.wireframe===!0){if(Ze=ie.getWireframeAttribute(he),Ze===void 0)return;nt=2}let Ke=he.drawRange,et=he.attributes.position,Pt=Ke.start*nt,_n=(Ke.start+Ke.count)*nt;ze!==null&&(Pt=Math.max(Pt,ze.start*nt),_n=Math.min(_n,(ze.start+ze.count)*nt)),Ze!==null?(Pt=Math.max(Pt,0),_n=Math.min(_n,Ze.count)):et!=null&&(Pt=Math.max(Pt,0),_n=Math.min(_n,et.count));let qt=_n-Pt;if(qt<0||qt===1/0)return;Fe.setup(ue,pe,Xe,he,Ze);let vi,St=oe;if(Ze!==null&&(vi=ne.get(Ze),St=ve,St.setIndex(vi)),ue.isMesh)pe.wireframe===!0?(P.setLineWidth(pe.wireframeLinewidth*ce()),St.setMode(w.LINES)):St.setMode(w.TRIANGLES);else if(ue.isLine){let ot=pe.linewidth;ot===void 0&&(ot=1),P.setLineWidth(ot*ce()),ue.isLineSegments?St.setMode(w.LINES):ue.isLineLoop?St.setMode(w.LINE_LOOP):St.setMode(w.LINE_STRIP)}else ue.isPoints?St.setMode(w.POINTS):ue.isSprite&&St.setMode(w.TRIANGLES);if(ue.isBatchedMesh)St.renderMultiDraw(ue._multiDrawStarts,ue._multiDrawCounts,ue._multiDrawCount);else if(ue.isInstancedMesh)St.renderInstances(Pt,qt,ue.count);else if(he.isInstancedBufferGeometry){let ot=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,al=Math.min(he.instanceCount,ot);St.renderInstances(Pt,qt,al)}else St.render(Pt,qt)};function rt(U,se,he){U.transparent===!0&&U.side===it&&U.forceSinglePass===!1?(U.side=rn,U.needsUpdate=!0,_o(U,se,he),U.side=Zi,U.needsUpdate=!0,_o(U,se,he),U.side=it):_o(U,se,he)}this.compile=function(U,se,he=null){he===null&&(he=U),p=De.get(he),p.init(),y.push(p),he.traverseVisible(function(ue){ue.isLight&&ue.layers.test(se.layers)&&(p.pushLight(ue),ue.castShadow&&p.pushShadow(ue))}),U!==he&&U.traverseVisible(function(ue){ue.isLight&&ue.layers.test(se.layers)&&(p.pushLight(ue),ue.castShadow&&p.pushShadow(ue))}),p.setupLights(g._useLegacyLights);let pe=new Set;return U.traverse(function(ue){let ze=ue.material;if(ze)if(Array.isArray(ze))for(let qe=0;qe<ze.length;qe++){let Xe=ze[qe];rt(Xe,he,ue),pe.add(Xe)}else rt(ze,he,ue),pe.add(ze)}),y.pop(),p=null,pe},this.compileAsync=function(U,se,he=null){let pe=this.compile(U,se,he);return new Promise(ue=>{function ze(){if(pe.forEach(function(qe){j.get(qe).currentProgram.isReady()&&pe.delete(qe)}),pe.size===0){ue(U);return}setTimeout(ze,10)}F.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let dt=null;function Dt(U){dt&&dt(U)}function An(){on.stop()}function yt(){on.start()}let on=new kf;on.setAnimationLoop(Dt),typeof self<"u"&&on.setContext(self),this.setAnimationLoop=function(U){dt=U,ke.setAnimationLoop(U),U===null?on.stop():on.start()},ke.addEventListener("sessionstart",An),ke.addEventListener("sessionend",yt),this.render=function(U,se){if(se!==void 0&&se.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),ke.enabled===!0&&ke.isPresenting===!0&&(ke.cameraAutoUpdate===!0&&ke.updateCamera(se),se=ke.getCamera()),U.isScene===!0&&U.onBeforeRender(g,U,se,R),p=De.get(U,y.length),p.init(),y.push(p),H.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),_e.setFromProjectionMatrix(H),z=this.localClippingEnabled,G=Pe.init(this.clippingPlanes,z),x=Ce.get(U,d.length),x.init(),d.push(x),ni(U,se,0,g.sortObjects),x.finish(),g.sortObjects===!0&&x.sort(Q,te),this.info.render.frame++,G===!0&&Pe.beginShadows();let he=p.state.shadowsArray;if(J.render(he,U,se),G===!0&&Pe.endShadows(),this.info.autoReset===!0&&this.info.reset(),(ke.enabled===!1||ke.isPresenting===!1||ke.hasDepthSensing()===!1)&&me.render(x,U),p.setupLights(g._useLegacyLights),se.isArrayCamera){let pe=se.cameras;for(let ue=0,ze=pe.length;ue<ze;ue++){let qe=pe[ue];Uu(x,U,qe,qe.viewport)}}else Uu(x,U,se);R!==null&&(b.updateMultisampleRenderTarget(R),b.updateRenderTargetMipmap(R)),U.isScene===!0&&U.onAfterRender(g,U,se),Fe.resetDefaultState(),C=-1,Y=null,y.pop(),y.length>0?p=y[y.length-1]:p=null,d.pop(),d.length>0?x=d[d.length-1]:x=null};function ni(U,se,he,pe){if(U.visible===!1)return;if(U.layers.test(se.layers)){if(U.isGroup)he=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(se);else if(U.isLight)p.pushLight(U),U.castShadow&&p.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||_e.intersectsSprite(U)){pe&&$.setFromMatrixPosition(U.matrixWorld).applyMatrix4(H);let qe=re.update(U),Xe=U.material;Xe.visible&&x.push(U,qe,Xe,he,$.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||_e.intersectsObject(U))){let qe=re.update(U),Xe=U.material;if(pe&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),$.copy(U.boundingSphere.center)):(qe.boundingSphere===null&&qe.computeBoundingSphere(),$.copy(qe.boundingSphere.center)),$.applyMatrix4(U.matrixWorld).applyMatrix4(H)),Array.isArray(Xe)){let Ze=qe.groups;for(let nt=0,Ke=Ze.length;nt<Ke;nt++){let et=Ze[nt],Pt=Xe[et.materialIndex];Pt&&Pt.visible&&x.push(U,qe,Pt,he,$.z,et)}}else Xe.visible&&x.push(U,qe,Xe,he,$.z,null)}}let ze=U.children;for(let qe=0,Xe=ze.length;qe<Xe;qe++)ni(ze[qe],se,he,pe)}function Uu(U,se,he,pe){let ue=U.opaque,ze=U.transmissive,qe=U.transparent;p.setupLightsView(he),G===!0&&Pe.setGlobalState(g.clippingPlanes,he),ze.length>0&&Rp(ue,ze,se,he),pe&&P.viewport(M.copy(pe)),ue.length>0&&yo(ue,se,he),ze.length>0&&yo(ze,se,he),qe.length>0&&yo(qe,se,he),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function Rp(U,se,he,pe){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;let ze=N.isWebGL2;B===null&&(B=new Ct(1,1,{generateMipmaps:!0,type:F.has("EXT_color_buffer_half_float")?un:Xi,minFilter:Ti,samples:ze?4:0})),g.getDrawingBufferSize(K),ze?B.setSize(K.x,K.y):B.setSize(sa(K.x),sa(K.y));let qe=g.getRenderTarget();g.setRenderTarget(B),g.getClearColor(Z),D=g.getClearAlpha(),D<1&&g.setClearColor(16777215,.5),g.clear();let Xe=g.toneMapping;g.toneMapping=si,yo(U,he,pe),b.updateMultisampleRenderTarget(B),b.updateRenderTargetMipmap(B);let Ze=!1;for(let nt=0,Ke=se.length;nt<Ke;nt++){let et=se[nt],Pt=et.object,_n=et.geometry,qt=et.material,vi=et.group;if(qt.side===it&&Pt.layers.test(pe.layers)){let St=qt.side;qt.side=rn,qt.needsUpdate=!0,Fu(Pt,he,pe,_n,qt,vi),qt.side=St,qt.needsUpdate=!0,Ze=!0}}Ze===!0&&(b.updateMultisampleRenderTarget(B),b.updateRenderTargetMipmap(B)),g.setRenderTarget(qe),g.setClearColor(Z,D),g.toneMapping=Xe}function yo(U,se,he){let pe=se.isScene===!0?se.overrideMaterial:null;for(let ue=0,ze=U.length;ue<ze;ue++){let qe=U[ue],Xe=qe.object,Ze=qe.geometry,nt=pe===null?qe.material:pe,Ke=qe.group;Xe.layers.test(he.layers)&&Fu(Xe,se,he,Ze,nt,Ke)}}function Fu(U,se,he,pe,ue,ze){U.onBeforeRender(g,se,he,pe,ue,ze),U.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),ue.onBeforeRender(g,se,he,pe,U,ze),ue.transparent===!0&&ue.side===it&&ue.forceSinglePass===!1?(ue.side=rn,ue.needsUpdate=!0,g.renderBufferDirect(he,se,pe,ue,U,ze),ue.side=Zi,ue.needsUpdate=!0,g.renderBufferDirect(he,se,pe,ue,U,ze),ue.side=it):g.renderBufferDirect(he,se,pe,ue,U,ze),U.onAfterRender(g,se,he,pe,ue,ze)}function _o(U,se,he){se.isScene!==!0&&(se=de);let pe=j.get(U),ue=p.state.lights,ze=p.state.shadowsArray,qe=ue.state.version,Xe=be.getParameters(U,ue.state,ze,se,he),Ze=be.getProgramCacheKey(Xe),nt=pe.programs;pe.environment=U.isMeshStandardMaterial?se.environment:null,pe.fog=se.fog,pe.envMap=(U.isMeshStandardMaterial?V:E).get(U.envMap||pe.environment),nt===void 0&&(U.addEventListener("dispose",Ae),nt=new Map,pe.programs=nt);let Ke=nt.get(Ze);if(Ke!==void 0){if(pe.currentProgram===Ke&&pe.lightsStateVersion===qe)return zu(U,Xe),Ke}else Xe.uniforms=be.getUniforms(U),U.onBuild(he,Xe,g),U.onBeforeCompile(Xe,g),Ke=be.acquireProgram(Xe,Ze),nt.set(Ze,Ke),pe.uniforms=Xe.uniforms;let et=pe.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(et.clippingPlanes=Pe.uniform),zu(U,Xe),pe.needsLights=Lp(U),pe.lightsStateVersion=qe,pe.needsLights&&(et.ambientLightColor.value=ue.state.ambient,et.lightProbe.value=ue.state.probe,et.directionalLights.value=ue.state.directional,et.directionalLightShadows.value=ue.state.directionalShadow,et.spotLights.value=ue.state.spot,et.spotLightShadows.value=ue.state.spotShadow,et.rectAreaLights.value=ue.state.rectArea,et.ltc_1.value=ue.state.rectAreaLTC1,et.ltc_2.value=ue.state.rectAreaLTC2,et.pointLights.value=ue.state.point,et.pointLightShadows.value=ue.state.pointShadow,et.hemisphereLights.value=ue.state.hemi,et.directionalShadowMap.value=ue.state.directionalShadowMap,et.directionalShadowMatrix.value=ue.state.directionalShadowMatrix,et.spotShadowMap.value=ue.state.spotShadowMap,et.spotLightMatrix.value=ue.state.spotLightMatrix,et.spotLightMap.value=ue.state.spotLightMap,et.pointShadowMap.value=ue.state.pointShadowMap,et.pointShadowMatrix.value=ue.state.pointShadowMatrix),pe.currentProgram=Ke,pe.uniformsList=null,Ke}function Nu(U){if(U.uniformsList===null){let se=U.currentProgram.getUniforms();U.uniformsList=or.seqWithValue(se.seq,U.uniforms)}return U.uniformsList}function zu(U,se){let he=j.get(U);he.outputColorSpace=se.outputColorSpace,he.batching=se.batching,he.instancing=se.instancing,he.instancingColor=se.instancingColor,he.skinning=se.skinning,he.morphTargets=se.morphTargets,he.morphNormals=se.morphNormals,he.morphColors=se.morphColors,he.morphTargetsCount=se.morphTargetsCount,he.numClippingPlanes=se.numClippingPlanes,he.numIntersection=se.numClipIntersection,he.vertexAlphas=se.vertexAlphas,he.vertexTangents=se.vertexTangents,he.toneMapping=se.toneMapping}function Cp(U,se,he,pe,ue){se.isScene!==!0&&(se=de),b.resetTextureUnits();let ze=se.fog,qe=pe.isMeshStandardMaterial?se.environment:null,Xe=R===null?g.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Gn,Ze=(pe.isMeshStandardMaterial?V:E).get(pe.envMap||qe),nt=pe.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,Ke=!!he.attributes.tangent&&(!!pe.normalMap||pe.anisotropy>0),et=!!he.morphAttributes.position,Pt=!!he.morphAttributes.normal,_n=!!he.morphAttributes.color,qt=si;pe.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(qt=g.toneMapping);let vi=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,St=vi!==void 0?vi.length:0,ot=j.get(pe),al=p.state.lights;if(G===!0&&(z===!0||U!==Y)){let Rn=U===Y&&pe.id===C;Pe.setState(pe,U,Rn)}let At=!1;pe.version===ot.__version?(ot.needsLights&&ot.lightsStateVersion!==al.state.version||ot.outputColorSpace!==Xe||ue.isBatchedMesh&&ot.batching===!1||!ue.isBatchedMesh&&ot.batching===!0||ue.isInstancedMesh&&ot.instancing===!1||!ue.isInstancedMesh&&ot.instancing===!0||ue.isSkinnedMesh&&ot.skinning===!1||!ue.isSkinnedMesh&&ot.skinning===!0||ue.isInstancedMesh&&ot.instancingColor===!0&&ue.instanceColor===null||ue.isInstancedMesh&&ot.instancingColor===!1&&ue.instanceColor!==null||ot.envMap!==Ze||pe.fog===!0&&ot.fog!==ze||ot.numClippingPlanes!==void 0&&(ot.numClippingPlanes!==Pe.numPlanes||ot.numIntersection!==Pe.numIntersection)||ot.vertexAlphas!==nt||ot.vertexTangents!==Ke||ot.morphTargets!==et||ot.morphNormals!==Pt||ot.morphColors!==_n||ot.toneMapping!==qt||N.isWebGL2===!0&&ot.morphTargetsCount!==St)&&(At=!0):(At=!0,ot.__version=pe.version);let rs=ot.currentProgram;At===!0&&(rs=_o(pe,se,ue));let Ou=!1,Rr=!1,ll=!1,tn=rs.getUniforms(),os=ot.uniforms;if(P.useProgram(rs.program)&&(Ou=!0,Rr=!0,ll=!0),pe.id!==C&&(C=pe.id,Rr=!0),Ou||Y!==U){tn.setValue(w,"projectionMatrix",U.projectionMatrix),tn.setValue(w,"viewMatrix",U.matrixWorldInverse);let Rn=tn.map.cameraPosition;Rn!==void 0&&Rn.setValue(w,$.setFromMatrixPosition(U.matrixWorld)),N.logarithmicDepthBuffer&&tn.setValue(w,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(pe.isMeshPhongMaterial||pe.isMeshToonMaterial||pe.isMeshLambertMaterial||pe.isMeshBasicMaterial||pe.isMeshStandardMaterial||pe.isShaderMaterial)&&tn.setValue(w,"isOrthographic",U.isOrthographicCamera===!0),Y!==U&&(Y=U,Rr=!0,ll=!0)}if(ue.isSkinnedMesh){tn.setOptional(w,ue,"bindMatrix"),tn.setOptional(w,ue,"bindMatrixInverse");let Rn=ue.skeleton;Rn&&(N.floatVertexTextures?(Rn.boneTexture===null&&Rn.computeBoneTexture(),tn.setValue(w,"boneTexture",Rn.boneTexture,b)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}ue.isBatchedMesh&&(tn.setOptional(w,ue,"batchingTexture"),tn.setValue(w,"batchingTexture",ue._matricesTexture,b));let cl=he.morphAttributes;if((cl.position!==void 0||cl.normal!==void 0||cl.color!==void 0&&N.isWebGL2===!0)&&Re.update(ue,he,rs),(Rr||ot.receiveShadow!==ue.receiveShadow)&&(ot.receiveShadow=ue.receiveShadow,tn.setValue(w,"receiveShadow",ue.receiveShadow)),pe.isMeshGouraudMaterial&&pe.envMap!==null&&(os.envMap.value=Ze,os.flipEnvMap.value=Ze.isCubeTexture&&Ze.isRenderTargetTexture===!1?-1:1),Rr&&(tn.setValue(w,"toneMappingExposure",g.toneMappingExposure),ot.needsLights&&Pp(os,ll),ze&&pe.fog===!0&&ye.refreshFogUniforms(os,ze),ye.refreshMaterialUniforms(os,pe,ee,X,B),or.upload(w,Nu(ot),os,b)),pe.isShaderMaterial&&pe.uniformsNeedUpdate===!0&&(or.upload(w,Nu(ot),os,b),pe.uniformsNeedUpdate=!1),pe.isSpriteMaterial&&tn.setValue(w,"center",ue.center),tn.setValue(w,"modelViewMatrix",ue.modelViewMatrix),tn.setValue(w,"normalMatrix",ue.normalMatrix),tn.setValue(w,"modelMatrix",ue.matrixWorld),pe.isShaderMaterial||pe.isRawShaderMaterial){let Rn=pe.uniformsGroups;for(let ul=0,Ip=Rn.length;ul<Ip;ul++)if(N.isWebGL2){let ku=Rn[ul];Le.update(ku,rs),Le.bind(ku,rs)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return rs}function Pp(U,se){U.ambientLightColor.needsUpdate=se,U.lightProbe.needsUpdate=se,U.directionalLights.needsUpdate=se,U.directionalLightShadows.needsUpdate=se,U.pointLights.needsUpdate=se,U.pointLightShadows.needsUpdate=se,U.spotLights.needsUpdate=se,U.spotLightShadows.needsUpdate=se,U.rectAreaLights.needsUpdate=se,U.hemisphereLights.needsUpdate=se}function Lp(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(U,se,he){j.get(U.texture).__webglTexture=se,j.get(U.depthTexture).__webglTexture=he;let pe=j.get(U);pe.__hasExternalTextures=!0,pe.__hasExternalTextures&&(pe.__autoAllocateDepthBuffer=he===void 0,pe.__autoAllocateDepthBuffer||F.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),pe.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(U,se){let he=j.get(U);he.__webglFramebuffer=se,he.__useDefaultFramebuffer=se===void 0},this.setRenderTarget=function(U,se=0,he=0){R=U,T=se,S=he;let pe=!0,ue=null,ze=!1,qe=!1;if(U){let Ze=j.get(U);Ze.__useDefaultFramebuffer!==void 0?(P.bindFramebuffer(w.FRAMEBUFFER,null),pe=!1):Ze.__webglFramebuffer===void 0?b.setupRenderTarget(U):Ze.__hasExternalTextures&&b.rebindTextures(U,j.get(U.texture).__webglTexture,j.get(U.depthTexture).__webglTexture);let nt=U.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(qe=!0);let Ke=j.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(Ke[se])?ue=Ke[se][he]:ue=Ke[se],ze=!0):N.isWebGL2&&U.samples>0&&b.useMultisampledRTT(U)===!1?ue=j.get(U).__webglMultisampledFramebuffer:Array.isArray(Ke)?ue=Ke[he]:ue=Ke,M.copy(U.viewport),A.copy(U.scissor),I=U.scissorTest}else M.copy(ae).multiplyScalar(ee).floor(),A.copy(le).multiplyScalar(ee).floor(),I=fe;if(P.bindFramebuffer(w.FRAMEBUFFER,ue)&&N.drawBuffers&&pe&&P.drawBuffers(U,ue),P.viewport(M),P.scissor(A),P.setScissorTest(I),ze){let Ze=j.get(U.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ze.__webglTexture,he)}else if(qe){let Ze=j.get(U.texture),nt=se||0;w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ze.__webglTexture,he||0,nt)}C=-1},this.readRenderTargetPixels=function(U,se,he,pe,ue,ze,qe){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=j.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&qe!==void 0&&(Xe=Xe[qe]),Xe){P.bindFramebuffer(w.FRAMEBUFFER,Xe);try{let Ze=U.texture,nt=Ze.format,Ke=Ze.type;if(nt!==Bn&&xe.convert(nt)!==w.getParameter(w.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let et=Ke===un&&(F.has("EXT_color_buffer_half_float")||N.isWebGL2&&F.has("EXT_color_buffer_float"));if(Ke!==Xi&&xe.convert(Ke)!==w.getParameter(w.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ke===Si&&(N.isWebGL2||F.has("OES_texture_float")||F.has("WEBGL_color_buffer_float")))&&!et){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}se>=0&&se<=U.width-pe&&he>=0&&he<=U.height-ue&&w.readPixels(se,he,pe,ue,xe.convert(nt),xe.convert(Ke),ze)}finally{let Ze=R!==null?j.get(R).__webglFramebuffer:null;P.bindFramebuffer(w.FRAMEBUFFER,Ze)}}},this.copyFramebufferToTexture=function(U,se,he=0){let pe=Math.pow(2,-he),ue=Math.floor(se.image.width*pe),ze=Math.floor(se.image.height*pe);b.setTexture2D(se,0),w.copyTexSubImage2D(w.TEXTURE_2D,he,0,0,U.x,U.y,ue,ze),P.unbindTexture()},this.copyTextureToTexture=function(U,se,he,pe=0){let ue=se.image.width,ze=se.image.height,qe=xe.convert(he.format),Xe=xe.convert(he.type);b.setTexture2D(he,0),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,he.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,he.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,he.unpackAlignment),se.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,pe,U.x,U.y,ue,ze,qe,Xe,se.image.data):se.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,pe,U.x,U.y,se.mipmaps[0].width,se.mipmaps[0].height,qe,se.mipmaps[0].data):w.texSubImage2D(w.TEXTURE_2D,pe,U.x,U.y,qe,Xe,se.image),pe===0&&he.generateMipmaps&&w.generateMipmap(w.TEXTURE_2D),P.unbindTexture()},this.copyTextureToTexture3D=function(U,se,he,pe,ue=0){if(g.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ze=U.max.x-U.min.x+1,qe=U.max.y-U.min.y+1,Xe=U.max.z-U.min.z+1,Ze=xe.convert(pe.format),nt=xe.convert(pe.type),Ke;if(pe.isData3DTexture)b.setTexture3D(pe,0),Ke=w.TEXTURE_3D;else if(pe.isDataArrayTexture||pe.isCompressedArrayTexture)b.setTexture2DArray(pe,0),Ke=w.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,pe.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pe.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,pe.unpackAlignment);let et=w.getParameter(w.UNPACK_ROW_LENGTH),Pt=w.getParameter(w.UNPACK_IMAGE_HEIGHT),_n=w.getParameter(w.UNPACK_SKIP_PIXELS),qt=w.getParameter(w.UNPACK_SKIP_ROWS),vi=w.getParameter(w.UNPACK_SKIP_IMAGES),St=he.isCompressedTexture?he.mipmaps[ue]:he.image;w.pixelStorei(w.UNPACK_ROW_LENGTH,St.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,St.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,U.min.x),w.pixelStorei(w.UNPACK_SKIP_ROWS,U.min.y),w.pixelStorei(w.UNPACK_SKIP_IMAGES,U.min.z),he.isDataTexture||he.isData3DTexture?w.texSubImage3D(Ke,ue,se.x,se.y,se.z,ze,qe,Xe,Ze,nt,St.data):he.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),w.compressedTexSubImage3D(Ke,ue,se.x,se.y,se.z,ze,qe,Xe,Ze,St.data)):w.texSubImage3D(Ke,ue,se.x,se.y,se.z,ze,qe,Xe,Ze,nt,St),w.pixelStorei(w.UNPACK_ROW_LENGTH,et),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Pt),w.pixelStorei(w.UNPACK_SKIP_PIXELS,_n),w.pixelStorei(w.UNPACK_SKIP_ROWS,qt),w.pixelStorei(w.UNPACK_SKIP_IMAGES,vi),ue===0&&pe.generateMipmaps&&w.generateMipmap(Ke),P.unbindTexture()},this.initTexture=function(U){U.isCubeTexture?b.setTextureCube(U,0):U.isData3DTexture?b.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?b.setTexture2DArray(U,0):b.setTexture2D(U,0),P.unbindTexture()},this.resetState=function(){T=0,S=0,R=null,P.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Nc?"display-p3":"srgb",t.unpackColorSpace=vt.workingColorSpace===Aa?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===zt?ms:Df}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===ms?zt:Gn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},cc=class extends gs{};cc.prototype.isWebGL1Renderer=!0;var xn=class extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var Ji=class extends kt{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Jt,u=Jt,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gt=class extends jt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Js=new ut,cf=new ut,Vo=[],uf=new Wn,Fx=new ut,Ur=new He,Fr=new Ri,dr=class extends He{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gt(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Fx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Js),uf.copy(e.boundingBox).applyMatrix4(Js),this.boundingBox.union(uf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ri),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Js),Fr.copy(e.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(Fr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(i),e.ray.intersectsSphere(Fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Js),cf.multiplyMatrices(i,Js),Ur.matrixWorld=cf,Ur.raycast(e,Vo);for(let a=0,o=Vo.length;a<o;a++){let l=Vo[a];l.instanceId=r,l.object=this,t.push(l)}Vo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new gt(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var uc=class extends Ki{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},hf=new L,ff=new L,df=new ut,Bl=new ur,Go=new Ri,hc=class extends bn{constructor(e=new je,t=new uc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)hf.fromBufferAttribute(t,s-1),ff.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=hf.distanceTo(ff);e.setAttribute("lineDistance",new Se(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Go.copy(i.boundingSphere),Go.applyMatrix4(s),Go.radius+=r,e.ray.intersectsSphere(Go)===!1)return;df.copy(s).invert(),Bl.copy(e.ray).applyMatrix4(df);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new L,u=new L,h=new L,f=new L,m=this.isLineSegments?2:1,v=i.index,p=i.attributes.position;if(v!==null){let d=Math.max(0,a.start),y=Math.min(v.count,a.start+a.count);for(let g=d,_=y-1;g<_;g+=m){let T=v.getX(g),S=v.getX(g+1);if(c.fromBufferAttribute(p,T),u.fromBufferAttribute(p,S),Bl.distanceSqToSegment(c,u,f,h)>l)continue;f.applyMatrix4(this.matrixWorld);let C=e.ray.origin.distanceTo(f);C<e.near||C>e.far||t.push({distance:C,point:h.clone().applyMatrix4(this.matrixWorld),index:g,face:null,faceIndex:null,object:this})}}else{let d=Math.max(0,a.start),y=Math.min(p.count,a.start+a.count);for(let g=d,_=y-1;g<_;g+=m){if(c.fromBufferAttribute(p,g),u.fromBufferAttribute(p,g+1),Bl.distanceSqToSegment(c,u,f,h)>l)continue;f.applyMatrix4(this.matrixWorld);let S=e.ray.origin.distanceTo(f);S<e.near||S>e.far||t.push({distance:S,point:h.clone().applyMatrix4(this.matrixWorld),index:g,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},pf=new L,mf=new L,pr=class extends hc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)pf.fromBufferAttribute(t,s),mf.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+pf.distanceTo(mf);e.setAttribute("lineDistance",new Se(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var fc=class extends Ki{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vf=new ut,dc=new ur,Wo=new Ri,qo=new L,Ci=class extends bn{constructor(e=new je,t=new fc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wo.copy(i.boundingSphere),Wo.applyMatrix4(s),Wo.radius+=r,e.ray.intersectsSphere(Wo)===!1)return;vf.copy(s).invert(),dc.copy(e.ray).applyMatrix4(vf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let v=f,x=m;v<x;v++){let p=c.getX(v);qo.fromBufferAttribute(h,p),gf(qo,p,l,s,e,t,this)}}else{let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=f,x=m;v<x;v++)qo.fromBufferAttribute(h,v),gf(qo,v,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function gf(n,e,t,i,s,r,a){let o=dc.distanceSqToPoint(n);if(o<t){let l=new L;dc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var ma=class extends kt{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:Rt,this.magFilter=r!==void 0?r:Rt,this.generateMipmaps=!1;let u=this;function h(){u.needsUpdate=!0,e.requestVideoFrameCallback(h)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(h)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var hn=class extends kt{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],f=i[s+1]-u,m=(a-u)/f;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Me:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new L,s=[],r=[],a=[],o=new L,l=new ut;for(let m=0;m<=e;m++){let v=m/e;s[m]=this.getTangentAt(v,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(Yt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,v))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(Yt(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(m=-m);for(let v=1;v<=e;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],m*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Yr=class extends Pn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new Me,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*u-m*h+this.aX,c=f*h+m*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},pc=class extends Yr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Bc(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,m=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,m*=u,s(a,o,f,m)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Xo=new L,Hl=new Bc,Vl=new Bc,Gl=new Bc,qn=class extends Pn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new L){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Xo.subVectors(s[0],s[1]).add(s[0]),c=Xo);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Xo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Xo),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(h),m),x=Math.pow(h.distanceToSquared(f),m),p=Math.pow(f.distanceToSquared(u),m);x<1e-4&&(x=1),v<1e-4&&(v=x),p<1e-4&&(p=x),Hl.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,v,x,p),Vl.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,v,x,p),Gl.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,v,x,p)}else this.curveType==="catmullrom"&&(Hl.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Vl.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Gl.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(Hl.calc(l),Vl.calc(l),Gl.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xf(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Nx(n,e){let t=1-n;return t*t*e}function zx(n,e){return 2*(1-n)*n*e}function Ox(n,e){return n*n*e}function kr(n,e,t,i){return Nx(n,e)+zx(n,t)+Ox(n,i)}function kx(n,e){let t=1-n;return t*t*t*e}function Bx(n,e){let t=1-n;return 3*t*t*n*e}function Hx(n,e){return 3*(1-n)*n*n*e}function Vx(n,e){return n*n*n*e}function Br(n,e,t,i,s){return kx(n,e)+Bx(n,t)+Hx(n,i)+Vx(n,s)}var va=class extends Pn{constructor(e=new Me,t=new Me,i=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Me){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Br(e,s.x,r.x,a.x,o.x),Br(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mc=class extends Pn{constructor(e=new L,t=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Br(e,s.x,r.x,a.x,o.x),Br(e,s.y,r.y,a.y,o.y),Br(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ga=class extends Pn{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vc=class extends Pn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends Pn{constructor(e=new Me,t=new Me,i=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Me){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(kr(e,s.x,r.x,a.x),kr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends Pn{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(kr(e,s.x,r.x,a.x),kr(e,s.y,r.y,a.y),kr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends Pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(xf(o,l.x,c.x,u.x,h.x),xf(o,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},Ma=Object.freeze({__proto__:null,ArcCurve:pc,CatmullRomCurve3:qn,CubicBezierCurve:va,CubicBezierCurve3:mc,EllipseCurve:Yr,LineCurve:ga,LineCurve3:vc,QuadraticBezierCurve:xa,QuadraticBezierCurve3:ya,SplineCurve:_a}),gc=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ma[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Ma[s.type]().fromJSON(s))}return this}},ji=class extends gc{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ga(this.currentPoint.clone(),new Me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new xa(this.currentPoint.clone(),new Me(e,t),new Me(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new va(this.currentPoint.clone(),new Me(e,t),new Me(i,s),new Me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new _a(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Yr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},xc=class n extends je{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Yt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,h=new L,f=new Me,m=new L,v=new L,x=new L,p=0,d=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,d=e[y+1].y-e[y].y,m.x=d*1,m.y=-p,m.z=d*0,x.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:p=e[y+1].x-e[y].x,d=e[y+1].y-e[y].y,m.x=d*1,m.y=-p,m.z=d*0,v.copy(m),m.x+=x.x,m.y+=x.y,m.z+=x.z,m.normalize(),l.push(m.x,m.y,m.z),x.copy(v)}for(let y=0;y<=t;y++){let g=i+y*u*s,_=Math.sin(g),T=Math.cos(g);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*_,h.y=e[S].y,h.z=e[S].x*T,a.push(h.x,h.y,h.z),f.x=y/t,f.y=S/(e.length-1),o.push(f.x,f.y);let R=l[3*S+0]*_,C=l[3*S+1],Y=l[3*S+0]*T;c.push(R,C,Y)}}for(let y=0;y<t;y++)for(let g=0;g<e.length-1;g++){let _=g+y*e.length,T=_,S=_+e.length,R=_+e.length+1,C=_+1;r.push(T,S,C),r.push(R,C,S)}this.setIndex(r),this.setAttribute("position",new Se(a,3)),this.setAttribute("uv",new Se(o,2)),this.setAttribute("normal",new Se(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},wa=class n extends xc{constructor(e=1,t=1,i=4,s=8){let r=new ji;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}};var Xn=class n extends je{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],m=[],v=0,x=[],p=i/2,d=0;y(),a===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(u),this.setAttribute("position",new Se(h,3)),this.setAttribute("normal",new Se(f,3)),this.setAttribute("uv",new Se(m,2));function y(){let _=new L,T=new L,S=0,R=(t-e)/i;for(let C=0;C<=r;C++){let Y=[],M=C/r,A=M*(t-e)+e;for(let I=0;I<=s;I++){let Z=I/s,D=Z*l+o,k=Math.sin(D),X=Math.cos(D);T.x=A*k,T.y=-M*i+p,T.z=A*X,h.push(T.x,T.y,T.z),_.set(k,R,X).normalize(),f.push(_.x,_.y,_.z),m.push(Z,1-M),Y.push(v++)}x.push(Y)}for(let C=0;C<s;C++)for(let Y=0;Y<r;Y++){let M=x[Y][C],A=x[Y+1][C],I=x[Y+1][C+1],Z=x[Y][C+1];u.push(M,A,Z),u.push(A,I,Z),S+=6}c.addGroup(d,S,0),d+=S}function g(_){let T=v,S=new Me,R=new L,C=0,Y=_===!0?e:t,M=_===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,p*M,0),f.push(0,M,0),m.push(.5,.5),v++;let A=v;for(let I=0;I<=s;I++){let D=I/s*l+o,k=Math.cos(D),X=Math.sin(D);R.x=Y*X,R.y=p*M,R.z=Y*k,h.push(R.x,R.y,R.z),f.push(0,M,0),S.x=k*.5+.5,S.y=X*.5*M+.5,m.push(S.x,S.y),v++}for(let I=0;I<s;I++){let Z=T+I,D=A+I;_===!0?u.push(D,D+1,Z):u.push(D+1,D,Z),C+=3}c.addGroup(d,C,_===!0?1:2),d+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var yc=class n extends je{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new Se(r,3)),this.setAttribute("normal",new Se(r.slice(),3)),this.setAttribute("uv",new Se(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let g=new L,_=new L,T=new L;for(let S=0;S<t.length;S+=3)m(t[S+0],g),m(t[S+1],_),m(t[S+2],T),l(g,_,T,y)}function l(y,g,_,T){let S=T+1,R=[];for(let C=0;C<=S;C++){R[C]=[];let Y=y.clone().lerp(_,C/S),M=g.clone().lerp(_,C/S),A=S-C;for(let I=0;I<=A;I++)I===0&&C===S?R[C][I]=Y:R[C][I]=Y.clone().lerp(M,I/A)}for(let C=0;C<S;C++)for(let Y=0;Y<2*(S-C)-1;Y++){let M=Math.floor(Y/2);Y%2===0?(f(R[C][M+1]),f(R[C+1][M]),f(R[C][M])):(f(R[C][M+1]),f(R[C+1][M+1]),f(R[C+1][M]))}}function c(y){let g=new L;for(let _=0;_<r.length;_+=3)g.x=r[_+0],g.y=r[_+1],g.z=r[_+2],g.normalize().multiplyScalar(y),r[_+0]=g.x,r[_+1]=g.y,r[_+2]=g.z}function u(){let y=new L;for(let g=0;g<r.length;g+=3){y.x=r[g+0],y.y=r[g+1],y.z=r[g+2];let _=p(y)/2/Math.PI+.5,T=d(y)/Math.PI+.5;a.push(_,1-T)}v(),h()}function h(){for(let y=0;y<a.length;y+=6){let g=a[y+0],_=a[y+2],T=a[y+4],S=Math.max(g,_,T),R=Math.min(g,_,T);S>.9&&R<.1&&(g<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),T<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function m(y,g){let _=y*3;g.x=e[_+0],g.y=e[_+1],g.z=e[_+2]}function v(){let y=new L,g=new L,_=new L,T=new L,S=new Me,R=new Me,C=new Me;for(let Y=0,M=0;Y<r.length;Y+=9,M+=6){y.set(r[Y+0],r[Y+1],r[Y+2]),g.set(r[Y+3],r[Y+4],r[Y+5]),_.set(r[Y+6],r[Y+7],r[Y+8]),S.set(a[M+0],a[M+1]),R.set(a[M+2],a[M+3]),C.set(a[M+4],a[M+5]),T.copy(y).add(g).add(_).divideScalar(3);let A=p(T);x(S,M+0,y,A),x(R,M+2,g,A),x(C,M+4,_,A)}}function x(y,g,_,T){T<0&&y.x===1&&(a[g]=y.x-1),_.x===0&&_.z===0&&(a[g]=T/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Pi=class extends ji{constructor(e){super(e),this.uuid=ws(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new ji().fromJSON(s))}return this}},Gx={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=qf(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,u,h,f,m;if(i&&(r=Zx(n,e,r,t)),n.length>80*t){o=c=n[0],l=u=n[1];for(let v=t;v<s;v+=t)h=n[v],f=n[v+1],h<o&&(o=h),f<l&&(l=f),h>c&&(c=h),f>u&&(u=f);m=Math.max(c-o,u-l),m=m!==0?32767/m:0}return Zr(r,a,t,o,l,m,0),a}};function qf(n,e,t,i,s){let r,a;if(s===ry(n,e,t,i)>0)for(r=e;r<t;r+=i)a=yf(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=yf(r,n[r],n[r+1],a);return a&&Ca(a,a.next)&&(Kr(a),a=a.next),a}function xs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ca(t,t.next)||Tt(t.prev,t,t.next)===0)){if(Kr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Zr(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Qx(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?qx(n,i,s,r):Wx(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),Kr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Xx(xs(n),e,t),Zr(n,e,t,i,s,r,2)):a===2&&Yx(n,e,t,i,s,r):Zr(xs(n),e,t,i,s,r,1);break}}}function Wx(n){let e=n.prev,t=n,i=n.next;if(Tt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=s<r?s<a?s:a:r<a?r:a,h=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,m=o>l?o>c?o:c:l>c?l:c,v=i.next;for(;v!==e;){if(v.x>=u&&v.x<=f&&v.y>=h&&v.y<=m&&nr(s,o,r,l,a,c,v.x,v.y)&&Tt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function qx(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Tt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,f=a.y,m=o<l?o<c?o:c:l<c?l:c,v=u<h?u<f?u:f:h<f?h:f,x=o>l?o>c?o:c:l>c?l:c,p=u>h?u>f?u:f:h>f?h:f,d=_c(m,v,e,t,i),y=_c(x,p,e,t,i),g=n.prevZ,_=n.nextZ;for(;g&&g.z>=d&&_&&_.z<=y;){if(g.x>=m&&g.x<=x&&g.y>=v&&g.y<=p&&g!==s&&g!==a&&nr(o,u,l,h,c,f,g.x,g.y)&&Tt(g.prev,g,g.next)>=0||(g=g.prevZ,_.x>=m&&_.x<=x&&_.y>=v&&_.y<=p&&_!==s&&_!==a&&nr(o,u,l,h,c,f,_.x,_.y)&&Tt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;g&&g.z>=d;){if(g.x>=m&&g.x<=x&&g.y>=v&&g.y<=p&&g!==s&&g!==a&&nr(o,u,l,h,c,f,g.x,g.y)&&Tt(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;_&&_.z<=y;){if(_.x>=m&&_.x<=x&&_.y>=v&&_.y<=p&&_!==s&&_!==a&&nr(o,u,l,h,c,f,_.x,_.y)&&Tt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Xx(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!Ca(s,r)&&Xf(s,i,i.next,r)&&$r(s,r)&&$r(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Kr(i),Kr(i.next),i=n=r),i=i.next}while(i!==n);return xs(i)}function Yx(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ny(a,o)){let l=Yf(a,o);a=xs(a,a.next),l=xs(l,l.next),Zr(a,e,t,i,s,r,0),Zr(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Zx(n,e,t,i){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=qf(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(ty(c));for(s.sort($x),r=0;r<s.length;r++)t=Kx(s[r],t);return t}function $x(n,e){return n.x-e.x}function Kx(n,e){let t=Jx(n,e);if(!t)return e;let i=Yf(t,n);return xs(i,i.next),xs(t,t.next)}function Jx(n,e){let t=e,i=-1/0,s,r=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let f=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>i&&(i=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,u=1/0,h;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&nr(a<c?r:i,a,l,c,a<c?i:r,a,t.x,t.y)&&(h=Math.abs(a-t.y)/(r-t.x),$r(t,n)&&(h<u||h===u&&(t.x>s.x||t.x===s.x&&jx(s,t)))&&(s=t,u=h)),t=t.next;while(t!==o);return s}function jx(n,e){return Tt(n.prev,n,e.prev)<0&&Tt(e.next,n,n.next)<0}function Qx(n,e,t,i){let s=n;do s.z===0&&(s.z=_c(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,ey(s)}function ey(n){let e,t,i,s,r,a,o,l,c=1;do{for(t=n,n=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(a>1);return n}function _c(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function ty(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function nr(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function ny(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!iy(n,e)&&($r(n,e)&&$r(e,n)&&sy(n,e)&&(Tt(n.prev,n,e.prev)||Tt(n,e.prev,e))||Ca(n,e)&&Tt(n.prev,n,n.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ca(n,e){return n.x===e.x&&n.y===e.y}function Xf(n,e,t,i){let s=Zo(Tt(n,e,t)),r=Zo(Tt(n,e,i)),a=Zo(Tt(t,i,n)),o=Zo(Tt(t,i,e));return!!(s!==r&&a!==o||s===0&&Yo(n,t,e)||r===0&&Yo(n,i,e)||a===0&&Yo(t,n,i)||o===0&&Yo(t,e,i))}function Yo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Zo(n){return n>0?1:n<0?-1:0}function iy(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Xf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function $r(n,e){return Tt(n.prev,n,n.next)<0?Tt(n,e,n.next)>=0&&Tt(n,n.prev,e)>=0:Tt(n,e,n.prev)<0||Tt(n,n.next,e)<0}function sy(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Yf(n,e){let t=new Mc(n.i,n.x,n.y),i=new Mc(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function yf(n,e,t,i){let s=new Mc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Kr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Mc(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ry(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Yi=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];_f(e),Mf(i,e);let a=e.length;t.forEach(_f);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Mf(i,t[l]);let o=Gx.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function _f(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Mf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var mr=class n extends je{constructor(e=new Pi([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Se(s,3)),this.setAttribute("uv",new Se(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:m-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:oy,g,_=!1,T,S,R,C;d&&(g=d.getSpacedPoints(u),_=!0,f=!1,T=d.computeFrenetFrames(u,!1),S=new L,R=new L,C=new L),f||(p=0,m=0,v=0,x=0);let Y=o.extractPoints(c),M=Y.shape,A=Y.holes;if(!Yi.isClockWise(M)){M=M.reverse();for(let w=0,W=A.length;w<W;w++){let F=A[w];Yi.isClockWise(F)&&(A[w]=F.reverse())}}let Z=Yi.triangulateShape(M,A),D=M;for(let w=0,W=A.length;w<W;w++){let F=A[w];M=M.concat(F)}function k(w,W,F){return W||console.error("THREE.ExtrudeGeometry: vec does not exist"),w.clone().addScaledVector(W,F)}let X=M.length,ee=Z.length;function Q(w,W,F){let N,P,q,j=w.x-W.x,b=w.y-W.y,E=F.x-w.x,V=F.y-w.y,ne=j*j+b*b,ie=j*V-b*E;if(Math.abs(ie)>Number.EPSILON){let re=Math.sqrt(ne),be=Math.sqrt(E*E+V*V),ye=W.x-b/re,Ce=W.y+j/re,De=F.x-V/be,Pe=F.y+E/be,J=((De-ye)*V-(Pe-Ce)*E)/(j*V-b*E);N=ye+j*J-w.x,P=Ce+b*J-w.y;let me=N*N+P*P;if(me<=2)return new Me(N,P);q=Math.sqrt(me/2)}else{let re=!1;j>Number.EPSILON?E>Number.EPSILON&&(re=!0):j<-Number.EPSILON?E<-Number.EPSILON&&(re=!0):Math.sign(b)===Math.sign(V)&&(re=!0),re?(N=-b,P=j,q=Math.sqrt(ne)):(N=j,P=b,q=Math.sqrt(ne/2))}return new Me(N/q,P/q)}let te=[];for(let w=0,W=D.length,F=W-1,N=w+1;w<W;w++,F++,N++)F===W&&(F=0),N===W&&(N=0),te[w]=Q(D[w],D[F],D[N]);let ae=[],le,fe=te.concat();for(let w=0,W=A.length;w<W;w++){let F=A[w];le=[];for(let N=0,P=F.length,q=P-1,j=N+1;N<P;N++,q++,j++)q===P&&(q=0),j===P&&(j=0),le[N]=Q(F[N],F[q],F[j]);ae.push(le),fe=fe.concat(le)}for(let w=0;w<p;w++){let W=w/p,F=m*Math.cos(W*Math.PI/2),N=v*Math.sin(W*Math.PI/2)+x;for(let P=0,q=D.length;P<q;P++){let j=k(D[P],te[P],N);H(j.x,j.y,-F)}for(let P=0,q=A.length;P<q;P++){let j=A[P];le=ae[P];for(let b=0,E=j.length;b<E;b++){let V=k(j[b],le[b],N);H(V.x,V.y,-F)}}}let _e=v+x;for(let w=0;w<X;w++){let W=f?k(M[w],fe[w],_e):M[w];_?(R.copy(T.normals[0]).multiplyScalar(W.x),S.copy(T.binormals[0]).multiplyScalar(W.y),C.copy(g[0]).add(R).add(S),H(C.x,C.y,C.z)):H(W.x,W.y,0)}for(let w=1;w<=u;w++)for(let W=0;W<X;W++){let F=f?k(M[W],fe[W],_e):M[W];_?(R.copy(T.normals[w]).multiplyScalar(F.x),S.copy(T.binormals[w]).multiplyScalar(F.y),C.copy(g[w]).add(R).add(S),H(C.x,C.y,C.z)):H(F.x,F.y,h/u*w)}for(let w=p-1;w>=0;w--){let W=w/p,F=m*Math.cos(W*Math.PI/2),N=v*Math.sin(W*Math.PI/2)+x;for(let P=0,q=D.length;P<q;P++){let j=k(D[P],te[P],N);H(j.x,j.y,h+F)}for(let P=0,q=A.length;P<q;P++){let j=A[P];le=ae[P];for(let b=0,E=j.length;b<E;b++){let V=k(j[b],le[b],N);_?H(V.x,V.y+g[u-1].y,g[u-1].x+F):H(V.x,V.y,h+F)}}}G(),z();function G(){let w=s.length/3;if(f){let W=0,F=X*W;for(let N=0;N<ee;N++){let P=Z[N];K(P[2]+F,P[1]+F,P[0]+F)}W=u+p*2,F=X*W;for(let N=0;N<ee;N++){let P=Z[N];K(P[0]+F,P[1]+F,P[2]+F)}}else{for(let W=0;W<ee;W++){let F=Z[W];K(F[2],F[1],F[0])}for(let W=0;W<ee;W++){let F=Z[W];K(F[0]+X*u,F[1]+X*u,F[2]+X*u)}}i.addGroup(w,s.length/3-w,0)}function z(){let w=s.length/3,W=0;B(D,W),W+=D.length;for(let F=0,N=A.length;F<N;F++){let P=A[F];B(P,W),W+=P.length}i.addGroup(w,s.length/3-w,1)}function B(w,W){let F=w.length;for(;--F>=0;){let N=F,P=F-1;P<0&&(P=w.length-1);for(let q=0,j=u+p*2;q<j;q++){let b=X*q,E=X*(q+1),V=W+N+b,ne=W+P+b,ie=W+P+E,re=W+N+E;$(V,ne,ie,re)}}}function H(w,W,F){l.push(w),l.push(W),l.push(F)}function K(w,W,F){de(w),de(W),de(F);let N=s.length/3,P=y.generateTopUV(i,s,N-3,N-2,N-1);ce(P[0]),ce(P[1]),ce(P[2])}function $(w,W,F,N){de(w),de(W),de(N),de(W),de(F),de(N);let P=s.length/3,q=y.generateSideWallUV(i,s,P-6,P-3,P-2,P-1);ce(q[0]),ce(q[1]),ce(q[3]),ce(q[1]),ce(q[2]),ce(q[3])}function de(w){s.push(l[w*3+0]),s.push(l[w*3+1]),s.push(l[w*3+2])}function ce(w){r.push(w.x),r.push(w.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return ay(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ma[s.type]().fromJSON(s)),new n(i,e.options)}},oy={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new Me(r,a),new Me(o,l),new Me(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[s*3],m=e[s*3+1],v=e[s*3+2],x=e[r*3],p=e[r*3+1],d=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new Me(a,1-l),new Me(c,1-h),new Me(f,1-v),new Me(x,1-d)]:[new Me(o,1-l),new Me(u,1-h),new Me(m,1-v),new Me(p,1-d)]}};function ay(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ba=class n extends yc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Ea=class n extends je{constructor(e=new Pi([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Se(s,3)),this.setAttribute("normal",new Se(r,3)),this.setAttribute("uv",new Se(a,2));function c(u){let h=s.length/3,f=u.extractPoints(t),m=f.shape,v=f.holes;Yi.isClockWise(m)===!1&&(m=m.reverse());for(let p=0,d=v.length;p<d;p++){let y=v[p];Yi.isClockWise(y)===!0&&(v[p]=y.reverse())}let x=Yi.triangulateShape(m,v);for(let p=0,d=v.length;p<d;p++){let y=v[p];m=m.concat(y)}for(let p=0,d=m.length;p<d;p++){let y=m[p];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let p=0,d=x.length;p<d;p++){let y=x[p],g=y[0]+h,_=y[1]+h,T=y[2]+h;i.push(g,_,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return ly(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function ly(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var ai=class n extends je{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new L,f=new L,m=[],v=[],x=[],p=[];for(let d=0;d<=i;d++){let y=[],g=d/i,_=0;d===0&&a===0?_=.5/t:d===i&&l===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){let S=T/t;h.x=-e*Math.cos(s+S*r)*Math.sin(a+g*o),h.y=e*Math.cos(a+g*o),h.z=e*Math.sin(s+S*r)*Math.sin(a+g*o),v.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),p.push(S+_,1-g),y.push(c++)}u.push(y)}for(let d=0;d<i;d++)for(let y=0;y<t;y++){let g=u[d][y+1],_=u[d][y],T=u[d+1][y],S=u[d+1][y+1];(d!==0||a>0)&&m.push(g,_,S),(d!==i-1||l<Math.PI)&&m.push(_,T,S)}this.setIndex(m),this.setAttribute("position",new Se(v,3)),this.setAttribute("normal",new Se(x,3)),this.setAttribute("uv",new Se(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vr=class n extends je{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],u=new L,h=new L,f=new L;for(let m=0;m<=i;m++)for(let v=0;v<=s;v++){let x=v/s*r,p=m/i*Math.PI*2;h.x=(e+t*Math.cos(p))*Math.cos(x),h.y=(e+t*Math.cos(p))*Math.sin(x),h.z=t*Math.sin(p),o.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(v/s),c.push(m/i)}for(let m=1;m<=i;m++)for(let v=1;v<=s;v++){let x=(s+1)*m+v-1,p=(s+1)*(m-1)+v-1,d=(s+1)*(m-1)+v,y=(s+1)*m+v;a.push(x,p,y),a.push(p,d,y)}this.setIndex(a),this.setAttribute("position",new Se(o,3)),this.setAttribute("normal",new Se(l,3)),this.setAttribute("uv",new Se(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var li=class n extends je{constructor(e=new ya(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new Me,u=new L,h=[],f=[],m=[],v=[];x(),this.setIndex(v),this.setAttribute("position",new Se(h,3)),this.setAttribute("normal",new Se(f,3)),this.setAttribute("uv",new Se(m,2));function x(){for(let g=0;g<t;g++)p(g);p(r===!1?t:0),y(),d()}function p(g){u=e.getPointAt(g/t,u);let _=a.normals[g],T=a.binormals[g];for(let S=0;S<=s;S++){let R=S/s*Math.PI*2,C=Math.sin(R),Y=-Math.cos(R);l.x=Y*_.x+C*T.x,l.y=Y*_.y+C*T.y,l.z=Y*_.z+C*T.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,h.push(o.x,o.y,o.z)}}function d(){for(let g=1;g<=t;g++)for(let _=1;_<=s;_++){let T=(s+1)*(g-1)+(_-1),S=(s+1)*g+(_-1),R=(s+1)*g+_,C=(s+1)*(g-1)+_;v.push(T,S,C),v.push(S,R,C)}}function y(){for(let g=0;g<=t;g++)for(let _=0;_<=s;_++)c.x=g/t,c.y=_/s,m.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Ma[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function $o(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function cy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var gr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wc=class extends gr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vh,endingEnd:vh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case gh:r=e,o=2*t-i;break;case xh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case gh:a=e,l=2*i-t;break;case xh:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,m=this._weightNext,v=(i-t)/(s-t),x=v*v,p=x*v,d=-f*p+2*f*x-f*v,y=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*v+1,g=(-1-m)*p+(1.5+m)*x+.5*v,_=m*p-m*x;for(let T=0;T!==o;++T)r[T]=d*a[u+T]+y*a[c+T]+g*a[l+T]+_*a[h+T];return r}},bc=class extends gr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},Ec=class extends gr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Yn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$o(t,this.TimeBufferType),this.values=$o(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:$o(e.times,Array),values:$o(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case jo:t=this.InterpolantFactoryMethodDiscrete;break;case Qo:t=this.InterpolantFactoryMethodLinear;break;case gl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jo;case this.InterpolantFactoryMethodLinear:return Qo;case this.InterpolantFactoryMethodSmooth:return gl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&cy(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===gl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*i,f=h-i,m=h+i;for(let v=0;v!==i;++v){let x=t[h+v];if(x!==t[f+v]||x!==t[m+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,f=a*i;for(let m=0;m!==i;++m)t[f+m]=t[h+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=Qo;var ys=class extends Yn{};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=jo;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Sc=class extends Yn{};Sc.prototype.ValueTypeName="color";var Tc=class extends Yn{};Tc.prototype.ValueTypeName="number";var Ac=class extends gr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)_t.slerpFlat(r,0,a,c-o,a,c,l);return r}},Jr=class extends Yn{InterpolantFactoryMethodLinear(e){return new Ac(this.times,this.values,this.getValueSize(),e)}};Jr.prototype.ValueTypeName="quaternion";Jr.prototype.DefaultInterpolation=Qo;Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends Yn{};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=jo;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Rc=class extends Yn{};Rc.prototype.ValueTypeName="vector";var Cc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let m=c[h],v=c[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return v}return null}}},uy=new Cc,Pc=class{constructor(e){this.manager=e!==void 0?e:uy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Pc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gt=class extends je{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Hc="\\[\\]\\.:\\/",hy=new RegExp("["+Hc+"]","g"),Vc="[^"+Hc+"]",fy="[^"+Hc.replace("\\.","")+"]",dy=/((?:WC+[\/:])*)/.source.replace("WC",Vc),py=/(WCOD+)?/.source.replace("WCOD",fy),my=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vc),vy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vc),gy=new RegExp("^"+dy+py+my+vy+"$"),xy=["material","materials","bones","map"],Lc=class{constructor(e,t,i){let s=i||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Et=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hy,"")}static parseTrackName(e){let t=gy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);xy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Lc;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M2=new Float32Array(1);var Sa=class{constructor(e,t,i=0,s=1/0){this.ray=new ur(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Wr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,i=[]){return Ic(e,this,i,t),i.sort(wf),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Ic(e[s],this,i,t);return i.sort(wf),i}};function wf(n,e){return n.distance-e.distance}function Ic(n,e,t,i){if(n.layers.test(e.layers)&&n.raycast(e,t),i===!0){let s=n.children;for(let r=0,a=s.length;r<a;r++)Ic(s[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"161"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="161");var yy=new Xr(-1,1,1,-1,0,1),Gc=class extends je{constructor(){super(),this.setAttribute("position",new Se([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Se([0,2,0,0,2,0],2))}},_y=new Gc,En=class{constructor(e){this._mesh=new He(_y,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,yy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var yr=n=>new Oe(n),My=new L(.118,.262,-1).normalize(),Ee={uTime:{value:0},uZoom:{value:0},uCam:{value:new L},uHillX:{value:5},uLow:{value:0},uRain:{value:0},uSnow:{value:0},uCloud:{value:0},uSun:{value:0},uDay:{value:0},uWarm:{value:0},uFrost:{value:0},uHeat:{value:0},uFlash:{value:0},uLit:{value:1},uPhase:{value:new Me(1,0)},uGreen:{value:new L(1,1,1)},uPtr:{value:new Je(0,0,0,0)},uShock:{value:new Je(0,0,-99,0)},uCalm:{value:0},uBlast:{value:[0,1,2,3].map(()=>new Je(0,0,-99,0))},uBlastOn:{value:0},uSpark:{value:new Je(0,0,-40,0)},cSpark:{value:new Oe(1,.62,.3)},uAmb:{value:new Oe(1,1,1)},cClk:{value:yr(8327705)},uNoise:{value:null},uMoon:{value:My},cMoon:{value:yr(16771528)},cGlow:{value:yr(9413542)},cMist:{value:yr(4939880)},cZen:{value:yr(726300)},cInk:{value:yr(857369)}};function $f(){let e=new Uint8Array(262144),t=7,i=()=>(t=t*16807%2147483647)/2147483647;for(let r=0;r<e.length;r++)e[r]=i()*255;let s=new Ji(e,256,256);return s.wrapS=s.wrapT=Hr,s.magFilter=s.minFilter=Rt,s.needsUpdate=!0,s}var Zf=`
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
`,Ln=(n,e,t=Ee.uHillX.value)=>{let i=(s,r,a)=>(a=Math.min(1,Math.max(0,(a-s)/(r-s))),a*a*(3-2*a));return .22*Math.sin(n*.35+1.3)*Math.cos(e*.3)+.1*Math.sin(n*.9+e*.7)+2.4*i(-14,-62,e)+4.3*Math.exp(-((n-t)**2/190+(e+42)**2/150))};function ht(n){let e=!!n.transparent,t=n.blending===cn,i=new $e({...n,uniforms:{...n.uniforms||{}},vertexShader:Zf+n.vertexShader,fragmentShader:Zf+n.fragmentShader.replace(/}\s*$/," vec4 q_=gl_FragColor; gl_FragColor=(q_.r>=0.&&q_.g>=0.&&q_.b>=0.&&q_.a>=0.)?min(q_,vec4(40.)):vec4(0.);"+(e?"":" gl_FragColor.a=clamp(35./(700.-gl_FragCoord.z*699.95)/60.,0.,1.);")+" }")});return e&&(i.blending=Zt,i.blendSrc=vs,i.blendDst=t?bt:Vn,i.blendSrcAlpha=Ms,i.blendDstAlpha=bt),Object.assign(i.uniforms,Ee),i}var Zn=n=>()=>(n=n*16807%2147483647)/2147483647;function jr(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new je,c=0;for(let u=0;u<n.length;++u){let h=n[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in h.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(h.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in h.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(h.morphAttributes[m])}if(e){let m;if(t)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0,h=[];for(let f=0;f<n.length;++f){let m=n[f].index;for(let v=0;v<m.count;++v)h.push(m.getX(v)+u);u+=n[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Kf(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let m=[];for(let x=0;x<a[u].length;++x)m.push(a[u][x][f]);let v=Kf(m);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(v)}}return l}function Kf(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new jt(a,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,m=u.count;f<m;f++)for(let v=0;v<t;v++){let x=u.getComponent(f,v);o.setComponent(f+h,v,x)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var Wc=(n,e,t)=>{let i=new je;return i.setAttribute("position",new Se(n,3)),i.setAttribute("g",new Se(e,4)),i.setIndex(t),i.computeVertexNormals(),i.toNonIndexed()};function Qr(n,e,t,i,s=0,r=44){let a=[],o=[],l=[],c=n.length;return n.forEach(([h,f],m)=>{for(let v=0;v<=r;v++){let x=Math.PI/2+(v/r-.5)*Math.PI*2,p=i?0:.0035*Math.sin(x*7+f*1.3+t)+.0025*Math.sin(x*13-f*2.1);if(a.push(e+Math.cos(x)*(h+p)-s*(f-2.85),f,Math.sin(x)*(h+p)),o.push(f,(v/r-.5)*Math.PI*2*n[0][0],t,i),m<c-1&&v<r){let d=m*(r+1)+v;l.push(d,d+r+1,d+1,d+1,d+r+1,d+r+2)}}}),Wc(a,o,l)}function bs({L:n,h:e,d:t,x:i=0,y:s=0,z:r=0,up:a=0,seed:o=0,kind:l=0,n:c=1,b:u=.018,flare:h=0,roof:f=0,stand:m=!1}){let v=e/2,x=t/2,p=f?[[x,-v],[x,-v+.05],[0,v],[-x,-v+.05],[-x,-v]]:[[x,-v+u],[x,v-u],[x-u,v],[-x+u,v],[-x,v-u],[-x,-v+u],[-x+u,-v],[x-u,-v]],d=[],y=0,g=(_,T)=>{let S=_*n/2+Math.sign(_)*Math.pow(Math.abs(_),8)*h*T[1]/v,R=T[1]+a*Math.pow(Math.abs(_),2.6);return m?[i+T[1],s+S,r+T[0]]:[i+S,s+R,r+T[0]]};p.forEach((_,T)=>{let S=p[(T+1)%p.length],R=[],C=[],Y=[],M=Math.hypot(S[0]-_[0],S[1]-_[1]);for(let A=0;A<=c;A++){let I=A/c*2-1;if(R.push(...g(I,_),...g(I,S)),C.push(I*n/2,y,o,l,I*n/2,y+M,o,l),A<c){let Z=A*2;m?Y.push(Z,Z+1,Z+2,Z+1,Z+3,Z+2):Y.push(Z,Z+2,Z+1,Z+1,Z+2,Z+3)}}y+=M,d.push(Wc(R,C,Y))});for(let _ of[-1,1]){let T=[],S=[],R=[];p.forEach(C=>{T.push(...g(_,C)),S.push(C[0],C[1],o,l===3?3:5)});for(let C=1;C<p.length-1;C++)_>0!==m?R.push(0,C+1,C):R.push(0,C,C+1);d.push(Wc(T,S,R))}return d}function Jf(){let n=[],e=[];for(let t=0;t<=22;t++){let i=t/22;e.push([.262-.05*i+.008*Math.sin(i*3.14),.2+i*5.2])}for(let t of[-1,1]){let i=t*2.15,s=t*.035;n.push(Qr(e,i,t*3.7+9,0,s),Qr([[.284,.24],[.29,.27],[.283,.98],[.274,1],[.256,1]],i,t+20,1,s),Qr([[.292,.86],[.3,.865],[.3,.905],[.29,.91]],i,t+30,1,s)),n.push(Qr([[.5,-.1],[.5,.06],[.47,.15],[.4,.22],[.31,.255],[.2,.26]],t*2.245,t+2,2),Qr([[.215,5.3],[.3,5.33],[.315,5.36],[.315,5.41],[.29,5.44],[.1,5.44]],i,t+5,0,s));for(let r of[-1,1])n.push(...bs({L:.2,h:.075,d:.25,x:t*2.09+r*.31,y:4.735,seed:t*2+r*.7+40,flare:-r*0}),...bs({L:.17,h:.05,d:.24,x:t*2.09+r*.3,y:4.375,seed:t*3+r+50}))}return n.push(...bs({L:5.95,h:.3,d:.2,y:4.55,seed:1.3,n:4}),...bs({L:.72,h:.34,d:.17,y:5.07,seed:4.1,stand:!0})),n.push(...bs({L:6.5,h:.3,d:.38,y:5.59,up:.3,seed:6.6,n:36,flare:.07,b:.022}),...bs({L:7,h:.17,d:.5,y:5.83,up:.345,seed:8.2,n:36,flare:.06}),...bs({L:7.22,h:.2,d:.68,y:6.01,up:.36,seed:11,n:36,flare:.05,kind:3,roof:1})),jr(n)}function jf(){let n=t=>new L(t*2.02,4.2-.42*(1-t*t),.2),e=[];for(let t=0;t<3;t++){let i=[];for(let s=0;s<=110;s++){let r=s/55-1,a=r*31+t*2.0944,o=.046*(1.12-.35*Math.abs(r)),l=n(r);i.push(l.add(new L(0,Math.sin(a)*o,Math.cos(a)*o)))}e.push(new li(new qn(i),220,.047,7))}return jr(e)}var Pa=(()=>{let n=new Image,e=new kt(n);return e.colorSpace=Ot,e.generateMipmaps=!0,n.onload=()=>{e.needsUpdate=!0},n.src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAADQCAAAAADdOTuRAAAOm0lEQVR4Xu1beXhURRKvOZKQSUgiSQiQcEREiAorK0YOAVkERAE/8AB1UURARAEVFPHCXeVSObxAREQQURAQZEVX5ZAgq4Qb5EgwQggRyEXIPZlJ+3VVv5n33rz35j0w/+w3vz8g87q7qqu7urq6uhoghBBCCOGvwg+M1a5u/VdR08BSxhgre7j+OIzlDBhbHlFfLFrWEYefEuuLw2ZiwLKvrCcOwwUDdrZz/XBwVUgc3A9a4mA3WbvyG6liWCOTTQhmGcAXPrInLDEwjahKaYysTYJpCSp+lPpy1nSnLA0RHBV0vXn1xMAt6B70WGLg1K4d2dt95vdKRVlz8WsV/z+8VevWqS1aJMTF1BZmbV9zRJ+nTbvIdrQtsNxjx3NycnKqeJWoLsuaUVVWVOSMaqycu41j8y2JBQBPSDrD6vJ3Z2SeErZID9mNrTKI/kOXmCZWWGUAQ60xqGtjmcNGSxzKRusw0JlkAIjJ6KDfqerymlp3rbu21n2xuLgo/7cTuqtPnwEkZ6QGcli/K/dUbmm51/SAGDCAxPVdoWTHzkPnClzxU29Hkuda1pgmbQIRT/VwUDXbKZqRF0y0uiR0J/qVyr3AFtXIaAQQOqZCjcfpwzfFAM6Epk2aNklOTm4aG2WDmrxjG74sNOi0bg/Cmsfba901FZWVTlfKjYuoXnUVczUIoOZd8Iz1mXm72soy2Bh0pALQ5pwVBuyf1mc27XcrHH7WZaA7yUfT191s3K3yQrfHW1vrri0/f2q/blWDwQtfohLcW1FaeL7g3MWyu7oBjPys2vqwqGD7gDF2fsU6Dw3W177iVmWMFVlzLrQRtnRhPwf8jTabcpll+jdfdMOlRi27xusQMIf1JMAkqm1r2KzVVd3c/MuyjvGRriY93yxjrHD79L7RmuSMFdjusDuGLaGG61ikKy4uLkbXk/L89NnKsgAmWgzim7dISUlulhDfKMqcjD4UvT5HbciVDJo/0jSlVUurZOX4ecgfRp1yFVlZXZo4nqBkoBzRyueN2JvC1Sr1Vc/BjOeMpt39695DeacLaqpsERGL+iLDrKmuhjExsbGxMTENGzZ0nR+zIUg/emdpSP7DQ71H5jDG3pY1Timhik/KCdpNHEOd4wqp5YU1T6Tj+ZgV8XFN5QZ8vmxIB9ACdHcxNXRypB5kdQdn93ACtKtFGqOwdAH/c02Yv+Zr1JGCtpY52FqJVfkqUviKCDyAPzaE+8g5thKHUymWORBs927n7fOF4nUkcrLdq0kBfcpqdWkc7l6EzfuL1i2JGhvqp/ag+HTmukvisA+bvy+1jRHUuCrFio9SAKC43yVw6IQES3yukE2cEb6I7rqZZS0dwBWqvdgrmHearhHUBbnXLwJAZJteD06d97lXiCBwaqIDgEaR4ztxAjKNx0XDqpIqJWE/tsZBolhufLXIJscEnqX+HtIjjvjeBhNkFVZeYYIwwf4xtXvX6R8DDXh7geOA7HteH7McnqRWPzgBhvymI0TVj1O4/t8iL677QNIvCdq203Y6mVc4kV7C/eN+fa5NiY+010aRE5V5sqqy4MyZnCxxIl87RN7t/HHBzCnHPdirC+2UAu+mvt6gGobUGqWIq5OCjtNQtHGe21QVDxKhhur26mkqCrbqRpICPaUmtIcYiEOPHy3RiZEhK6CKAhNoxX4YICiaPsZwJvw2FQDeV6uBYhNS43mqvUVm+AU2UEkSQPzDJccXjewgdTSpTMWhKk1fi2ZNwbKszlyBwBabEB8fGxsbGxfXICxdBCRKWSwpX8WujC/Rr54yS9XNAzfpnHlsuG0xdv4quOdo9uliyZbp4xhXUvsmdYXZ2prkXEEVizoAhB01ICvHGgdAnLqy+2otDmFrqWFxR17aU2U9dfE6ACTsUhW/p8EgbB1VKrmRCmfq05ShdCFuqdHLlbWlM4/MVIStGox0c/uLCJnjI1mQ92IeS47jxdULfy2qDI+MjE6MdtSU52f/Uiv6etsCeWzjcHuVCI1ezKcubG7iV7HxtKufWPEo1zuyzPpRTeeIY34p5ivpO14rp7Kq5xRbX4Nbxo/rL51fxpECaOsHwtZjMbnP5S+pXLy2u2nb2mR0jTIaqwSJatpvmLxy7xEtP+aKjpPXdjfoHcAIEtKwTgD85+SSkn1BmloPSFiJvnP9sdZ3ghVvBiO0YD6aZpkBhZoDD5KGsCJBeX0zuIgM6F/TsCJBKVKV7hFMwgqDkjpOVD9yc/k4zdfZ3y+fji6+YowFW41qWBki2AwAr9ajAJDsYTPqkz7AKwPrl34IIYQQQgghhBDC/zE0g4Ip0Vn9usQf+eJ8fQk+y4N+dPkYXQbW8rwCQGFxxthUHQ4JF/ZMjLkc8UTwjDEKfwUg+gJjF+ddRtYgv88lBIQeCXN5WekU4+iiEUTyJGPvatdKpWDVd+aj4Wr8V0igdy39CZUfCojSmsUzRGCXXn0pnrzSLEEVXGeJAcXAtPC2EPHeS+Mgrj8O6F9sJonMwfxLGiSbuNCknB9I8kfZ/HhPiDDuUkToSo2l7MN9LP/pgEhzZ8EA8+6sgrTUK24KXPzHty4VEdsF4rDFmLjmOfl6uv78eA+1reRhln6LVYQkDaMYjDXQDVGpb+Qz8fcDKiILSYK3rEsQfie2edkXIaUIzjyVCT1NlI8ZM9DCAOzZfp+hGSOmU3VlMZ4+/8O6BHijV/eYFJxLly7aC5SkKIQHxy1LkIK3Sj4rF5crBFinWnWj8Lv5AFj/9uKODSfvtG+BiisFtketpxQI1rVWaqRzvcmcMzCuN94RDZLKB4v+n8GrOzkolL3O7AiFdaMbei/amPVSs8Yi16tK3CnIQMF4C+Y0UXate5MgZPtaCHBfYEcfxaK1QSSQ5XgVbPJfSr7T9wI2nCjM3YzPAulQFi4m27s6tUttFOUuz8vek2vA0D76vOgvY9mYBtBJZNt9p2VRKEuhelLXiTso/QKR85YkvRZi5/mqlt8HkCbSGk6rMm7AeWXv0bN0M153DzXIj0mTNmPGnmqVR51y+zbmsNa9R/5r2baTwa7XdqUbDNSgE5K00oChc9Tn2SXbcs1efDHPCwbhzAbTlberO3jdG4PkRTNvsTK3YLXiOlWF6/7nnzRWxvUkMlv2RYGaXYunDLu5bSM7LFEWLDPSX/vL/g7jPWgLZeO6nc8P6rcDvy300ZmirCOS2/QwWHIe93tmcmG7jvUnNu15GnM0KO3En7R1l5JBsOS+9iex/icwne3HHbShlMfChBLSDbw/C7iDjEHejOHB/NYk1NEt4eA8yYrw+iucx8Y5hINBSub38CMlHatc9VDgbbcajm24LPkuOZex6mG8PEI4pJFYOZa4yTI6pQxVU/Hz6bxxBeaOD2KM1d2NRFcjTUqf4vadMbbAP9bfCAnNvAXqg+JS75BSFfLi+aGM4aUsPCzIlU6WDOZ8+kI3McZIxvH9hCrdgM128Kl9B/8k72Kxb073igQP4dCaeCMShiqeI05hw4jSrQDwBv5FW+sRHwNWdg9+6UtfsoJ1X3SuTkr5/Zbafc6vP/AvTLZMoaVIy6Xuaf4plSoeCMrgOayHS7T1hE+Pi57y9PCX8G9M7RZeUQ+RFM/Xm5OM7KFgDGivPRNr7zbzsH8YGGsD8Ar+xklFNWZboZ+oMgIAiJm2o5Q4bjS5okmUfchO7L0op84Y6y0NEa/WjkZoGAhHllVfAyI35aSmBJmMeTb2AhilToTxYwjADPzFCbyLfxVHAFwhclQz7bASP2qn2sf8yMtytqh6LccQgNkSgyaUAoBOpTgvsmHi3ObR3jCj9urSPkNJWN0B5kgMRD4OegaRYmc9DNOIBC3EALQs1uBQumXW4GZoLBhrBvChYNCRfINtRETyvm8Sr4P0TMUdyl3Ru2/hiGvEzspzoHg2B6WOQIRIjhOeu1NsFXMFp056ekpKyOHJfHOgXFD7M1vquI0k71JYDPa9ROh+anXwEfqfcnU1YEPVcP808zaNs28S39cop468Xna2qUTDRntPLfnbXHd1ZfAyZvQ+lY4KtGDPdvVTuZMoi6Oz0cm50xuzr1JyF84pwilzEXf7s6wA4GdkQPmjmH9pHmd3+L20NkQAcVDxkOlWmWhsrnnqAHCS1a2QHpvd7iPv2ap6eiFfoUEcFo5x1/o6wYXP70k/JyKD6lWL+zjUTkkXPskYSmTs0+ASbGLbpIRDtC9u0jwyQNq5jOP3LU/7nBis0WSQLH+fMJExr4gHTsY2F9EooL1iei/PQAqTiTRqFR7yZPgOftCOE5qDNa6nXm0HAAdZuOt1R4D2CJ1zYfhZxpb7FhhuHROQknB703y89NPbKaahDPD43Hj3UoDh+weI3qEVeAPzwMQ5vzsA3/YBivXTjMTMS1llKnA9YCyTTBA9OcRQUASJMFsa4mx9HSklCT7QrmGnEzFFPBLIsmJifg80DQshjhJX9aMrTqKvXGj+k04dGcfheOAr/AV/oMJsn4wjA4ONziwcUnypQi6B7CiVgd/DyQulCMFA3P3mTzpc8ttyEG6uIms4omkzvyMt7QN6KU7XkID0IqkxnZBl6WxtxQBIr3wRiZXM8/uXU3qiLyYyPdlYvVkih7+Koiq06/by16XojTrndxZ98+x95/7O0ilQI+xAELmUVJ6EKiE9DeDve6UncIokPZdGVrYiBiY/zoow6SQ8/JzDqZW54hU86xNHTz4ClfcGLgvMtdVCmhiDx6jwI/IkfIgUJ5j7lW3vCzhBq9K1ZeAvYRhjFHQE6PGp73ED4g4qnqbq3Bh1YEH/ZkRE1MXDsECsQQYB5n6AMmnZq//WUzwj2ao3hjHoDwVG6ToK346Qo9ccAH4hndNNXm/Ok141Qk7xwiVH/MeAgXA/9O/PWuyQvw2UoZd0TmEGrQHE8zzaajThmLZT+7F2+CiRGb1TfwoAIBkDCFopzSaQPjOjlK1Xv3BQoXkWY9XdTFDTQcBrvIDDgqt5eK6Zo3QIIYQQQggy/AkcmS4nhP2kYwAAAABJRU5ErkJggg==",e})(),La=`uniform sampler2D uHono;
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
  vec3 bump(vec3 n,vec3 p,float h,float k){ vec3 a=dFdx(p),b=dFdy(p),r1=cross(b,n),r2=cross(n,a); float d=dot(a,r1); vec3 s=sign(d)*(dFdx(h)*r1+dFdy(h)*r2); return normalize(abs(d)*n-k*s); }`;var qc=(n,e={},t={})=>ht({uniforms:e,...t,vertexShader:"varying vec3 vN,vW,vP; varying vec2 vUv; void main(){ vP=position; vUv=uv; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vN,vW,vP; varying vec2 vUv;
  vec3 env(vec3 d,float rough){ float m=max(dot(d,uMoon),0.); vec3 c=mix(cMist*.75,cZen*1.6,smoothstep(-.05,.6,d.y)); c=mix(c,cInk*.35,smoothstep(.03,-.25,d.y));
    c+=cGlow*.9*exp(-d.y*d.y*38.)*(.5+.5*m); c+=cMoon*(2.6*pow(m,mix(140.,14.,rough))*(1.-rough*.6)+.4*pow(m,6.)); return c; }
  ${n}`});function Da(n,e,t,i=1,s=0){let r=new Bt(1,1,40,3);r.translate(.5,0,0);let a=new He(r,ht({side:it,uniforms:{uL:{value:n},uH:{value:e},uA:{value:i},uS:{value:s},uC:{value:new Oe(t)}},vertexShader:`uniform float uL,uH,uA,uS; varying vec3 vW; varying float vB,vT; void main(){ float t=position.x; float g=.55+.6*gust((modelMatrix*vec4(0.,0.,0.,1.)).xz); float ph=t*7.-uTime*4.2+uS;
   float a=uA*t*uL; vec3 p=vec3(t*uL*(.72+.22*g), position.y*uH*(1.-.35*t)-t*t*uL*(.75-.6*g)+a*.16*sin(ph), a*.16*cos(ph*.8+position.y*2.)); vB=cos(ph)*.5+.5; vT=t;
   vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:"uniform vec3 uC; varying vec3 vW; varying float vB,vT; void main(){ vec3 c=uC*(.3+.95*vB)+cMoon*.05*vB; gl_FragColor=vec4(applyMist(c,vW),1.); }"}));return a.frustumCulled=!1,a}var wy=`
  // What polished steel would see: sky ahead, hazy moonlit air behind the viewer, dark field below.
  vec3 world(vec3 d,float r){ vec3 c=mix(cMist*.95,cZen*1.5,smoothstep(0.,.75,d.y));
    float cl=fbm(vec2(atan(d.x,d.z)*2.2,d.y*5.)+3.); c*=mix(1.,.55+.95*cl,1.-r*.7);
    c+=cGlow*(.75-.3*r)*exp(-pow((d.y-.06)*mix(7.,3.,r),2.)); c=mix(c,cInk*.7+cMist*.07,smoothstep(.02+.12*r,-.22-.2*r,d.y));
    float m=max(dot(d,uMoon),0.); return c+cMoon*(3.2*pow(m,mix(220.,10.,r))*(1.-.75*r)+.5*pow(m,5.)); }`,Ia=(n,e={})=>{let t=qc(n,e,{side:it});return t.fragmentShader=t.fragmentShader.replace("vec3 env(",wy+`
  vec3 env(`),t};function Qf(){let n=new pt,e=.72,t=(B,H)=>{B.computeVertexNormals?.();let K=new He(B,H);return n.add(K),K},i=B=>{let H=-B/e;return-.034*H*H},s=150,r=15,a=[],o=[],l=[],c=[];for(let B of[1,-1]){let H=a.length/3;for(let K=0;K<=s;K++){let $=K/s,de=-$*e,ce=.0158*(1-.2*$),w=$>.945?($-.945)/.055:0,W=1-Math.pow(w,1.7);for(let F=0;F<=r;F++){let N=F/r,P=N*2-1,q=-.3,j=P,b,E,V,ne=.0037*(1-.28*$)*(w?Math.max(.1,W):1);if(P<q){let re=(P+1)/(q+1);b=ne*(.74+.26*re),E=-.17,V=1}else{let re=(P-q)/(1-q);b=ne*Math.max(0,1-re)*(1+.28*re),E=.28+.16*re,V=1}j=-1+(P+1)*W;let ie=Math.hypot(E,V);if(a.push(i(de)+j*ce,de,B*b),l.push(E/ie,0,B*V/ie),o.push(P,$),K<s&&F<r){let re=H+K*(r+1)+F,be=re+r+1;B>0?c.push(re,be,re+1,re+1,be,be+1):c.push(re,re+1,be,re+1,be+1,be)}}}}let u=new je;u.setAttribute("position",new Se(a,3)),u.setAttribute("uv",new Se(o,2)),u.setAttribute("normal",new Se(l,3)),u.setIndex(c),n.add(new He(u,Ia(`void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); float u=vUv.x,t=vUv.y,L=t*.72,X=u*.0158;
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
    c*=mix(.45,1.,smoothstep(.0,.035,t)); gl_FragColor=vec4(applyMist(c,vW),1.); }`)));let h=(B,H,K=0,$=1)=>Ia(`uniform vec3 uC; void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); if(dot(n,v)<0.)n=-n; vec3 q=vP*vec3(${$}.); float a=n2(q.xy*900.+q.z*700.),b=n2(q.zx*900.+q.y*500.); n=normalize(n+vec3(a-.5,b-.5,a-b)*${K.toFixed(2)});
    vec3 r=reflect(-v,n); float f=pow(max(1.-max(dot(n,v),0.),0.),4.); vec3 c=(world(r,${H.toFixed(2)})*1.15+cMoon*.5*pow(max(dot(n,normalize(v+uMoon+vec3(-.5,.6,1.2))),0.),${(60-50*H).toFixed(1)})*(1.-${(H*.6).toFixed(2)}))*mix(uC,vec3(1.),f*.5); c+=uC*vec3(1.25,.95,.7)*(.03+.20*pow(max(dot(n,normalize(vec3(-.5,.5,.8))),0.),2.5))*step(.1,uC.r-uC.b); c*=.82+.3*a; gl_FragColor=vec4(applyMist(c,vW),1.); }`,{uC:{value:new Oe(B)}}),f=h(14199118,.38,.1),m=h(12159548,.5,.22),v=h(5986904,.62,.38),x=h(3421244,.42,.08),p=(B,H,K,$,de,ce=1,w=8e-4)=>{let W=new Pi;W.absellipse(0,0,B-w,H-w,0,Math.PI*2);let F=new mr(W,{depth:K-w*2,bevelEnabled:!0,bevelSize:w,bevelThickness:w,bevelSegments:3,curveSegments:40});F.rotateX(-Math.PI/2);let N=F.attributes.position;if(ce!==1)for(let P=0;P<N.count;P++){let q=1+(ce-1)*(N.getY(P)/K);N.setX(P,N.getX(P)*q),N.setZ(P,N.getZ(P)*q)}return F.translate(0,$+w,0),t(F,de)},d=new Pi;[[-.0172,-.003],[-.0172,.003],[-.005,.0052],[.0172,.0012],[.0172,-.0012],[-.005,-.0052]].forEach((B,H)=>H?d.lineTo(...B):d.moveTo(...B));let y=new mr(d,{depth:.027,bevelEnabled:!0,bevelSize:6e-4,bevelThickness:6e-4,bevelSegments:2});y.rotateX(-Math.PI/2),y.translate(0,-.0275,0);let g=h(14199118,.36,.04);g.fragmentShader=g.fragmentShader.replace("vec3 r=reflect(-v,n);","float ln=sin((vP.x+vP.y*.7)*2300.); n=normalize(n+vec3(ln,ln*.7,0.)*.16*step(-.0165,vP.y)); vec3 r=reflect(-v,n);"),t(y,g);let _=(B,H=144)=>{let K=[];for(let $=0;$<H;$++){let de=$/H*Math.PI*2,ce=B*(1+.05*Math.cos(4*de)-.012*Math.cos(8*de));K.push(new Me(Math.cos(de)*ce,Math.sin(de)*ce*.95))}return K},T=new Pi(_(.0392));for(let B of[0,1,2,3]){let H=B*Math.PI/2+Math.PI/4,K=new ji;K.absellipse(Math.cos(H)*.0272,Math.sin(H)*.0258,.0074,.0031,0,Math.PI*2,!0,H+Math.PI/2),T.holes.push(K)}for(let B of[-1,1]){let H=new ji;H.absellipse(B*.0275,0,.0026,.0045,0,Math.PI*2,!0,0),T.holes.push(H)}let S=new mr(T,{depth:.003,bevelEnabled:!0,bevelSize:6e-4,bevelThickness:6e-4,bevelSegments:2,curveSegments:20});S.rotateX(-Math.PI/2),S.translate(0,.003,0),t(S,v);let R=new li(new qn(_(.0396,72).map(B=>new L(B.x,.0046,B.y)),!0),220,.0027,12,!0);t(R,v);let C=new li(new qn(_(.0362,72).map(B=>new L(B.x,.007,B.y)),!0),180,45e-5,8,!0);t(C,m);let Y=C.clone();Y.translate(0,-.0049,0),t(Y,m),p(.0212,.0122,.0017,7e-4,f),p(.0212,.0122,.0017,.0074,f);let M=.009,A=.252,I=.0168,Z=.0112,D=B=>1-.085*Math.sin(Math.PI*Math.min(1,B*1.05));p(.0186,.0124,.0125,M,x),p(.019,.0128,.0016,M+.0112,m);let k=new Xn(1,1,A,72,60,!0),X=k.attributes.position;for(let B=0;B<X.count;B++){let H=X.getY(B)/A+.5,K=D(H);X.setXYZ(B,X.getX(B)*I*K,M+.012+H*A,X.getZ(B)*Z*K)}t(k,Ia(`void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); vec2 q=vec2(atan(vP.x/.0168,vP.z/.0112)*.0142,vP.y)*720.; q.x+=.5*mod(floor(q.y),2.); vec2 id=floor(q),f=fract(q)-.5; float h=texture2D(uNoise,(id+.5)/256.).r; float R=.30+.2*h; float d=length(f); float dome=sqrt(max(0.,1.-d*d/(R*R)));
    n=normalize(n+vec3(f.x,f.y,0.)*1.5*step(d,R)); vec3 c=mix(vec3(.10,.09,.075),vec3(.60,.57,.49)*(.8+.3*h),smoothstep(0.,.5,dome)); float dif=.30+.8*max(dot(n,normalize(vec3(-.45,.55,.8))),0.);
    c=c*dif*(cGlow*1.35+.06)+world(reflect(-v,n),.6)*.16*dome; gl_FragColor=vec4(applyMist(c,vW),1.); }`));let ee=10,Q=A/(2*ee),te=2*Q,ae=Ia(`void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); if(dot(n,v)<0.)n=-n; float e=abs(vUv.y*2.-1.);
    vec2 w=vec2(vUv.x*620.,vUv.y*9.); float rib=sin((w.y+abs(fract(w.x*.5)-.5)*2.)*6.2832)*.5+.5, th=sin(w.x*6.2832+w.y*3.)*.5+.5; n=normalize(n+vec3(th-.5,rib-.5,0.)*.28);
    vec3 base=mix(vec3(.006,.007,.009),vec3(.026,.028,.033),rib*.65+th*.35); float dif=.22+.95*max(dot(n,normalize(vec3(-.45,.55,.8))),0.); float sh=pow(max(dot(n,normalize(v+normalize(vec3(-.6,.7,.5)))),0.),18.);
    vec3 c=base*dif*(cGlow*3.2+.15)+cGlow*sh*.10*(.5+.5*th)+world(reflect(-v,n),.9)*.022; c*=1.-.6*smoothstep(.78,1.,e); gl_FragColor=vec4(applyMist(c,vW),1.); }`);for(let B of[1,-1]){let H=ee*64,K=8,$=[],de=[],ce=[];for(let W=0;W<=H;W++){let F=W/H,N=F*ee*Math.PI*2,P=F*A,q=Re=>B*(Re-.4*Math.sin(2*Re)),j=Math.cos(N)**2,b=Math.pow(j,5),V=(Math.round(N/Math.PI)%2===0?1:-1)*B,ne=Q*(.97-.56*Math.pow(j,1.2)*1.14),ie=.0011+b*(V>0?.0023:6e-4),re=q(N),be=.002,ye=(q(N+be)-q(N-be))/(2*be),Ce=A/(ee*Math.PI*2),De=Math.hypot(I*Math.cos(re),Z*Math.sin(re)),Pe=Math.hypot(ye*De,Ce),J=ye*De/Pe,me=Ce/Pe;for(let Re=0;Re<=K;Re++){let oe=Re/K*2-1,ve=oe*ne,xe=re-me*ve/De*b,Fe=P+ve*(J*Math.sign(ye||1)*b+(1-b)),Le=ie+.001*(1-oe*oe)*(1+.8*b)-(Math.abs(oe)>.99?.0011+ie*.6:0),Ue=D(Math.min(1,Math.max(0,Fe/A)));if($.push(Math.sin(xe)*(I*Ue+Le),M+.012+Math.min(A,Math.max(0,Fe)),Math.cos(xe)*(Z*Ue+Le)),de.push(F*ee/12,Re/K),W<H&&Re<K){let ke=W*(K+1)+Re;ce.push(ke,ke+1,ke+K+1,ke+1,ke+K+2,ke+K+1)}}}let w=new je;w.setAttribute("position",new Se($,3)),w.setAttribute("uv",new Se(de,2)),w.setIndex(ce),t(w,ae)}for(let B of[1,-1]){let H=new ai(1,40,24),K=H.attributes.position;for(let $=0;$<K.count;$++){let de=K.getX($),ce=K.getY($),w=K.getZ($),W=1+.16*Math.sin(ce*11+de*4)+.1*Math.sin(de*13-ce*6);K.setXYZ($,(de*W+.5*Math.sin(ce*2.6))*.003,ce*.0165,w*W*.0021)}H.translate(0,M+.012+A*(B>0?.4:.62),B*(Z*.93+.0011)),t(H,f)}let le=M+.012+A;p(.0182,.0124,.0016,le-.0012,m);let fe=new ai(1,56,28,0,Math.PI*2,0,Math.PI/2),_e=fe.attributes.position;for(let B=0;B<_e.count;B++){let H=_e.getY(B),K=Math.hypot(_e.getX(B),_e.getZ(B))||1,$=Math.pow(Math.max(0,1-H**3.4),.5)/K;_e.setXYZ(B,_e.getX(B)*$*.018,le+H*.0118,_e.getZ(B)*$*.0122)}t(fe,x);for(let B of[1,-1]){let H=new vr(.0026,8e-4,10,24);H.translate(0,le+.0052,B*.0119),t(H,m)}let G=Da(.34,.013,10688026,.8,1.3);G.position.set(.004,le+.004,.0128);let z=Da(.26,.011,9048084,1,4.1);return z.position.set(.004,le+.002,.0118),n.add(G,z),n.scale.setScalar(1.72),n}function Ua(){let n=new pt;n.add(new He(Jf(),ht({uniforms:{uHono:{value:Pa}},vertexShader:"attribute vec4 g; varying vec4 vG; varying vec3 vN,vW,vP; void main(){ vP=position; vG=g; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec4 vG; varying vec3 vN,vW,vP; ${La} void main(){ float h,gl; vec3 a=timber(vG,vP,h,gl),n=normalize(vN),v=normalize(uCam-vW); if(dot(n,v)<0.)n=-n; n=bump(n,vW,h,.012); float rim=pow(max(1.-max(dot(n,v),0.),0.),2.5),sky=.62+.38*n.y;
    vec3 c=a*(.20+.24*sky)+a*cMoon*.10*max(dot(n,uMoon),0.); c=mix(c,vec3(.6,.64,.67)*.55,uSnow*smoothstep(.55,.9,n.y)); c+=cMoon*(.10+.10*gl)*rim; vec3 m=applyMist(c,vW); gl_FragColor=vec4(mix(c,m,.5),1.); }`})));let e=qc("void main(){ vec3 n=normalize(vN); vec3 c=vec3(.5,.45,.33)*(.34+.3*n.y+.18*n2(vP.xy*vec2(40.,14.)))+cMoon*.05; gl_FragColor=vec4(mix(c,applyMist(c,vW),.55),1.); }"),t=qc("void main(){ vec3 c=vec3(.5,.47,.4)*.6+cMoon*.06; gl_FragColor=vec4(mix(c,applyMist(c,vW),.55),1.); }",{},{side:it});n.add(new He(jf(),e));for(let i of[-.6,-.2,.2,.6]){let s=new Pi;[[0,0],[.2,0],[.2,-.28],[.32,-.28],[.32,-.56],[.44,-.56],[.44,-.86],[.2,-.86],[.2,-.6],[.1,-.6],[.1,-.32],[0,-.32]].forEach((a,o)=>o?s.lineTo(...a):s.moveTo(...a));let r=new He(new Ea(s),t);r.position.set(i*2.02-.1,4.16-.42*(1-i*i),.24),n.add(r)}return n}var eo={uLeaf:{value:0},cL1:{value:new Oe},cL2:{value:new Oe}};function ed(){let n=4242,e=()=>(n=n*16807%2147483647)/2147483647,t=new pt,i=[],s=[],r=[],a=[],o=(..._)=>new L(..._),l=(_,T,S,R,C)=>{let Y=C<2?9:C<4?6:4,M=C<2?9:C<4?6:4,A=_.clone(),I=T.clone().normalize(),Z=S/Y,D=R,k=i.length/3,X=[];for(let Q=0;Q<=Y;Q++){let te=Q/Y,ae=R*(1-te*(C?.62:.5))*(C===0&&Q===0?1.65:C===0&&Q===1?1.15:1),le=o(0,1,0).cross(I).lengthSq()<.01?o(1,0,0):o(0,1,0).cross(I).normalize(),fe=I.clone().cross(le).normalize();for(let _e=0;_e<M;_e++){let G=_e/M*6.2832,z=le.clone().multiplyScalar(Math.cos(G)).add(fe.clone().multiplyScalar(Math.sin(G))),B=1+(C<2?.16*Math.sin(G*3+Q*1.3):0);if(i.push(...A.clone().addScaledVector(z,ae*B).toArray()),s.push(...z.toArray()),Q<Y){let H=k+Q*M+_e,K=k+Q*M+(_e+1)%M;r.push(H,H+M,K,K,H+M,K+M)}}(C>=3||C===2&&te>.5)&&a.push([A.clone(),C]),Q&&Q<=Y&&C<5&&(C?te>.22:te>.48)&&X.push([A.clone(),I.clone(),ae,te]),I.add(o((e()-.5)*.42+(C?.02:.05),(e()-.5)*.28+(C>1?-.035:.05),(e()-.5)*.42)).normalize(),A.addScaledVector(I,Z)}if(C>=5)return;let ee=[0,0,0,0,0,0][C]||(C===0||C===1?5:C===2?4:3);for(let Q=0;Q<ee;Q++){let te=X[Math.min(X.length-1,Math.floor((Q+.35+e()*.5)/ee*X.length))];if(!te)continue;let ae=(Q/ee+e()*.25)*6.2832+C,le=o(Math.cos(ae),C<2?.42+.25*e():.12+.3*e(),Math.sin(ae)*.8),fe=te[1].clone().multiplyScalar(.5).add(le.multiplyScalar(C?.85:1.05)).normalize();l(te[0],fe,S*(.56+.22*e())*(C?1:.92),te[2]*(.58+.16*e()),C+1)}};l(o(0,-.5,0),o(.16,1,0),3.5,.34,0);let c=new je;c.setAttribute("position",new Se(i,3)),c.setAttribute("normal",new Se(s,3)),c.setIndex(r);let u="float w=gust(vec2(uHillX,-41.)); float hh=max(p.y-1.,0.)/5.; p.x+=hh*hh*(.10+.22*w)+hh*.05*sin(uTime*1.7+p.y*1.8+p.z)*(.3+w); p.y+=hh*.03*sin(uTime*2.1+p.x*2.);",h=ht({vertexShader:`varying vec3 vN,vW,vP; void main(){ vec3 p=position; vP=p; ${u} vN=normalize(mat3(modelMatrix)*normal); vec4 w2=modelMatrix*vec4(p,1.); vW=w2.xyz; gl_Position=projectionMatrix*viewMatrix*w2; }`,fragmentShader:`varying vec3 vN,vW,vP; void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); float b=n2(vec2(atan(n.x,n.z)*5.,vP.y*13.)); vec3 alb=mix(vec3(.045,.034,.030),vec3(.13,.105,.09),b); alb=mix(alb,vec3(.62,.66,.69),max(uFrost*.7,uSnow)*smoothstep(.15,.6,n.y+.35*b)); float rim=min(pow(1.-max(dot(n,v),0.),2.4),.4);
    vec3 c=alb*(cGlow*(.35+.45*max(n.y,0.)+.25*max(-n.x,0.))+cMist*.35)+cMoon*rim*.16; gl_FragColor=vec4(mix(c*uAmb,applyMist(c,vW),.20),1.); }`}),f=new He(c,h);f.frustumCulled=!1,t.add(f);let m=document.createElement("canvas");m.width=m.height=256;let v=m.getContext("2d");for(let _=0;_<46;_++){let T=e()*6.28,S=Math.sqrt(e())*96,R=128+Math.cos(T)*S,C=128+Math.sin(T)*S,Y=13+e()*9,M=e()*6,A=150+e()*105|0;for(let I=0;I<5;I++)v.fillStyle=`rgba(${A},${A},${A},.97)`,v.beginPath(),v.ellipse(R+Math.cos(M+I*1.257)*Y*.55,C+Math.sin(M+I*1.257)*Y*.55,Y*.52,Y*.38,M+I*1.257,0,7),v.fill();v.fillStyle="rgba(120,120,120,.9)",v.beginPath(),v.arc(R,C,Y*.16,0,7),v.fill()}let x=new hn(m);x.anisotropy=4;let p=3400,d=new Gt;d.setAttribute("position",new Se([-.5,-.5,0,.5,-.5,0,-.5,.5,0,.5,.5,0],3)),d.setIndex([0,1,2,1,3,2]);let y=[];for(let _=0;_<p;_++){let T=a[Math.floor(e()*a.length)],S=.26;y.push([T[0].x+(e()-.5)*S*2,T[0].y+(e()-.42)*S*1.6,T[0].z+(e()-.5)*S*2,e()])}y.sort((_,T)=>_[2]-T[2]),d.setAttribute("aO",new gt(new Float32Array(y.flat()),4)),d.instanceCount=p;let g=new He(d,ht({side:it,uniforms:{uT:{value:x},...eo},vertexShader:`attribute vec4 aO; uniform float uLeaf; varying vec2 vUv; varying vec3 vW,vO; varying float vR; void main(){ vec3 p=aO.xyz; vO=p; vR=aO.w; ${u} float a=aO.w*6.28+.25*sin(uTime*2.+aO.w*30.); float on=smoothstep(aO.w*.8,aO.w*.8+.2,uLeaf); vec2 q=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy*(.30+.24*fract(aO.w*9.))*on; vUv=position.xy+.5; vec4 w2=modelMatrix*vec4(p,1.); vW=w2.xyz; vec4 vv=viewMatrix*w2; vv.xy+=q*1.0*length(modelMatrix[0].xyz); gl_Position=projectionMatrix*vv; }`,fragmentShader:`uniform sampler2D uT; uniform vec3 cL1,cL2; varying vec2 vUv; varying vec3 vW,vO; varying float vR; void main(){ vec4 t=texture2D(uT,vUv); if(t.a<.42) discard; float up=smoothstep(2.0,6.2,vO.y); float core=clamp(length(vO.xz-vec2(.7,0.))/2.4,0.,1.); vec3 alb=mix(cL1,cL2,vR)*(t.r*t.r*.75+.42);
    float sh=(.30+.70*up)*(.50+.50*core)*(.80+.35*vR); vec3 rd=normalize(vW-uCam); float bk=pow(max(dot(rd,uMoon),0.),6.); vec3 c=alb*(cGlow*.95+cMist*.35)*sh+alb*cMoon*(.22+.9*bk)*(.35+.65*core); c=mix(c,vec3(.6,.64,.67),uSnow*.5*up); gl_FragColor=vec4(mix(c*uAmb,applyMist(c,vW),.34),1.); }`}));return g.frustumCulled=!1,t.add(g),t}function td(){let n=new pt,e=new pt;n.add(e);let t=.6,i={uSit:{value:0},uBow:{value:0},uLook:{value:new Me},uBr:{value:0},uUmb:{value:0},uLamp:{value:0},uLampP:{value:new L(.95,.28,.3)}},s=`attribute vec3 aP2,aN2; uniform float uSit,uBow,uBr,uUmb; uniform vec2 uLook; varying vec3 vW,vP,vN; varying vec2 vUv;
   void body(inout vec3 p,inout vec3 n){ float hip=.92-.60*uSit; p.y+=uBr*.010*smoothstep(hip,hip+.5,p.y); float a=uBow*smoothstep(hip-.05,hip+.42,p.y); float q=p.y-hip,c=cos(a),s=sin(a); if(p.y>hip-.05){ p=vec3(p.x,hip+q*c+p.z*s*.9,p.z*c-q*s); n=vec3(n.x,n.y*c+n.z*s,n.z*c-n.y*s); } }
   void turn(inout vec3 p,inout vec3 n){ vec3 o=vec3(0.,1.50-.60*uSit,0.); p-=o; float a=uLook.x,c=cos(a),s=sin(a); p.xz=mat2(c,-s,s,c)*p.xz; n.xz=mat2(c,-s,s,c)*n.xz; a=uLook.y; c=cos(a); s=sin(a); p.yz=mat2(c,-s,s,c)*p.yz; n.yz=mat2(c,-s,s,c)*n.yz; p+=o; }`,r=(G,z={})=>ht({side:it,uniforms:i,vertexShader:s+`void main(){ vec3 p=mix(position,aP2,uSit),n=normalize(mix(normal,aN2,uSit)); vP=position; vUv=uv; ${z.hat?"turn(p,n);":""} ${z.wind||""} ${z.still?"":"body(p,n);"} vN=normalize(mat3(modelMatrix)*n); vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform float uLamp; uniform vec3 uLampP; varying vec3 vW,vP,vN; varying vec2 vUv; void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); if(dot(n,v)<0.)n=-n; vec3 alb=vec3(.1); float k=1.,glow=0.; ${G}
    float amb=.42+.40*n.y+.22*max(-n.x*.6+n.z*.5,0.); float rim=pow(max(1.-max(dot(n,v),0.),0.),2.6)*max(0.,.35+.65*dot(n,normalize(uMoon+vec3(.5,.5,0.)))); rim=min(rim,.42);
    vec3 tl=uLampP-vW; float ld=length(tl); float lamp=uLamp*max(dot(n,tl/ld)*.75+.25,0.)/(1.+ld*ld*.55);
    vec3 c=alb*k*(cGlow*.95*max(amb,.12)+cMist*.35)+cMoon*(.55*rim)*(.35+alb*2.2)+alb*k*cMoon*glow; vec3 l=alb*k*vec3(1.,.46,.14)*lamp*5.; gl_FragColor=vec4(mix(c*uAmb,applyMist(c,vW),.20)+l,1.); }`}),a=(G,z)=>{let B=new He(G,z);return B.frustumCulled=!1,e.add(B),B},o=(G,z)=>(G.setAttribute("aP2",z.attributes.position),G.setAttribute("aN2",z.attributes.normal),G),l=(G,z)=>{let B=G.clone();return z?z(B):B.translate(0,-t,0),o(G,B)},c=(G,z,B)=>{let H=[],K=[],$=[];for(let ce=0;ce<=z;ce++)for(let w=0;w<=G;w++)if(H.push(...B(w/G,ce/z)),K.push(w/G,ce/z),w<G&&ce<z){let W=ce*(G+1)+w;$.push(W,W+G+1,W+1,W+1,W+G+1,W+G+2)}let de=new je;return de.setAttribute("position",new Se(H,3)),de.setAttribute("uv",new Se(K,2)),de.setIndex($),de.computeVertexNormals(),de},u=Math.PI*2,h=c(72,16,(G,z)=>{let B=G*u,H=.6*z,K=1+.018*Math.sin(B*3+1)+.012*Math.sin(B*7);return[Math.cos(B)*H*K,.3*(1-Math.pow(z,1.18))-.028*z*z*(1+.6*Math.sin(B*2+.6)),Math.sin(B)*H*K]});h.rotateZ(.05),h.rotateX(-.1),h.translate(0,1.6,-.02),a(l(h),r("float a=vUv.x*64.,q=vUv.y*15.; float wv=sin(a*3.1416)*.5+.5, rg=smoothstep(.0,.25,fract(q))*smoothstep(1.,.75,fract(q)); float over=step(.5,fract(floor(a)*.5+floor(q)*.5)); alb=mix(vec3(.23,.17,.095),vec3(.60,.47,.28),wv*.55+rg*.45)*(.72+.35*over)*(.8+.4*n2(vec2(a*2.,q*2.))); alb*=mix(1.,.55,smoothstep(.93,1.,vUv.y)); alb=mix(alb,vec3(.62,.66,.69),uSnow*.7*smoothstep(.2,.6,n.y)); k=gl_FrontFacing?1.:.28;",{hat:1})),a(l(new ai(.125,20,14).translate(0,1.57,-.01)),r("alb=vec3(.035,.032,.034);",{hat:1}));let f=G=>(z,B)=>{let H=z*u,K=Math.pow(B,.62),$=G?.17*B*B:0,de=.115+.215*Math.min(1,B*5.5)**.6+.115*B+$*1.2,ce=.1+.12*Math.min(1,B*5)**.6+.13*B+$,w=.03*K*Math.sin(H*11+B*2+Math.sin(H*4))+.006*K*Math.sin(H*23+3*B),W=1.5-.075*Math.min(1,B*6)-B*(.8+.06*Math.sin(H*3+.7)+.035*Math.sin(H*7));return[Math.cos(H)*(de+w),G?Math.max(.035+.02*Math.sin(H*11),W-t):W,Math.sin(H)*(ce+w)]};a(o(c(132,40,f(0)),c(132,40,f(1))),r("float th=sin(vUv.x*900.)*sin(vP.y*520.); alb=mix(vec3(.050,.060,.074),vec3(.094,.104,.118),n2(vec2(vUv.x*26.,vP.y*7.)))*(1.+.16*th); alb=mix(alb,vec3(.24,.20,.15),smoothstep(.86,.99,vUv.y)*.35*n2(vec2(vUv.x*40.,vP.y*18.))); alb=mix(alb,vec3(.30,.035,.03),smoothstep(.955,.965,vUv.y)*.7); alb=mix(alb,vec3(.5,.54,.58),uSnow*.45*smoothstep(.35,.0,vUv.y)); float fold=sin(vUv.x*6.2832*11.+vUv.y*2.+sin(vUv.x*25.)); k=mix(1.,.55+.55*(fold*.5+.5),smoothstep(.08,.5,vUv.y))*(gl_FrontFacing?1.:.4);",{wind:"float g=gust((modelMatrix*vec4(0.,0.,0.,1.)).xz)*(1.+.5*uRain); float f=uv.y*uv.y*mix(1.,.28,uSit); float sd=.35+.65*smoothstep(-.5,.5,position.x); float wv=sin(uTime*2.7+position.y*5.-position.x*4.); p.x+=f*sd*(.16+.34*g+.07*wv*(.4+g)); p.y+=f*sd*(.06+.16*g)*(.6+.4*wv); p.z+=f*.06*sin(uTime*2.1+position.x*7.)*(.4+g);"})),a(l(new vr(.135,.045,12,36).rotateX(Math.PI/2).translate(0,1.475,-.005)),r("alb=vec3(.30,.030,.028)*(.6+.6*n2(vP.xy*60.));"));let m=r("float pl=abs(fract(vUv.x*9.)-.5)*2.; alb=mix(vec3(.030,.032,.038),vec3(.088,.088,.094),smoothstep(.1,.8,pl))*(.85+.3*n2(vP.xy*40.)); alb=mix(alb,vec3(.20,.16,.11),smoothstep(.80,1.,vUv.y)*.5);",{still:1,wind:"float g=gust((modelMatrix*vec4(0.,0.,0.,1.)).xz); p.x+=uv.y*uv.y*(.03+.07*g)*(.7+.3*sin(uTime*3.3+position.y*8.))*(1.-uSit);"});for(let G of[-1,1]){let z=(K,$)=>{let de=K*u,ce=.125+.075*$,w=.014*$*Math.sin(de*9);return[G*(.085+.105*$)+Math.cos(de)*(ce+w),.88-.76*$+.015*Math.sin(de*3),-.02+G*.05*$+Math.sin(de)*(ce*.9+w)]},B=(K,$)=>{let de=K*u,ce=$*Math.PI/2,w=Math.sin(ce),W=.01*$*Math.sin(de*9);return[G*.22+Math.cos(de)*(w*.3+W),.015+.25*Math.pow(Math.max(0,Math.cos(ce)),.75),-.16+Math.sin(de)*(w*.24+W)]};a(o(c(54,18,z),c(54,18,B)),m);let H=new wa(.047,.15,6,14).rotateX(Math.PI/2).scale(1,.7,1).translate(G*.195,.045,-.03+G*.05);a(l(H,K=>{K.scale(.3,.3,.3),K.translate(-G*.02,.02,-.18)}),r("alb=mix(vec3(.16,.13,.085),vec3(.05),step(.5,fract(vP.z*26.)))*.9;",{still:1}))}let v=G=>new qn(G.map(z=>new L(...z))),x=v([[.16,.99,-.3],[0,.975,-.05],[-.24,.93,.16],[-.5,.845,.35],[-.76,.735,.5]]),p=v([[-.3,1.24,.1],[-.345,1,.14],[-.4,.68,.19],[-.465,.35,.24],[-.54,.02,.3]]),d=r("float s=vUv.x; alb=s<.26?mix(vec3(.02),vec3(.40,.37,.31),step(.62,abs(fract(s*34.)-.5)*2.*abs(sin(vUv.y*6.2832)))):vec3(.055,.012,.012); k=1.15; if(s>.965||abs(s-.275)<.012)alb=vec3(.48,.34,.12); ");a(o(new li(x,80,.0215,14),new li(p,80,.0215,14)),d);let y=G=>new Xn(.062,.062,.011,30).applyQuaternion(new _t().setFromUnitVectors(new L(0,1,0),G.getTangentAt(.27))).translate(...G.getPointAt(.27).toArray());a(o(y(x),y(p)),r("alb=vec3(.16,.14,.11);"));let g="uniform float uDr; vec3 umb(vec3 q){ float up=smoothstep(0.,.45,uUmb); float a=mix(-.62,-.085,up),c=cos(a),s=sin(a); q.xy=mat2(c,-s,s,c)*q.xy; a=mix(.5,-.27,up); c=cos(a); s=sin(a); q.yz=mat2(c,s,-s,c)*q.yz; return q+vec3(mix(.50,mix(.70,.30,smoothstep(.55,1.,uUmb)),up),mix(.62,1.21,up)-.60*uSit+uBr*.01,mix(-.10,-.12,up)); }",_="alb*=1.-.25*uRain; ",T=c(144,22,(G,z)=>[G,z,0]);l(T,()=>{});let S=ht({side:it,uniforms:i,vertexShader:s+g.replace("uniform float uDr; ","")+`void main(){ float a=uv.x*6.2832,v=uv.y; float op=smoothstep(.50,1.,uUmb); op+=.10*sin(op*3.1416)*op; float th=mix(.075,1.30,op); float rib=abs(sin(a*9.)); float R=.86*v; float sag=(1.-rib)*.0; float r=R*sin(th)*(1.-.035*v*(1.-rib)*op),y=-R*cos(th)-.05*v*v*op-.018*(1.-rib)*v*op; r*=1.+(1.-op)*.35*(1.-rib)*v; float fl=.006*v*v*sin(uTime*9.+a*5.)*op*(.5+uRain);
     vec3 q=vec3(cos(a)*r,1.16+y+fl,sin(a)*r); vec3 n=normalize(vec3(cos(a)*cos(th),sin(th)+.12,sin(a)*cos(th))); n=normalize(n+vec3(-sin(a),0.,cos(a))*cos(a*9.)*sin(a*9.)*.5); vP=q; vUv=uv; vec3 p=umb(q); vN=normalize(mat3(modelMatrix)*n); vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform float uLamp; uniform vec3 uLampP; varying vec3 vW,vP,vN; varying vec2 vUv; void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); bool und=dot(n,v)<0.; if(und)n=-n; float rb=abs(fract(vUv.x*18.)-.5)*2.; vec3 red=vec3(.50,.040,.030)*(.82+.3*n2(vec2(vUv.x*70.,vUv.y*12.))),cr=vec3(.74,.66,.50); float band=smoothstep(.50,.52,vUv.y)*smoothstep(.70,.68,vUv.y); vec3 alb=mix(red,cr,band); alb=mix(alb,vec3(.07,.035,.03),smoothstep(.11,.09,vUv.y)); alb=mix(alb,alb*.42,smoothstep(.86,.98,rb)); alb=mix(alb,vec3(.16,.03,.025),smoothstep(.965,.975,vUv.y)); alb=mix(alb,vec3(.66,.70,.73),uSnow*.8*smoothstep(.25,.7,n.y)*(und?0.:1.)*(.6+.5*n2(vUv*vec2(30.,9.))));
     float amb=.5+.45*n.y; float sp=pow(max(dot(reflect(-v,n),normalize(vec3(-.3,.8,.2))),0.),24.)*uRain; vec3 c=alb*(cGlow*(und?.42:1.0)*amb+cMist*.3)+alb*cMoon*(und?.42:.20)+cGlow*sp*.5; vec3 tl=uLampP-vW; float ld=length(tl); vec3 l=und?alb*vec3(1.,.46,.14)*uLamp*3.2/(1.+ld*ld*.6):vec3(0.); gl_FragColor=vec4(mix(c*uAmb,applyMist(c,vW),.20)+l,1.); }`}),R=a(T,S),C=c(10,14,(G,z)=>[Math.cos(G*u)*.0125,-.2+z*1.4,Math.sin(G*u)*.0125]);l(C,()=>{});let Y=a(C,r("alb=mix(vec3(.30,.21,.10),vec3(.46,.35,.19),step(.12,fract(vP.y*7.)));",{still:1,wind:"p=umb(position);"}));Y.material.vertexShader=Y.material.vertexShader.replace("void main(){",g.replace("uniform float uDr; ","")+" void main(){");let M=v([[.2,1.39,0],[.37,1.25,0],[.42,1.17,-.07],[.315,1.23,-.12]]),A=new li(M,24,.062,14),I=a(l(A),r("alb=mix(vec3(.060,.070,.084),vec3(.10,.11,.124),n2(vP.xy*30.)); if(vUv.x>.86)alb=vec3(.34,.22,.15);",{wind:"p=mix(vec3(.16,1.25-.60*uSit,0.),p,smoothstep(0.,.45,uUmb)); p.x+=.38*(1.-smoothstep(.55,1.,uUmb))*smoothstep(.35,1.,uv.x)*smoothstep(0.,.45,uUmb);"})),Z=new Gt;Z.setAttribute("position",new Se([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),Z.setIndex([0,1,2,1,3,2]),Z.setAttribute("aO",new gt(new Float32Array([...Array(26)].flatMap((G,z)=>[(z+.5)/26,z*.618%1])),2)),Z.instanceCount=26;let D=new He(Z,ht({transparent:!0,depthWrite:!1,uniforms:i,vertexShader:`attribute vec2 aO; uniform float uSit,uUmb,uBr; varying float vA; varying vec2 vQ; ${g.replace("uniform float uDr; ","")} void main(){ float a=aO.x*6.2832,f=fract(uTime*(.9+.5*aO.y)+aO.y*7.); vec3 q=vec3(cos(a)*.815,1.16-.28,sin(a)*.815); vec3 p=umb(q); p.y-=f*f*1.9; p.y=max(p.y,.02); vec4 w=viewMatrix*modelMatrix*vec4(p,1.); w.xy+=vec2(position.x*.010,position.y*.13*(.3+f)); vA=uRain*smoothstep(.9,1.,uUmb)*smoothstep(0.,.08,f)*(1.-f*.7); vQ=position.xy; gl_Position=projectionMatrix*w; }`,fragmentShader:"varying float vA; varying vec2 vQ; void main(){ float a=vA*(1.-vQ.x*vQ.x)*.55; if(a<.01)discard; gl_FragColor=vec4((cGlow+cMoon*.2)*mix(vec3(1.),uAmb,.3),a); }"}));D.frustumCulled=!1,D.renderOrder=4,e.add(D);let k=[.78,0,.1],X=c(28,14,(G,z)=>{let B=G*u,H=.105+.035*Math.sin(z*Math.PI)+.006*Math.cos(z*44);return[k[0]+Math.cos(B)*H,.07+z*.36,k[2]+Math.sin(B)*H]});l(X,()=>{});let ee=r("float rb=.5+.5*cos(vUv.y*44.); alb=mix(vec3(.62,.54,.40),vec3(.40,.32,.22),rb*.5);",{still:1});ee.fragmentShader=ee.fragmentShader.replace(/ gl_FragColor=vec4\(mix/," float fk=.90+.07*sin(uTime*9.1)+.05*sin(uTime*23.7+1.); float hot=exp(-pow((vUv.y-.36)*2.3,2.)); l=vec3(1.,.47,.13)*(1.1+2.5*hot)*uLamp*fk*(.82+.18*(1.-rb)); gl_FragColor=vec4(mix"),a(X,ee).userData.lamp=1;for(let[G,z,B]of[[.05,.04,.095],[.445,.035,.088]]){let H=new Xn(B,B*1.05,z,24).translate(k[0],G,k[2]);a(l(H,()=>{}),r("alb=vec3(.055,.035,.028);",{still:1})).userData.lamp=1}let Q=new vr(.085,.009,8,24,Math.PI).translate(k[0],.46,k[2]);a(l(Q,()=>{}),r("alb=vec3(.07,.045,.03);",{still:1})).userData.lamp=1;let te=new He(new Bt(1,1),ht({transparent:!0,depthWrite:!1,blending:cn,uniforms:i,vertexShader:`varying vec2 vQ; void main(){ vQ=position.xy*2.; vec4 w=viewMatrix*modelMatrix*vec4(${k[0].toFixed(2)},.26,${k[2].toFixed(2)}+.02,1.); w.xy+=position.xy*vec2(4.6,3.6); w.z+=.25; gl_Position=projectionMatrix*w; }`,fragmentShader:"uniform float uLamp; varying vec2 vQ; void main(){ float d=length(vQ); float fk=.90+.07*sin(uTime*9.1)+.05*sin(uTime*23.7+1.); float a=(exp(-d*d*9.)*.34+exp(-d*d*2.6)*.11)*smoothstep(1.,.5,d)*uLamp*fk; gl_FragColor=vec4(vec3(1.,.44,.13)*a,1.); }"}));te.frustumCulled=!1,te.renderOrder=6,te.userData.lamp=1,e.add(te),e.rotation.y=.38,e.scale.setScalar(1.62);let ae=Da(1.75,.17,12064795,.9,7.7),le=Da(1.35,.12,9245206,1,2.2);n.add(ae,le);let fe={sit:0,umb:0,bow:0,bowT:9,lookX:0,lookY:0,gx:0,gy:0,next:14,t:0},_e=G=>G*G*G*(G*(G*6-15)+10);return n.userData={K:i,S:fe,bow(){fe.bowT>2.8&&(fe.bowT=0)},update(G,z){fe.t+=G;let B=(P,q,j)=>P<q?Math.min(q,P+G/j):Math.max(q,P-G/j);fe.sit=B(fe.sit,z.away?1:0,z.away?3:2.2),fe.umb=B(fe.umb,z.wet?1:0,2.4),fe.bowT+=G;let H=fe.bowT<2.8?Math.sin(Math.PI*Math.min(1,fe.bowT/2.8))**1.4*.82:0;fe.t>fe.next&&(fe.gx=(Math.random()-.5)*.9,fe.gy=(Math.random()-.6)*.18,fe.next=fe.t+7+Math.random()*12,setTimeout(()=>{fe.gx=fe.gy=0},2600));let K=1-Math.exp(-G*2.4),$=z.near?z.lx:fe.gx,de=z.near?z.ly:fe.gy;fe.lookX+=($-fe.lookX)*K,fe.lookY+=((z.away?.16:0)+de-fe.lookY)*K;let ce=_e(fe.sit);i.uSit.value=ce,i.uBow.value=H+.46*Math.sin(Math.PI*fe.sit)**1.3+.05*ce,i.uLook.value.set(fe.lookX,fe.lookY),i.uBr.value=Math.sin(fe.t*(z.away?1.05:1.5)),i.uUmb.value=fe.umb,i.uLamp.value+=(z.lamp-i.uLamp.value)*(1-Math.exp(-G*1.2));let w=fe.umb>.004;R.visible=Y.visible=I.visible=D.visible=w,n.updateMatrixWorld(),e.localToWorld(i.uLampP.value.set(...k).setY(.3));let W=(.92-t*ce)*1.62,F=(1.475-t*ce)*1.62-W,N=i.uBow.value;for(let[P,q,j,b]of[[ae,.1,-.05,0],[le,.08,.06,-.04]])P.position.set(q,W+F*Math.cos(N)+b,j-F*Math.sin(N))}},n}var Qt=(n,e,t)=>new L(n,e,t),Xc=Math.PI,$n=(n,e,t)=>Math.min(t,Math.max(e,n)),Es={io:n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,out:n=>1-Math.pow(1-n,3),hard:n=>1-Math.pow(1-n,6),in:n=>n*n*n,lin:n=>n},by=1.238,Ey=.5,Sy=(n,e=0,t=0)=>new _t().setFromEuler(new ri(t,e,n,"YXZ"));function Ty(n,e){let t=Qf(),i=[],s=new Set;return t.traverse(r=>{if(!r.isMesh)return;let a=r.material;if(s.has(a)){i.push([r,a,/varying vec3 vN,vW,vP/.test(a.fragmentShader)]);return}s.add(a);let o=/varying vec3 vN,vW,vP/.test(a.fragmentShader);Object.assign(a.uniforms,{uTint:{value:new Oe(...n)},uPiece:{value:0},uCutY:{value:-.4},uFade:{value:0}}),a.fragmentShader=`uniform vec3 uTint; uniform float uPiece,uCutY,uFade;
`+a.fragmentShader.replace(" vec4 q_=gl_FragColor;",`${o?" if(uPiece*(vP.y-uCutY)<0.) discard;":""} if(uFade>0.&&n2(gl_FragCoord.xy*.31)<uFade) discard; gl_FragColor.rgb*=uTint; vec4 q_=gl_FragColor;`),!o&&e&&a.uniforms.uC&&a.uniforms.uC.value.set(e),i.push([r,a,o])}),{k:t,mats:i,set(r,a){i.forEach(([,o])=>o.uniforms[r].value=a)}}}var nd=(n,e,t,i,s)=>{let r=1-s;return n.clone().multiplyScalar(r*r*r).addScaledVector(e,3*r*r*s).addScaledVector(t,3*r*s*s).addScaledVector(i,s*s*s)},Ay={dusk:{hit:[[2,.8],[2.33,1],[2.71,1],[3.12,.85]],cut:4.21,end:6.85},day:{hit:[[2.08,.9],[2.6,.85],[3,.9]],cut:3.79,end:7.05}};function id(n,e,t,i){let r=new pt,a=Ty([1,1,1]);r.add(a.k),r.position.copy(t.p),r.quaternion.copy(t.q),n.add(r);let o=new pt;n.add(o);let l=180,c=new Gt;c.setAttribute("position",new Se([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),c.setIndex([0,1,2,1,3,2]);let u=new Float32Array(l*3),h=new Float32Array(l*3),f=new Float32Array(l),m=new Float32Array(l);c.setAttribute("aP",new gt(u,3)),c.setAttribute("aV",new gt(h,3)),c.setAttribute("aL",new gt(f,1)),c.instanceCount=l;let v={uSz:{value:1}},x=new He(c,ht({uniforms:v,transparent:!0,depthWrite:!1,blending:cn,vertexShader:`attribute vec3 aP,aV; attribute float aL; uniform float uSz; varying float vL; varying vec2 vQ; void main(){ vL=aL; vQ=position.xy; vec4 v=viewMatrix*vec4(aP,1.); vec3 vv=mat3(viewMatrix)*aV; vec2 d=normalize(vv.xy+vec2(1e-4)); float L=(.015+.03*length(aV))*aL*uSz; float w=.0055*uSz*step(.001,aL);
      v.xy+=d*position.y*L*-1.+vec2(-d.y,d.x)*position.x*w; gl_Position=projectionMatrix*v; }`,fragmentShader:"varying float vL; varying vec2 vQ; void main(){ float a=(1.-vQ.x*vQ.x)*vL*(.4+.6*(1.-vQ.y)); gl_FragColor=vec4(vec3(1.,.78,.45)*a*2.6,1.); }"}));x.frustumCulled=!1,x.renderOrder=10,o.add(x);let p=0;function d(oe,ve,xe){for(let Fe=0;Fe<ve;Fe++){let Le=p++%l,Ue=Math.random()*Xc*2,ke=(Math.random()-.5)*1.2,Ve=(1+Math.random()*2.6)*xe;u.set(oe.toArray(),Le*3),h.set([Math.cos(Ue)*Math.cos(ke)*Ve,Math.sin(Ue)*Math.cos(ke)*Ve+.8,Math.sin(ke)*Ve*.6],Le*3),m[Le]=.25+Math.random()*.35,f[Le]=1}}let y=!0,g=t.p,_=-1,T=0,S=0,R=-1,C=0,Y=-1,M=Qt(0,0,0),A=Qt(),I=Qt(),Z=Sy(-.4,.6,.2),D=new Je,k=new Je,X=new Je,ee=null,Q=null,te={},ae="cut",le=null,fe=0,_e=!1,G=document.createElement("video");G.muted=!0,G.playsInline=!0,G.preload="auto",Object.assign(G.style,{position:"fixed",left:"0",top:"0",width:"64px",height:"40px",opacity:"0",pointerEvents:"none"}),queueMicrotask(()=>{let oe=document.getElementById("scene");oe?oe.after(G):document.body.prepend(G)});let z={},B=null;function H(oe){let ve=new Image;ve.onload=()=>{z[oe]=ve},ve.src="fight-"+oe+".jpg"}for(let oe of["dusk","day"])fetch("fight-"+oe+".mp4").then(ve=>ve.ok?ve.blob():null).then(ve=>{ve&&ve.size>1e4&&(te[oe]=URL.createObjectURL(ve),H(oe))}).catch(()=>{});let K=0,$=0,de=0,ce=oe=>oe+.4*oe*(1-oe),w=0,W=!1,F=!1,N=0,P=0,q=0,j=0,b=0,E=0,V=-1,ne=Qt();function ie(oe){ne.set(i.ron.position.x-.7,i.ron.position.y+2,i.ron.position.z+.4),Ee.uBlast.value[E++%4].set(ne.x,ne.z,Ee.uTime.value,.62*oe),Ee.uBlastOn.value=1,j=Math.max(j,1.15*oe),Ee.cSpark.value.setRGB(1,.62,.3),q=Math.max(q,.13*oe),S=Math.max(S,.03*oe),v.uSz.value=5,d(ne,oe>1?90:30,oe>1?2.4:1.5)}function re(oe){let ve=Ay[B],xe=G.currentTime;if(fe>0&&!_e){for(;w<ve.hit.length&&xe>=ve.hit[w][0];)ie(ve.hit[w++][1]);!W&&xe>=ve.cut&&(W=!0,ie(1.9),Ee.cSpark.value.setRGB(1,.9,.82),q=.75,S=.075,b=1,V=0,T=.13,Y=_,C=3,G.pause()),!F&&xe>=ve.end&&(F=!0)}be(oe)}function be(oe){let ve=(Le,Ue,ke)=>Le+(Ue-Le)*(1-Math.exp(-oe*ke)),xe=_<0?0:W?V<2.6?-.45:0:_>.25?1:0;N=ve(N,xe,W?2.4:2.2),Ee.uCalm.value=Math.abs(N)<.002?0:N,P=ve(P,_>=0&&!W&&_>.25?1:0,W?1.6:1.7),q=q<.004?0:q*Math.exp(-oe*5.5),j=j<.004?0:j*Math.exp(-oe*7),b=b<.01?0:b*Math.exp(-oe*6),Ee.uSpark.value.set(ne.x,ne.y,ne.z,j),V>=0&&(V+=oe,V>7&&(V=-1,Ee.uBlastOn.value=0));let Fe=b*7;for(let Le of["home","song"]){let Ue=document.getElementById(Le);Ue&&(Ue.style.translate=b?`${(Math.sin(b*31)*Fe).toFixed(1)}px ${(Math.cos(b*23)*Fe*.6).toFixed(1)}px`:"")}}let ye=()=>{K++,!_e&&G.requestVideoFrameCallback&&G.requestVideoFrameCallback(ye)};G.addEventListener("playing",()=>{G.requestVideoFrameCallback?G.requestVideoFrameCallback(ye):setTimeout(()=>{K=2},120)}),G.addEventListener("ended",()=>{_e=!0,window.__fightClear=!1});function Ce(){let oe=innerWidth,ve=innerHeight,xe=.4;D.set(oe*.56,ve*.46,Math.cos(xe),Math.sin(xe)),X.w=oe*1.75}let De=()=>["home","song"].map(oe=>document.getElementById(oe)).filter(oe=>oe&&getComputedStyle(oe).display!=="none");function Pe(oe){let ve=D.x,xe=D.y,Fe=D.z,Le=D.w,Ue=-Le,ke=Fe,Ve=X.w,O=ve+Ue*Ve,Te=xe+ke*Ve,Ae=[];for(let Ne=0;Ne<=48;Ne++){let rt=-1.3+2.6*Ne/48,dt=-Ue*Math.cos(rt)+Fe*Math.sin(rt),Dt=-ke*Math.cos(rt)+Le*Math.sin(rt);Ae.push([O+dt*Ve,Te+Dt*Ve,dt,Dt])}return"polygon("+(oe<0?Ae.map(Ne=>[Ne[0],Ne[1]]).concat(Ae.slice().reverse().map(Ne=>[Ne[0]+Ne[2]*6e3,Ne[1]+Ne[3]*6e3])):Ae.map(Ne=>[Ne[0],Ne[1]]).concat([[O,Te]])).map(Ne=>Ne[0].toFixed(0)+"px "+Ne[1].toFixed(0)+"px").join(",")+")"}function J(oe){let ve=De();if(oe<=0){ee&&(ee.forEach(Ve=>Ve.remove()),ee=Q=null,ve.forEach(Ve=>{Ve.style.clipPath="",Ve.style.translate=""}));return}ee||(Q=ve.map(Ve=>Ve.getBoundingClientRect()),ee=ve.map(Ve=>{let O=Ve.cloneNode(!0);return O.style.pointerEvents="none",O.setAttribute("aria-hidden","true"),Ve.after(O),O}));let xe=-D.w,Fe=D.z,Le=(xe+D.z*.45)*oe,Ue=(Fe+D.w*.45)*oe,ke=Ve=>Ve.getBoundingClientRect();ve.forEach((Ve,O)=>{let Te=Q[O];Ve.style.clipPath=Pe(-1).replace(/(-?\d+)px (-?\d+)px/g,(Be,Ne,rt)=>+Ne-Te.left+"px "+(+rt-Te.top)+"px"),Ve.style.translate=(-Le).toFixed(1)+"px "+(-Ue).toFixed(1)+"px";let Ae=ee[O];Ae.style.clipPath=Pe(1).replace(/(-?\d+)px (-?\d+)px/g,(Be,Ne,rt)=>+Ne-Te.left+"px "+(+rt-Te.top)+"px"),Ae.style.translate=Le.toFixed(1)+"px "+Ue.toFixed(1)+"px"})}function me(oe,ve){Ee.uShock.value.set(oe.x,oe.z,Ee.uTime.value,ve)}let Re={vid:G,texReady:!1,get ronA(){return ae==="film"&&_>=0?ce(1-$):1},get hideRonin(){return ae==="film"&&_>=0&&$>=1},get plate(){return z[B]||null},get filmOn(){return ae==="film"&&_>=0},get filmA(){return ae==="film"&&_>=0?fe:0},get active(){return _>=0},get dim(){return P},get flash(){return q},get age(){return V},from:ne,get struck(){return W},get hits(){return w},ready:!0,camOff:M,get impact(){return C},zoom:0,look:A,L:D,S:k,C:X,start(){return _>=0?!1:(B=Ee.uDay.value>.02?"day":"dusk",le=z[B]&&te[B]||null,ae=le?"film":"cut",_e=!1,fe=0,K=0,$=0,de=0,w=0,W=!1,F=!1,Ee.uBlast.value.forEach(oe=>oe.w=0),window.__fightClear=!!le,le&&(G.src=le,G.currentTime=0),_=0,R=-1,Ce(),k.set(0,0,0,0),X.x=X.y=X.z=0,!0)},tick(oe){if(_<0)return V>=0||N||P>.001?be(oe):Ee.uCalm.value=Math.max(0,Ee.uCalm.value-oe*.8),1;if(T>0)return T-=oe,C=Y>=0?ae==="film"?3:T>.07?1:2:0,0;if(C=0,Y=-1,ae==="film"&&_>=1.35&&_<4.55){y=!1;let Le=i.ron.userData.S,Ue=Le.umb<.02&&Le.sit<.02||de>3;if($<=0&&!_e&&(de+=oe)>7&&(_e=!0,window.__fightClear=!1),Ue&&G.paused&&!_e&&!F&&G.play().catch(()=>{_e=!0,window.__fightClear=!1}),F?($=Math.max(0,$-oe/.45),$<=0&&(_e=!0,window.__fightClear=!1)):_e?$=0:K>=2&&Re.texReady&&($=Math.min(1,$+oe/.45)),fe=ce($),re(oe),S*=Math.exp(-oe*9),M.set((Math.random()-.5)*S,(Math.random()-.5)*S,0),_e&&fe<=0)G.pause(),_=4.55,R=4.55-.001;else return R=_,1}_+=oe;let ve=i.ron;if(ve.updateMatrixWorld(!0),ve.localToWorld(I.set(.42,1.45,.3)),_<.35)y=!0,r.position.copy(g).add(Qt(0,.1*Es.io(_/.35),0)),r.quaternion.copy(t.q);else if(_<1.35){let Le=(_-.35)/1,Ue=Es.io(Le),ke=g.clone().lerp(I,.2).add(Qt(0,3.2,0)),Ve=g.clone().lerp(I,.75).add(Qt(0,6.5,0));r.position.copy(nd(g,ke,Ve,I,Ue)),r.quaternion.copy(t.q).slerp(Z,Es.io(Le)).multiply(new _t().setFromAxisAngle(Qt(0,0,1),-Xc*4*(1-Math.pow(1-Le,1.6))*(1-Le))),r.scale.setScalar(1+.3*Ue)}else if(_<4.55)y=!1;else if(_<5.65){y=!0;let Le=(_-4.55)/1.1,Ue=Es.io(Le),ke=I.clone().lerp(g,.25).add(Qt(0,7,0)),Ve=I.clone().lerp(g,.8).add(Qt(0,2.6,0));r.position.copy(nd(I,ke,Ve,g,Ue)),r.quaternion.copy(Z).slerp(t.q,Es.io($n(Le*1.15-.1,0,1))).multiply(new _t().setFromAxisAngle(Qt(0,0,1),Xc*4*(1-Math.pow(1-Le,1.6))*(1-Le))),r.scale.setScalar(1.3-.3*Ue)}else{let Le=_-5.65;r.position.copy(g).add(Qt(0,-.07*Math.exp(-Le*5)*Math.cos(Le*11),0)),r.quaternion.copy(t.q),r.scale.setScalar(1)}ae==="film"?be(oe):Ee.uCalm.value=_<6.2-1.2?$n((_-.8)/.8,0,1):Math.max(0,1-(_-(6.2-1.2))*1.2),X.x=$n((_-1.45)/.6,0,1)*(1-$n((_-2.25)/.25,0,1)),X.y=$n((_-2.12)/.16,0,1),X.z=$n((_-3.95)/.5,0,1);let xe=X.y,Fe=Es.out($n((_-2.42)/.4,0,1))*(1-Es.in($n((_-4.25)/.25,0,1)));k.set(_<2.12?0:Math.max(.3,1-(_-2.3)*.8)*(1-$n((_-4.45)/.4,0,1))+(_>4.42&&_<4.56?1.2:0),Fe*22,$n((_-2.42)/1.6,0,1)*(_<4.5?1:0),xe),ae==="film"?(X.x=X.y=X.z=0,k.set(0,0,0,0)):J(Fe*22);for(let[Le,Ue]of[[1.35,"arrive"],[2.05,"glint"],[2.2,"cut"],[4.5,"release"],[5.65,"home"]])R<Le&&_>=Le&&!(ae==="film"&&(Ue==="glint"||Ue==="cut"))&&(Ue==="arrive"&&(v.uSz.value=3,d(I,14,1.2)),Ue==="glint"&&(v.uSz.value=5,d(I.clone().add(Qt(0,.4,0)),24,.6)),Ue==="cut"&&(Y=_,C=1,T=.15,S=.022,me(ve.position,1.8),v.uSz.value=6,d(I,40,2.2)),Ue==="release"&&(v.uSz.value=3,d(I,14,1)),Ue==="home"&&(v.uSz.value=1,d(g.clone().add(Qt(0,-.02,0)),18,.7),me(Qt(g.x,0,g.z),.7),ae==="film"&&ve.userData.bow()));return R=_,_>=6.2&&(_=-1,J(0),k.set(0,0,0,0),X.x=X.y=X.z=0,y=!0,r.position.copy(g),r.quaternion.copy(t.q),r.scale.setScalar(1),ae!=="film"&&(Ee.uCalm.value=0)),S*=Math.exp(-oe*9),M.set((Math.random()-.5)*S,(Math.random()-.5)*S,0),1},world(oe){let ve=v.uSz.value;for(let xe=0;xe<l;xe++)f[xe]<=0||(u[xe*3]+=h[xe*3]*oe,u[xe*3+1]+=h[xe*3+1]*oe,u[xe*3+2]+=h[xe*3+2]*oe,h[xe*3+1]-=6.5*ve*.5*oe,h[xe*3]*=.985,f[xe]=Math.max(0,f[xe]-oe/m[xe]));c.attributes.aP.needsUpdate=c.attributes.aV.needsUpdate=c.attributes.aL.needsUpdate=!0},hit(oe,ve,xe,Fe){r.updateMatrixWorld(!0);let Le=Qt(0,Ey,0).applyMatrix4(r.matrixWorld).project(e),Ue=Qt(0,-by*.92,0).applyMatrix4(r.matrixWorld).project(e),ke=[(Le.x+1)/2*xe,(1-Le.y)/2*Fe],Ve=[(Ue.x+1)/2*xe,(1-Ue.y)/2*Fe],O=Ve[0]-ke[0],Te=Ve[1]-ke[1],Ae=Math.max(1,O*O+Te*Te),Be=$n(((oe-ke[0])*O+(ve-ke[1])*Te)/Ae,0,1);return Math.hypot(oe-ke[0]-O*Be,ve-ke[1]-Te*Be)<Math.max(22,Fe*.025)},me:r,get shown(){return y},seek(oe){_<0&&Re.start(),_=Math.max(0,oe-1/60),R=_-.001,T=0,Re.tick(1/60)}};return Re}var Fa=document.createElement("canvas");Fa.width=1280;Fa.height=512;var to=new hn(Fa);to.anisotropy=8;function sd(n){let e=Fa.getContext("2d");e.clearRect(0,0,1280,512),e.fillStyle="#fff",e.textAlign="center",e.textBaseline="alphabetic",e.font="200px Yuji";let t=e.measureText(n).width,i=Math.min(560,200*1180/t);e.font=i+"px Yuji";let s=e.measureText(n);e.fillText(n,640,256+(s.actualBoundingBoxAscent-s.actualBoundingBoxDescent)/2),to.needsUpdate=!0}var Li=new Ji(new Uint8Array(4),1,1);Li.needsUpdate=!0;async function rd(){let n=u=>new Promise((h,f)=>{let m=new Image;m.onload=()=>h(m),m.onerror=()=>f(new Error("missing "+u)),m.src=u}),[e,t]=await Promise.all([n("peaks.webp"),n("outline.webp")]),i=e.width,s=e.height,r=document.createElement("canvas");r.width=i,r.height=s;let a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(e,0,0);let o=a.getImageData(0,0,i,s).data;a.drawImage(t,0,0);let l=a.getImageData(0,0,i,s).data,c=new Uint8Array(i*s*4);for(let u=0;u<s;u++)for(let h=0;h<i;h++){let f=(u*i+h)*4,m=((s-1-u)*i+h)*4;c[m]=o[f],c[m+1]=o[f+1],c[m+2]=o[f+2],c[m+3]=l[f]}Li.image={data:c,width:i,height:s},Li.magFilter=Rt,Li.minFilter=Ti,Li.generateMipmaps=!0,Li.anisotropy=4,Li.dispose(),Li.needsUpdate=!0}function od(){let n=new He(new ai(300,48,32),ht({side:rn,depthWrite:!1,depthTest:!1,uniforms:{uClk:{value:to},uMt:{value:Li},uKOnly:{value:0}},vertexShader:"varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 vD; uniform sampler2D uClk,uMt; uniform float uZoom,uKOnly;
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
  }`}));return n.renderOrder=-10,n.frustumCulled=!1,n}var ad={Projects:16757575,Career:16739166,Education:11967743,Skills:9226495,Knowledge:9433308,Learning:8316578,Life:16769162,Me:16777215,People:16777215,AIOS:16777215,Daily:11187391,History:11187391},Yc=`uniform sampler2D uClk; uniform float uZoom; uniform vec3 uCam;
  float behind(vec3 s){ vec3 d=normalize(uCam+s*(300.-dot(uCam,s))); vec2 q=(d.xy/max(-d.z,.001)-vec2(.115,.315))/vec2(.66,.264)+.5;
    if(d.z>=0.||q.x<0.||q.x>1.||q.y<0.||q.y>1.)return 0.;
    return smoothstep(.06,.45,textureLod(uClk,q,3.).a)*(1.-smoothstep(.05,.5,uZoom)); }`,ld=240,Ft=n=>document.querySelector(n),Ii=n=>n.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function cd(n,e,t){let i=[],s=new Map,r=[],a=[],o=[],l=[],c=0,u=-1,h=[],f=null,m=0,v=new pt;v.renderOrder=2,n.add(v);let x={transparent:!0,depthWrite:!1,blending:Zt,blendEquation:Ei,blendSrc:vs,blendDst:bt,blendSrcAlpha:Ms,blendDstAlpha:bt},p={uVis:{value:0},uT:{value:0},uPx:{value:devicePixelRatio||1},uOn:{value:0},uClk:{value:to},uZoom:Ee.uZoom,uCam:Ee.uCam},d=new $e({...x,uniforms:p,vertexShader:Yc+`attribute float size,seed,hot,big; attribute vec3 color; varying vec3 vC; varying float vA,vB;
      uniform float uVis,uT,uPx,uOn;
      void main(){ vC=color; vB=big; float tw=.78+.22*sin(uT*(.7+seed*1.9)+seed*40.)*(1.-.4*big);
        vA=uVis*tw*mix(1.,.3+.9*hot,uOn)*(1.-.93*behind(normalize(position))*(1.-hot)); gl_PointSize=size*(1.+hot*.5)*uPx; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec3 vC; varying float vA,vB;
      void main(){ vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); if(r>1.)discard; float e=1.-r;
        float core=exp(-r*mix(26.,120.,vB)),halo=exp(-r*mix(4.,11.,vB))*.34*e; vec2 q=abs(p); float ray=vB*(exp(-q.y*38.-q.x*3.6)+exp(-q.x*38.-q.y*3.6))*.55*e;
        gl_FragColor=vec4(mix(vC,vec3(1.),core*.75)*(core*2.6+halo*1.3+ray*1.2),min(1.,vA*(core*1.5+halo+ray))); }`}),y=new $e({...x,uniforms:p,vertexShader:`attribute vec3 color; attribute float a,t,k; varying vec3 vC,vD; varying float vA,vT,vK; uniform float uVis;
      void main(){ vC=color; vD=position; vA=a*uVis; vT=t; vK=k; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:Yc+`uniform float uT; varying vec3 vC,vD; varying float vA,vT,vK; void main(){ float f=fract(uT*.045+vK)*5.,d=vT-f,g=exp(-d*d*(d<0.?26.:260.))*step(f,1.4);
      float ends=smoothstep(0.,.1,vT)*smoothstep(1.,.9,vT); gl_FragColor=vec4(mix(vC,vec3(1.),g*.7),min(1.,vA*(.35+.65*ends)*(1.+g*2.6))*(1.-.96*behind(normalize(vD)))); }`}),g=new $e({...x,uniforms:{...p,uNoise:Ee.uNoise},side:it,vertexShader:"attribute vec3 color; attribute float k; varying vec2 vU; varying vec3 vC,vD; varying float vK; void main(){ vU=uv*2.-1.; vC=color; vK=k; vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Yc+`uniform float uVis,uT; uniform sampler2D uNoise; varying vec2 vU; varying vec3 vC,vD; varying float vK;
      float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return texture2D(uNoise,(i+f+.5)/256.).r; } float fb(vec2 p){ return .5*n2(p)+.25*n2(p*2.1+7.)+.125*n2(p*4.3+3.)+.07*n2(p*8.7+9.); }
      void main(){ vec2 p=vU+.35*(vec2(fb(vU*1.7+vK*19.),fb(vU*1.7+vK*31.+5.))-.47); float r=dot(p,p),m=fb(vU*2.6+vK*50.+uT*.012); float a=smoothstep(1.,.0,r)*smoothstep(.3,.72,m)*uVis*.075; gl_FragColor=vec4(mix(vC,vec3(.62,.76,.95),.5)*(.6+m),a*(1.-.7*behind(normalize(vD)))); }`}),_=new $e({...x,side:it,uniforms:{...p,uM:{value:-1}},vertexShader:"varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform float uM,uVis; varying vec2 vU; void main(){ float h=uM*1.45,d=h-vU.x,a=step(0.,d)*exp(-d*7.)*exp(-pow((vU.y-.5)*9.,2.)*(1.+d*4.))*smoothstep(0.,.1,uM)*smoothstep(1.,.6,uM); gl_FragColor=vec4(vec3(.86,.94,1.)*(1.+2.*exp(-d*60.)),a*uVis); }"}),T=new He(new Bt(1,1),_);T.frustumCulled=!1,T.renderOrder=5,T.visible=!1;let S=0,R=14,C=null,Y=null,M=[];function A(z,B){let H=new Map;z.forEach((P,q)=>{let j=P.f||"Home";(H.get(j)||H.set(j,[]).get(j)).push(q)});let K=[...H].filter(([,P])=>P.length<3);if(K.length>1){let P=K.flatMap(([q,j])=>(H.delete(q),j));H.set("Me",(H.get("Me")||[]).concat(P))}let $=[...H].sort((P,q)=>q[1].length-P[1].length).map(([P,q],j)=>({f:P,v:q,r:.13+.062*Math.sqrt(q.length),x:Math.cos(j*2.4)*(.3+.2*j),y:Math.sin(j*2.4)*.3}));for(let P=0;P<500;P++)$.forEach((q,j)=>{q.x*=.996,q.y*=.985,$.forEach((b,E)=>{if(E<=j)return;let V=b.x-q.x,ne=(b.y-q.y)*1.25,ie=Math.hypot(V,ne)+1e-4,re=(q.r+b.r)*1.04-ie;if(re>0){let be=re*.5/ie;q.x-=V*be,b.x+=V*be,q.y-=ne*be*.8,b.y+=ne*be*.8}}),q.y=Math.max(-.62+q.r,Math.min(.62-q.r,q.y))});let de=new Float32Array(z.length),ce=new Float32Array(z.length);M=[],$.forEach((P,q)=>{let j=P.v.length,b=[],E=[];P.v.sort((Pe,J)=>B[J]-B[Pe]),P.v.forEach((Pe,J)=>{let me=J*2.39996+q,Re=Math.sqrt((J+.3)/j);b.push(Math.cos(me)*Re),E.push(Math.sin(me)*Re)});let V=new Map(P.v.map((Pe,J)=>[Pe,J])),ne=r.filter(([Pe,J])=>V.has(Pe)&&V.has(J)).map(([Pe,J])=>[V.get(Pe),V.get(J)]),ie=1.55/Math.sqrt(j);for(let Pe=0;Pe<260;Pe++){let J=.06*(1-Pe/260),me=new Float32Array(j),Re=new Float32Array(j);for(let oe=0;oe<j;oe++){me[oe]-=b[oe]*.25,Re[oe]-=E[oe]*.25;for(let ve=oe+1;ve<j;ve++){let xe=b[oe]-b[ve],Fe=E[oe]-E[ve],Le=Math.hypot(xe,Fe)+.001,Ue=Math.min(3,(ie/Le)**3)*.5;me[oe]+=xe/Le*Ue,Re[oe]+=Fe/Le*Ue,me[ve]-=xe/Le*Ue,Re[ve]-=Fe/Le*Ue}}for(let[oe,ve]of ne){let xe=b[ve]-b[oe],Fe=E[ve]-E[oe],Le=Math.hypot(xe,Fe)+.001,Ue=(Le-ie)*.3;me[oe]+=xe/Le*Ue,Re[oe]+=Fe/Le*Ue,me[ve]-=xe/Le*Ue,Re[ve]-=Fe/Le*Ue}for(let oe=0;oe<j;oe++){let ve=Math.hypot(me[oe],Re[oe])||1,xe=Math.min(ve*.2,J)/ve;b[oe]+=me[oe]*xe,E[oe]+=Re[oe]*xe}}let re=Math.max(...b.map((Pe,J)=>Math.hypot(Pe,E[J])),.001)*1.06;P.v.forEach((Pe,J)=>{b[J]/=re,E[J]/=re,de[Pe]=P.x+b[J]*P.r,ce[Pe]=P.y+E[J]*P.r});let be=new Set(ne.map(([Pe,J])=>Pe<J?Pe+","+J:J+","+Pe)),ye=Array(j).fill(1e9),Ce=Array(j).fill(-1),De=Array(j).fill(!1);ye[0]=0;for(let Pe=0;Pe<j;Pe++){let J=-1;for(let me=0;me<j;me++)!De[me]&&(J<0||ye[me]<ye[J])&&(J=me);De[J]=!0,Ce[J]>=0&&M.push([P.v[Ce[J]],P.v[J]]);for(let me=0;me<j;me++)if(!De[me]){let Re=Math.hypot(b[me]-b[J],E[me]-E[J])*(be.has(J<me?J+","+me:me+","+J)?.55:1);Re<ye[me]&&(ye[me]=Re,Ce[me]=J)}}});let w=Math.max(...$.map(P=>Math.abs(P.x)+P.r)),W=Math.max(...$.map(P=>Math.abs(P.y)+P.r)),F=.47*Math.min(1.5,Math.max(1,innerWidth/innerHeight/1.54)),N=(P,q)=>{let j=-.255+F+P/w*F,b=.35+q/W*.15;return new L(Math.sin(j)*Math.cos(b),Math.sin(b),-Math.cos(j)*Math.cos(b)).multiplyScalar(ld)};return{pos:z.map((P,q)=>N(de[q],ce[q])),areas:$.map((P,q)=>({f:P.f,n:P.v.length,k:q*.618%1,q:[[-1,-1],[1,-1],[1,1],[-1,1]].map(([j,b])=>N(P.x+j*P.r*1.55,P.y+b*P.r*1.55)),p:N(P.x,P.y)}))}}let I=null;function Z(z){I=z,u=-1,c=0,v.clear(),s=new Map(z.map((J,me)=>[J.t.toLowerCase(),me])),r=[];let B=new Set;z.forEach((J,me)=>J.l.forEach(Re=>{let oe=s.get(Re.toLowerCase());if(oe==null||oe===me)return;let ve=me<oe?me+","+oe:oe+","+me;B.has(ve)||(B.add(ve),r.push([me,oe]))}));let H=new Array(z.length).fill(0);r.forEach(([J,me])=>{H[J]++,H[me]++});let{pos:K,areas:$}=A(z,H);i=z.map((J,me)=>({...J,p:K[me],deg:H[me],c:new Oe(ad[J.f]??14673646)}));let de=new je,ce=i.length,w=new Set($.flatMap(J=>i.map((me,Re)=>[me,Re]).filter(([me])=>(me.f||"Home")===J.f).sort((me,Re)=>Re[0].deg-me[0].deg).slice(0,J.n>14?2:1).map(me=>me[1]))),W=i.map((J,me)=>w.has(me)?1:0);de.setAttribute("big",new Se(W,1)),de.setAttribute("position",new Se(i.flatMap(J=>J.p.toArray()),3)),de.setAttribute("color",new Se(i.flatMap(J=>J.c.toArray()),3)),de.setAttribute("size",new Se(i.map((J,me)=>W[me]?34+Math.min(18,J.deg):9+Math.min(7,Math.sqrt(J.deg)*1.9)),1)),de.setAttribute("seed",new Se(i.map((J,me)=>me*.618%1),1)),de.setAttribute("hot",new Se(new Float32Array(ce),1)),C=new Ci(de,d),C.frustumCulled=!1;let F=new Set(M.map(([J,me])=>J<me?J+","+me:me+","+J)),N=r.filter(([J,me])=>!F.has(J+","+me));a=M.concat(N),o=a.map((J,me)=>me<M.length?.4:0);let P=new Set(r.map(J=>J.join()));l=a.map(([J,me])=>P.has(J<me?J+","+me:me+","+J));let q=new je,j=[],b=[],E=[],V=[],ne=[];a.forEach(([J,me],Re)=>{j.push(...i[J].p.toArray(),...i[me].p.toArray());let oe=i[J].c.clone().lerp(i[me].c,.5).lerp(new Oe(14674674),.35);b.push(...oe.toArray(),...oe.toArray()),E.push(o[Re],o[Re]),V.push(0,1);let ve=Re*.618%1;ne.push(ve,ve)});let ie=(J,me,Re)=>q.setAttribute(J,new Se(me,Re));ie("position",j,3),ie("color",b,3),ie("a",E,1),ie("t",V,1),ie("k",ne,1),Y=new pr(q,y),Y.frustumCulled=!1;let re=new je,be=[],ye=[],Ce=[],De=[];$.forEach(J=>{let me=new Oe(ad[J.f]??14673646);for(let Re of[0,1,2,0,2,3])be.push(...J.q[Re].toArray()),ye.push(...[[0,0],[1,0],[1,1],[0,1]][Re]),Ce.push(...me.toArray()),De.push(J.k)}),re.setAttribute("position",new Se(be,3)),re.setAttribute("uv",new Se(ye,2)),re.setAttribute("color",new Se(Ce,3)),re.setAttribute("k",new Se(De,1));let Pe=new He(re,g);Pe.frustumCulled=!1,Pe.renderOrder=4,C.renderOrder=Y.renderOrder=5,v.add(Pe,Y,C,T)}function D(z){if(z===u||!C)return;u=z;let B=C.geometry.attributes.hot,H=Y.geometry.attributes.a;B.array.fill(0);for(let $=0;$<o.length;$++)H.array[$*2]=H.array[$*2+1]=z<0?o[$]:o[$]*.3;c=z<0?0:1,z>=0&&(B.array[z]=1,a.forEach(([$,de],ce)=>{l[ce]&&($===z||de===z)&&(H.array[ce*2]=H.array[ce*2+1]=.95,B.array[$===z?de:$]=.75)})),B.needsUpdate=H.needsUpdate=!0;let K=Ft("#star");z<0?K.classList.remove("on"):(K.textContent=i[z].t,K.classList.add("on"))}let k=new L;function X(z,B){if(m<.3||!i.length||document.body.classList.contains("open")||document.body.classList.contains("leaf"))return-1;let H=-1,K=225;for(let $=0;$<i.length;$++){if(k.copy(i[$].p).add(v.position).project(e),k.z>1)continue;let de=(k.x+1)/2*innerWidth,ce=(1-k.y)/2*innerHeight,w=(de-z)**2+(ce-B)**2;w<K&&(K=w,H=$)}if(H>=0){k.copy(i[H].p).add(v.position).project(e);let $=Ft("#star");$.style.left=(k.x+1)/2*innerWidth+"px",$.style.top=(1-k.y)/2*innerHeight+"px"}return H}function ee(z){z=z.replace(/^---\n[\s\S]*?\n---\n/,"");let B=[],H=z.split(`
`),K=null,$=null,de=!1,ce=W=>Ii(W).replace(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|([^\]]+))?\]\]/g,(F,N,P)=>`<a class="wl${s.has(N.toLowerCase())?"":" miss"}" data-t="${Ii(N)}">${Ii(P||N)}</a>`).replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g,'<a class="ext" data-u="$2">$1</a>').replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>").replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\{([^}]+)\}/g,"<mark>{$1}</mark>"),w=()=>{K&&(B.push(`</${K}>`),K=null),$&&(B.push("</table>"),$=null)};for(let W of H){let F=W.trimEnd();if(F.startsWith("```")){w(),de=!de,B.push(de?"<pre>":"</pre>");continue}if(de){B.push(Ii(F));continue}let N;if(N=F.match(/^(#{1,3})\s+(.*)/))w(),B.push(`<h${N[1].length}>${ce(N[2])}</h${N[1].length}>`);else if(/^\|.*\|$/.test(F)){if(/^\|[\s:-]+\|/.test(F)&&!/[a-z0-9]/i.test(F))continue;$||(K&&(B.push(`</${K}>`),K=null),B.push("<table>"),$=1),B.push("<tr>"+F.slice(1,-1).split("|").map(P=>`<td>${ce(P.trim())}</td>`).join("")+"</tr>")}else if((N=F.match(/^\s*[-*]\s+(.*)/))||(N=F.match(/^\s*\d+\.\s+(.*)/))){let P=/^\s*\d+\./.test(F)?"ol":"ul";$&&(B.push("</table>"),$=null),K!==P&&(K&&B.push(`</${K}>`),B.push(`<${P}>`),K=P),B.push(`<li>${ce(N[1])}</li>`)}else/^>\s?/.test(F)?(w(),B.push(`<blockquote>${ce(F.replace(/^>\s?/,""))}</blockquote>`)):F.trim()?(w(),B.push(`<p>${ce(F)}</p>`)):w()}return w(),B.join("")}function Q(z){document.body.classList.toggle("leaf",z),z?(D(-1),f||te()):f=null}function te(){f=null,Ft("#lt").textContent="Notes",Ft("#lobs").hidden=!0;let z=Ft("#lfind").value.trim().toLowerCase(),B=z?i.filter(H=>H.t.toLowerCase().includes(z)||H.f.toLowerCase().includes(z)):[...i].sort((H,K)=>K.deg-H.deg).slice(0,40);Ft("#lbody").innerHTML=(h.length&&!z?`<h3>Today's 3</h3><ol>${h.map(H=>`<li>${ee(H).replace(/^<p>|<\/p>$/g,"")}</li>`).join("")}</ol>`:"")+`<h3>${z?"Found":"Most linked"}</h3><ul class="idx">${B.map(H=>`<li><a class="wl" data-t="${Ii(H.t)}">${Ii(H.t)}</a><span>${Ii(H.f||"Home")}</span></li>`).join("")||"<li>No note by that name.</li>"}</ul>`,Ft("#lfind").parentElement.hidden=!1}function ae(z){t({type:"note",title:z}),document.body.classList.add("leaf"),D(-1)}function le(z){if(!z.text){Ft("#lbody").innerHTML=`<p>Couldn't open \u201C${Ii(z.title)}\u201D.</p>`;return}f=z.title,Ft("#lt").textContent=z.title,Ft("#lobs").hidden=!1,Ft("#lfind").parentElement.hidden=!0,Ft("#lbody").innerHTML=ee(z.text.replace(/^(---\n[\s\S]*?\n---\n)?\s*#\s+[^\n]*\n/,"")),Ft("#lbody").scrollTop=0}let fe=innerWidth/innerHeight,_e=0;addEventListener("resize",()=>{clearTimeout(_e),_e=setTimeout(()=>{let z=innerWidth/innerHeight;Math.abs(z-fe)>.15&&I&&(fe=z,Z(I))},400)}),Ft("#lbody").addEventListener("click",z=>{let B=z.target.closest("a");B&&(B.dataset.t?ae(B.dataset.t):B.dataset.u&&t({type:"url",url:B.dataset.u}))}),Ft("#lclose").onclick=()=>Q(!1),Ft("#lback").onclick=()=>{f?te():Q(!1)},Ft("#lobs").onclick=()=>f&&t({type:"obsidian",title:f}),Ft("#lfind").oninput=te,Ft("#lcap").addEventListener("keydown",z=>{if(z.key==="Enter"&&!z.shiftKey){z.preventDefault();let B=z.target.value.trim();B&&(t({type:"capture",text:B}),z.target.value="",z.target.placeholder="Saved to today\u2019s note \u2713",setTimeout(()=>z.target.placeholder="Jot a note \u2014 Enter saves it to today",2400))}}),addEventListener("keydown",z=>{z.key==="Escape"&&document.body.classList.contains("leaf")&&(z.stopPropagation(),Q(!1))},!0);function G(z){h=z||[];let B=Ft("#today3");B.innerHTML=h.length?h.map(H=>`<li><span>${Ii(H.replace(/\[\[([^\]|]+)(\|[^\]]+)?\]\]/g,"$1").replace(/\*\*/g,""))}</span></li>`).join(""):""}return{group:v,get count(){return i.length},receive(z){if(z.type==="vault"){z.notes=z.notes.filter(H=>H.f!=="Daily"&&H.f!=="History");let B=JSON.stringify(z.notes.map(H=>[H.t,H.l.length]));B!==this._k&&(this._k=B,Z(z.notes)),G(z.today),!f&&document.body.classList.contains("leaf")&&te()}else z.type==="noteText"&&le(z)},tick(z,B,H){v.position.copy(e.position);let K=H?0:.16+.84*(1-Math.min(1,Ee.uDay.value*1.6));if(m+=(K-m)*Math.min(1,z*2),p.uVis.value=m,p.uT.value=B,p.uOn.value+=(c-p.uOn.value)*Math.min(1,z*6),S+=z,S>R&&m>.6){S=0,R=18+Math.random()*40;let $=-.35+Math.random()*.8,de=.42+Math.random()*.12,ce=new L(Math.sin($)*Math.cos(de),Math.sin(de),-Math.cos($)*Math.cos(de));T.position.copy(ce).multiplyScalar(ld),T.lookAt(e.position.clone().sub(v.position)),T.rotateZ(-.35-Math.random()*.5+(Math.random()<.4?Math.PI+.8:0)),T.scale.set(62,5,1),T.visible=!0}T.visible&&(_.uniforms.uM.value=S/.95,S>.95&&(T.visible=!1)),v.visible=m>.01},move(z,B){let H=X(z,B);return D(H),H>=0},click(z,B){let H=X(z,B);return H<0?!1:(ae(i[H].t),!0)},panel:Q,open:ae}}function ud(){let n=new Bt(220,84,150,90);n.rotateX(-Math.PI/2),n.translate(0,0,-34);let e=new He(n,ht({vertexShader:"varying vec3 vW; void main(){ vec3 p=position; p.x+=floor(uCam.x/2.)*2.; p.y=terrain(p.xz)-.02; vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:`varying vec3 vW; void main(){ float n=fbm(vW.xz*1.3); float g=gust(vW.xz); float d=length(vW-uCam);
    vec3 c=cMist*(.05+.1*n)+cGlow*(.05+.3*g)*smoothstep(10.,36.,d)*(.5+.6*n); gl_FragColor=vec4(applyMist(c,vW),1.); }`}));return e.frustumCulled=!1,e}function Zc(n,e,t,i,s,r,a,o,l,c){let u=Zn(c),h=new Gt,f=[],m=[];for(let d=0;d<=l;d++){let y=d/l;if(f.push(-1,y,0,1,y,0),d<l){let g=d*2;m.push(g,g+1,g+2,g+1,g+3,g+2)}}h.setAttribute("position",new Se(f,3)),h.setIndex(m);let v=new Float32Array(n*4),x=new Float32Array(n*4);for(let d=0;d<n;d++)v.set([u()*e,t+(i-t)*Math.pow(u(),s),r+(a-r)*Math.pow(u(),1.5),u()*6.283],d*4),x.set([u(),u(),u(),o*(.6+.7*u())],d*4);h.setAttribute("aO",new gt(v,4)),h.setAttribute("aQ",new gt(x,4)),h.instanceCount=n;let p=new He(h,ht({side:it,uniforms:{uW:{value:e}},vertexShader:`attribute vec4 aO,aQ; uniform float uW; varying vec3 vW; varying vec3 vI; varying float vS;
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
    gl_FragColor=vec4(applyMist(c,vW),1.); }`}));return p.frustumCulled=!1,p}function Ry(){let n=document.createElement("canvas");n.width=256,n.height=512;let e=n.getContext("2d"),t=Zn(99);e.lineCap="round";let i=r=>[70+70*r*r,505-455*r];for(let r=0;r<19;r++){let a=.12+.82*r/19,[o,l]=i(a),c=r%2?1:-1,u=(150-70*a)*(.8+.4*t());for(let h=0;h<34;h++){let f=h/34,m=o+c*18*Math.sin(f*2.2)+f*u*.5,v=l-u*.86*f+f*f*u*.42;for(let x=0;x<5;x++){let p=-1.15+t()*1.7,d=9+t()*17;e.strokeStyle=`rgba(255,255,255,${.22+.4*t()})`,e.lineWidth=.7+t()*1.1,e.beginPath(),e.moveTo(m,v),e.lineTo(m+Math.cos(p)*d,v+Math.sin(p)*d),e.stroke()}}}let s=new hn(n);return s.anisotropy=4,s}function hd(n,e,t,i,s,r){let a=Zn(r),o=new Gt,l=[],c=[],u=7;for(let p=0;p<=u;p++)if(l.push(-.5,p/u,0,.5,p/u,0),p<u){let d=p*2;c.push(d,d+1,d+2,d+1,d+3,d+2)}o.setAttribute("position",new Se(l,3)),o.setIndex(c);let h=new Float32Array(n*4),f=new Float32Array(n*2),m=[];for(let p=0;p<n;p++)m.push([a()*e,t+(i-t)*Math.pow(a(),s),.95+.75*a(),a()*6.28]);m.sort((p,d)=>p[1]-d[1]),m.forEach((p,d)=>{h.set(p,d*4),f.set([a(),a()],d*2)}),o.setAttribute("aO",new gt(h,4)),o.setAttribute("aQ",new gt(f,2)),o.instanceCount=n;let v=p=>{let d=new He(o,ht({side:it,transparent:!p,depthWrite:p,uniforms:{uW:{value:e},uT:{value:p?null:Ry()}},vertexShader:`attribute vec4 aO; attribute vec2 aQ; uniform float uW; varying vec2 vUv; varying vec3 vW; varying float vG;
  void main(){ float x=mod(aO.x-uCam.x+uW*.5,uW)-uW*.5+uCam.x; vec2 b=vec2(x,aO.y); float g=gust(b); float H=aO.z*mix(1.,.66,uLow)*mix(.8,1.1,n2(b*.4));
    ${p?"float t=position.y*.74; float w=.007;":"float t=.62+position.y*.6; float w=.25*(.75+.6*aQ.x);"}
    float a=(.16+.62*g+.13*sin(uTime*2.3+aO.w*.6+b.x*.5)*(.4+g))*t*(1.+t*.35); vec3 p=vec3(b.x+H*t*sin(a),terrain(b)+H*t*cos(a),b.y);
    p.x+=position.x*w*cos(a); p.y-=position.x*w*sin(a); vec2 pd=b-uPtr.xy; float pk=uPtr.z*exp(-dot(pd,pd)/.9); p.xz+=normalize(pd+vec2(.0001))*pk*H*t*.8; p.y-=pk*H*t*t*.3; vec2 sd=b-uShock.xy; float st=uTime-uShock.z,sl=length(sd); float sk=uShock.w*step(0.,st)*exp(-st*1.5)*exp(-pow((sl-st*3.4)/.45,2.)); p.xz+=sd/max(sl,.001)*sk*H*t; p.y-=sk*H*t*t*.4; vUv=vec2(position.x+.5,position.y); vW=p; vG=g;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`uniform sampler2D uT; varying vec2 vUv; varying vec3 vW; varying float vG;
  void main(){ vec3 rd=normalize(vW-uCam); float back=pow(max(dot(rd,uMoon),0.),5.);
    ${p?"vec3 c=cInk+vec3(.06,.05,.03); float al=1.;":`float al=texture2D(uT,vUv).a; if(al<.03) discard;
    float sh=texture2D(uT,vUv+vec2(.05,.035)).a; vec3 c=mix(vec3(.10,.095,.085),vec3(.36,.345,.31),vUv.y*.6+.4*vG)*(1.-.62*sh)+cMoon*back*(.95-.8*al*sh)*(.4+.55*vG); c=mix(c,vec3(.50,.54,.56)*(1.-.5*sh),max(uFrost,uSnow)*.55); al*=smoothstep(1.1,2.4,length(vW-uCam));`}
    gl_FragColor=vec4(applyMist(c,vW),al); }`}));return d.frustumCulled=!1,d.renderOrder=p?0:3,d},x=new pt;return x.add(v(!0),v(!1)),x}function Cy(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d"),t=Zn(321);e.lineCap="round",e.lineJoin="round";let i=256,s=338,r=(l,c,u,h,f)=>{let m=[];for(let v=0;v<=22;v++){let x=v/22,p=l+u*x*x*1.9,d=c*x;m.push([v?m[v-1][0]+Math.cos(p)*c/22:i+Math.cos(l)*9,v?m[v-1][1]+Math.sin(p)*c/22:s+Math.sin(l)*7])}for(let v=1;v<m.length;v++){let x=v/m.length,p=h*Math.sin(Math.PI*Math.min(1,.16+x*.84))*(1+.22*Math.sin(x*21+l*9)),d=f*(.55+.6*Math.sin(x*2.6));e.strokeStyle=`rgb(${Math.min(255,120+135*d)|0},${8+46*d*d|0},${14+38*d*d|0})`,e.lineWidth=Math.max(1.2,p),e.beginPath(),e.moveTo(...m[v-1]),e.lineTo(...m[v]),e.stroke()}e.strokeStyle=`rgba(255,${120*f|0},${96*f|0},.45)`,e.lineWidth=1,e.beginPath(),m.forEach((v,x)=>x?e.lineTo(v[0]-1,v[1]-1.2):e.moveTo(...v)),e.stroke()},a=l=>{let c=172+t()*50,u=l<-Math.PI/2?-1:1,h=i+Math.cos(l)*c*1.05,f=s+Math.sin(l)*c*.86-18,m=i+Math.cos(l)*c*.95,v=s+Math.sin(l)*c*.25+12;e.strokeStyle="rgba(196,26,34,.92)",e.lineWidth=2.5,e.beginPath(),e.moveTo(i,s),e.quadraticCurveTo(m,v,h,f),e.stroke(),e.fillStyle="#5b1416",e.beginPath(),e.ellipse(h,f,5.4,2.3,l+.9*u,0,7),e.fill(),e.fillStyle="rgba(240,190,90,.8)",e.fillRect(h-1,f-1,2,2)};e.strokeStyle="#31402a",e.lineWidth=8,e.beginPath(),e.moveTo(i,s),e.lineTo(i+3,512),e.stroke(),e.strokeStyle="rgba(130,150,96,.6)",e.lineWidth=2,e.beginPath(),e.moveTo(i-2,s),e.lineTo(i+1,512),e.stroke();for(let l=0;l<17;l++)a(-Math.PI*(.04+.92*(l+t()*.5)/17));for(let l=0;l<2;l++)for(let c=0;c<19;c++){let u=(c+.5+(t()-.5)*.6)/19,h=-Math.PI*(.02+.96*u),f=u<.5?1:-1;r(h,(l?118:142)*(.82+.32*t()),f*(l?.62:.78)*(.7+.7*t())*(.55+.9*Math.abs(u-.5)*1.4),l?7.2:6,l?.6+.5*t():.25+.4*t())}let o=new hn(n);return o.anisotropy=8,o}function fd(n,e,t){let i=Zn(t),s=new Gt;s.setAttribute("position",new Se([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0],3)),s.setIndex([0,1,2,1,3,2]);let r=[],a=[];for(let l=0;l<16;l++)a.push([i()*e,4-13*Math.pow(i(),1.2)]);for(let l=0;l<n;l++){let c=a[l%16],u=i()*6.28,h=Math.sqrt(i())*1.5;r.push([c[0]+Math.cos(u)*h*1.5,Math.min(4.2,c[1]+Math.sin(u)*h*.8),.62+.3*i(),i()*6.28])}r.sort((l,c)=>l[1]-c[1]),s.setAttribute("aO",new gt(new Float32Array(r.flat()),4)),s.instanceCount=n;let o=new He(s,ht({side:it,transparent:!0,depthWrite:!1,uniforms:{uW:{value:e},uT:{value:Cy()}},vertexShader:`attribute vec4 aO; uniform float uW; varying vec2 vUv; varying vec3 vW;
  void main(){ float x=mod(aO.x-uCam.x+uW*.5,uW)-uW*.5+uCam.x; vec2 b=vec2(x,aO.y); float g=gust(b); vec3 p=vec3(b.x+g*.24+.035*sin(uTime*3.+aO.w)*(.4+g),terrain(b)+aO.z,b.y);
   p.xy+=vec2(position.x*(fract(aO.w*7.)>.5?1.:-1.),position.y-.34)*(.36+.1*fract(aO.w*3.)); vUv=position.xy+vec2(.5,0.); vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`uniform sampler2D uT; varying vec2 vUv; varying vec3 vW; void main(){ vec4 t=texture2D(uT,vUv); if(t.a<.05) discard;
   vec3 c=pow(t.rgb,vec3(2.2)); c*=mix(vec3(.80,.86,.9),vec3(1.12,1.0,.92),fract(vW.x*1.37+vW.z*.71)); float bk=pow(max(dot(normalize(vW-uCam),uMoon),0.),4.); c*=.16+.42*vUv.y*vUv.y+.5*bk*vUv.y; gl_FragColor=vec4(applyMist(c,vW),t.a); }`}));return o.frustumCulled=!1,o.renderOrder=2,o}var _r={uPet:{value:0},uMuch:{value:1},cA:{value:new Oe},cB:{value:new Oe}};function dd(n){let e=document.createElement("canvas");e.width=256,e.height=128;let t=e.getContext("2d");t.fillStyle="#fff",t.save(),t.translate(64,70),t.beginPath();for(let o=0;o<7;o++){let l=-Math.PI/2+(o-3)*.74,c=[34,46,56,62,56,46,34][o];t.moveTo(0,0),t.quadraticCurveTo(Math.cos(l-.3)*c*.6,Math.sin(l-.3)*c*.6,Math.cos(l)*c,Math.sin(l)*c),t.quadraticCurveTo(Math.cos(l+.3)*c*.6,Math.sin(l+.3)*c*.6,0,0)}t.fill(),t.fillRect(-1.5,0,3,44),t.restore(),t.translate(192,64),t.beginPath(),t.moveTo(0,50),t.bezierCurveTo(-46,22,-44,-34,-12,-50),t.lineTo(0,-36),t.lineTo(12,-50),t.bezierCurveTo(44,-34,46,22,0,50),t.fill();let i=Zn(5),s=new Gt;s.setAttribute("position",new Se([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),s.setIndex([0,1,2,1,3,2]);let r=new Float32Array(n*4);for(let o=0;o<n*4;o++)r[o]=i();s.setAttribute("aO",new gt(r,4)),s.instanceCount=n;let a=new He(s,ht({side:it,transparent:!0,depthWrite:!1,uniforms:{uT:{value:new hn(e)},..._r},vertexShader:`attribute vec4 aO; uniform float uPet,uMuch; varying vec2 vUv; varying vec3 vW; varying float vL,vR;
  void main(){ float sp=mix(1.5,.95,uPet)+aO.w*mix(2.1,1.3,uPet); float W=18.; float t=uTime*sp+aO.x*W; vec3 o; o.x=mod(t-uCam.x,W)-W*.5+uCam.x; o.z=uCam.z-1.9-aO.y*13.;
    o.y=.5+aO.z*3.8+.45*sin(t*.7+aO.y*20.)+.15*sin(t*1.9); float a=t*1.7+aO.z*9.,b=t*1.1+aO.x*9.;
    vec3 p=position*(.028+.024*aO.w)*mix(1.,.62,uPet)*step(fract(aO.x*7.31+aO.z*3.7),uMuch); p.xy=mat2(cos(a),-sin(a),sin(a),cos(a))*p.xy; vec3 q=vec3(p.x,p.y*cos(b),p.y*sin(b));
    vL=abs(cos(b)); vR=aO.w; vUv=vec2((position.x*.5+.5+step(.5,uPet))*.5,position.y*.5+.5); vW=o+q; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,fragmentShader:`uniform sampler2D uT; uniform vec3 cA,cB; varying vec2 vUv; varying vec3 vW; varying float vL,vR; void main(){ float a=texture2D(uT,vUv).a; if(a<.1) discard;
    vec3 rd=normalize(vW-uCam); vec3 c=mix(cA,cB,vR)*(.45+.6*vL)*(1.+1.4*pow(max(dot(rd,uMoon),0.),8.)); gl_FragColor=vec4(applyMist(c,vW),a); }`}));return a.frustumCulled=!1,a.renderOrder=5,a}function pd(n=210){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d");t.fillStyle="#fff",t.translate(32,32),t.beginPath(),t.moveTo(0,28),t.bezierCurveTo(-26,12,-24,-20,-6,-28),t.lineTo(0,-20),t.lineTo(6,-28),t.bezierCurveTo(24,-20,26,12,0,28),t.fill();let i=Zn(83),s=new Gt;s.setAttribute("position",new Se([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),s.setIndex([0,1,2,1,3,2]);let r=new Float32Array(n*4),a=new Float32Array(n*4);for(let l=0;l<n*4;l++)r[l]=i(),a[l]=i();s.setAttribute("aO",new gt(r,4)),s.setAttribute("aQ",new gt(a,4)),s.instanceCount=n;let o=new He(s,ht({side:it,transparent:!0,depthWrite:!1,uniforms:{uT:{value:new hn(e)},uAge:{value:-1},uFrom:{value:new L}},vertexShader:`attribute vec4 aO,aQ; uniform float uAge; uniform vec3 uFrom; varying vec2 vUv; varying vec3 vW; varying float vL,vA;
  void main(){ float t=max(uAge-aQ.x*.55,0.); float e=1.-exp(-t*(.85+.7*aQ.y));
    vec3 a=uFrom+vec3((aO.x-.5)*2.2,(aO.y-.3)*2.4,0.), b=vec3(uCam.x+(aO.x-.5)*13.-2.2,.6+aO.y*3.6,uCam.z-3.-aO.z*aO.z*12.);
    vec3 o=mix(a,b,e); o.y+=1.5*sin(3.1416*e)*(.4+aQ.z); o.x+=1.15*t*e+.35*sin(t*2.1+aO.w*20.)*e; o.y+=.22*sin(t*2.7+aO.x*17.)*e-.22*t*e;
    float k=t*(3.2+3.*aQ.z)+aO.w*9.,l=t*2.3+aQ.w*9.; vec3 p=position*(.022+.024*aQ.w)*(1.+2.6*(1.-e)); p.xy=mat2(cos(k),-sin(k),sin(k),cos(k))*p.xy;
    vL=abs(cos(l)); vA=step(0.,uAge)*smoothstep(0.,.25,t)*smoothstep(5.6,3.6,t); vUv=position.xy*.5+.5; vW=o+vec3(p.x,p.y*cos(l),p.y*sin(l)); gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,fragmentShader:`uniform sampler2D uT; varying vec2 vUv; varying vec3 vW; varying float vL,vA; void main(){ float a=texture2D(uT,vUv).a*vA; if(a<.03) discard;
    vec3 c=mix(vec3(.10,.003,.005),vec3(.30,.014,.016),vL)*(1.+.9*pow(max(dot(normalize(vW-uCam),uMoon),0.),6.)); gl_FragColor=vec4(applyMist(c,vW),a); }`}));return o.frustumCulled=!1,o.renderOrder=6,o.visible=!1,o}function md(n=90){let e=Zn(61),t=new Gt;t.setAttribute("position",new Se([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),t.setIndex([0,1,2,1,3,2]);let i=new Float32Array(n*4);for(let r=0;r<n*4;r++)i[r]=e();t.setAttribute("aO",new gt(i,4)),t.instanceCount=n;let s=new He(t,ht({transparent:!0,depthWrite:!1,blending:cn,uniforms:{uAmt:{value:0}},vertexShader:`attribute vec4 aO; uniform float uAmt; varying vec2 vQ; varying float vB; void main(){ float t=uTime*(.16+.16*aO.w)+aO.x*40.; vec3 p; p.x=mod(aO.x*24.+1.3*sin(t)+.6*sin(t*2.3+aO.y*9.)-uCam.x,24.)-12.+uCam.x; p.z=uCam.z-2.4-aO.y*aO.y*17.+.8*cos(t*.8); p.y=terrain(p.xz)+.55+aO.z*1.25+.28*sin(t*1.7+aO.z*8.);
    float ph=fract(uTime*(.13+.09*aO.z)+aO.w); vB=smoothstep(0.,.10,ph)*smoothstep(.46,.12,ph)*uAmt; float s=.018+.10*vB; vQ=position.xy; vec4 v=viewMatrix*vec4(p,1.); v.xy+=position.xy*s; gl_Position=projectionMatrix*v; }`,fragmentShader:"varying vec2 vQ; varying float vB; void main(){ float d=length(vQ); if(d>1.) discard; float a=exp(-d*d*42.)*3.2+exp(-d*d*7.)*.26*(1.-d); gl_FragColor=vec4(vec3(.78,1.,.28)*a*vB,1.); }"}));return s.frustumCulled=!1,s.renderOrder=8,s}function vd(n=11){let e=new Gt,t=[],i=[],s=[],r=u=>{let h=t.length/3;[[0,.1,-.02],[0,-.16,0],[.3,.13,0],[.3,-.1,0],[.66,.05,0],[.66,-.09,0],[1,-.16,0]].forEach(f=>{t.push(f[0]*u,0,f[1]),i.push(f[0])}),[[0,1,2],[1,3,2],[2,3,4],[3,5,4],[4,5,6]].forEach(f=>s.push(...f.map(m=>h+m)))};r(1),r(-1);let a=t.length/3;[[0,0,.46],[-.045,0,.16],[.045,0,.16],[-.06,0,-.12],[.06,0,-.12],[-.07,0,-.36],[.07,0,-.36]].forEach(u=>{t.push(...u),i.push(0)}),[[0,1,2],[1,3,2],[2,3,4],[3,5,4],[4,5,6]].forEach(u=>s.push(...u.map(h=>a+h))),e.setAttribute("position",new Se(t,3)),e.setAttribute("aX",new Se(i,1)),e.setIndex(s);let o=Zn(17),l=new Float32Array(n*4);for(let u=0;u<n;u++){let h=Math.ceil(u/2),f=u%2?1:-1;l.set([-h*1.5+(o()-.5)*.6,(o()-.5)*.7-h*.1,f*h*1.15+(o()-.5)*.5,o()],u*4)}e.setAttribute("aO",new gt(l,4)),e.instanceCount=n;let c=new He(e,ht({side:it,uniforms:{uAt:{value:new L},uDir:{value:1},uSz:{value:1}},vertexShader:`attribute float aX; attribute vec4 aO; uniform vec3 uAt; uniform float uDir,uSz; varying vec3 vW; void main(){ float t=uTime*(6.4+aO.w*.9)+aO.w*20.; float gl=smoothstep(.25,.55,sin(uTime*.45+aO.w*9.+aO.x*.3)); float f=sin(t)*mix(.62,.06,gl)+.10; float f2=sin(t-.9)*mix(.75,.05,gl);
    vec3 p=position; float s=sign(p.x); p.y+=aX*f+max(aX-.3,0.)*f2*.8; p.x=s*abs(p.x)*(1.-.18*abs(f)); p.y+=-.10*sin(t)*(1.-gl);
    vec3 q=vec3(p.z*uDir,p.y,p.x); q.y+=.28*q.z; vec3 o=aO.xyz; o.x*=uDir; o.y+=.25*sin(uTime*.8+aO.w*12.); vec3 w=uAt+o+q*uSz; vW=w; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:"varying vec3 vW; void main(){ vec3 c=cInk*.7; vec3 m=applyMist(c,vW); gl_FragColor=vec4(mix(c*uAmb,m,.42),1.); }"}));return c.frustumCulled=!1,c.visible=!1,c}function gd(){let n=new pt;return[-5,-11,-19,-30].forEach((e,t)=>{let i=new Bt(130,4.5+t*1.6),s=new He(i,ht({transparent:!0,depthWrite:!1,uniforms:{uZ:{value:e},uA:{value:[.26,.36,.46,.5][t]}},vertexShader:"uniform float uZ; varying vec2 vUv; varying vec3 vW; void main(){ vUv=uv; vec3 p=vec3(position.x+uCam.x,position.y+1.1+terrain(vec2(uCam.x,uZ)),uZ); vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:`uniform float uA,uZ; varying vec2 vUv; varying vec3 vW; void main(){ float n=fbm(vec2(vW.x*.13-uTime*.1+uZ,vW.y*.5+uTime*.02)); float a=smoothstep(.36,.75,n)*smoothstep(0.,.35,vUv.y)*smoothstep(1.,.45,vUv.y)*uA;
   gl_FragColor=vec4(mistCol(normalize(vW-uCam))*1.12,a); }`}));s.frustumCulled=!1,s.renderOrder=1,n.add(s)}),n}function xd(n=7){let t=new Gt,i=[],s=[];for(let a=0;a<=220;a++)if(i.push(a/220,-1,0,a/220,1,0),a<220){let o=a*2;s.push(o,o+1,o+2,o+1,o+3,o+2)}t.setAttribute("position",new Se(i,3)),t.setIndex(s),t.setAttribute("aI",new gt(new Float32Array([...Array(n).keys()]),1)),t.instanceCount=n;let r=new He(t,ht({side:it,transparent:!0,depthWrite:!1,vertexShader:`attribute float aI; varying float vA,vS; float hh(float q){ return fract(sin(q*91.7)*4758.5); }
  vec3 path(float u,vec4 r,float L){ float curl=step(.4,r.w)*(.24+.16*r.x); float f=6.2832*smoothstep(.44,.58,u); return vec3(u*L*.82+curl*sin(f), .34*sin(u*5.+r.x*6.28)+.13*sin(u*11.+r.y*9.)+curl*(1.-cos(f)), .5*sin(u*3.+r.z*6.)); }
  void main(){ float P=4.6+hh(aI)*2.4, q=uTime/P+hh(aI+7.), c=floor(q), h=fract(q)*1.55; vec4 r=vec4(hh(aI+c*3.1),hh(aI+c*5.3+1.),hh(aI+c*7.7+2.),hh(aI+c*2.9+4.));
    float u=position.x,L=7.+4.*r.y; vec3 o=vec3(uCam.x-8.5+r.x*8.,.95+r.y*2.1,uCam.z-5.4-r.z*6.);
    vec3 a=path(u,r,L),b=path(u+.003,r,L); vec2 t=normalize(b.xy-a.xy); float tail=smoothstep(h-.52,h-.06,u)*smoothstep(h,h-.03,u)*smoothstep(0.,.12,u)*smoothstep(1.,.85,u);
    vec3 p=o+a; p.xy+=vec2(-t.y,t.x)*position.y*(.003+.013*tail); vA=tail*tail*(.42+.3*r.w); vS=position.y; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:"varying float vA,vS; void main(){ float a=vA*pow(max(1.-vS*vS,0.),1.5); if(a<.004) discard; gl_FragColor=vec4(mix(cGlow,cMoon,.7)*.95,a); }"}));return r.frustumCulled=!1,r.renderOrder=6,r}function yd(n=3400){let e=Zn(77),t=new Gt;t.setAttribute("position",new Se([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),t.setIndex([0,1,2,1,3,2]);let i=new Float32Array(n*4);for(let r=0;r<n*4;r++)i[r]=e();t.setAttribute("aO",new gt(i,4)),t.instanceCount=n;let s=new He(t,ht({side:it,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 aO; varying float vA; varying vec2 vQ; void main(){ float amt=max(uRain,uSnow), s=step(uRain,uSnow); float on=step(aO.w,amt);
    float sp=mix(9.+3.*aO.x,.75+.5*aO.x,s); vec3 b; float fy=fract(aO.y-uTime*sp/7.); b.y=fy*7.-.4; float drift=mix(.22,.9,s)*(1.-fy)*7.;
    b.x=mod(aO.x*37.+drift+s*.5*sin(uTime*.9+aO.z*30.)-uCam.x,18.)-9.+uCam.x; b.z=uCam.z-.9-aO.z*aO.z*15.;
    vec2 q=mix(vec2(.0016+.0026*aO.z,.30+.30*aO.w),vec2(.022+.02*aO.x),s); vec3 p=b+vec3(position.x*q.x+(1.-s)*position.y*q.y*-.22, (position.y-s*.5)*q.y*(1.+s), 0.);
    vQ=vec2(position.x,position.y*2.-1.); vA=on*mix(.22+.36*aO.z,.85,s)*smoothstep(0.,.8,b.y-terrain(b.xz)); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:"varying float vA; varying vec2 vQ; void main(){ float s=step(uRain,uSnow); float a=vA*mix(max(1.-abs(vQ.x),0.)*smoothstep(1.,.2,abs(vQ.y)),smoothstep(1.,.2,length(vQ)),s); if(a<.004) discard; gl_FragColor=vec4(cGlow*1.15+cMoon*.12+s*.22,a); }"}));return s.frustumCulled=!1,s.renderOrder=7,s}var $c={Action:["#8f1216","#f1e6cf"],Adventure:["#1f4a3a","#f1e6cf"],Creative:["#e9dfc8","#17181a"],Puzzle:["#4a2350","#f3e3c6"],Racing:["#c46a12","#1a1410"],Sandbox:["#16384a","#f1e6cf"],Social:["#1a1817","#d8a650"],Sports:["#2b5f86","#f6eedb"],Strategy:["#5a3a1c","#f1e0bd"],Other:["#3c4448","#f1e6cf"]},Na=13,_d=2.95,Py=.35,Ly=n=>new Promise(e=>{if(!n)return e(null);let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src=n});async function Iy(n,e){let s=document.createElement("canvas");s.width=512,s.height=1536;let r=s.getContext("2d"),[a,o]=n.add?$c.Creative:$c[n.genre]||$c.Other;r.fillStyle=a,r.fillRect(0,0,512,1536);let l=e*77+9,c=()=>(l=l*16807%2147483647)/2147483647;r.globalAlpha=.06;for(let m=0;m<900;m++)r.fillStyle=c()>.5?"#000":"#fff",c()>.5?r.fillRect(0,c()*1536,512,1):r.fillRect(c()*512,0,1,1536);r.globalAlpha=1,r.fillStyle=o,r.globalAlpha=.92,r.fillRect(0,1386,512,12),r.fillRect(0,1414,512,5),n.add||(r.globalAlpha=.95,r.font="76px Yuji",r.textAlign="center",r.textBaseline="middle",r.fillText(n.genre,512/2,62)),r.beginPath(),r.arc(512/2,300,176,0,7),r.lineWidth=13,r.strokeStyle=o,r.setLineDash([]),r.stroke(),r.globalAlpha=1;let u=n.add?null:await Ly(n.icon);u?r.drawImage(u,512/2-128,172,256,256):(r.fillStyle=o,r.font="230px Yuji",r.textAlign="center",r.textBaseline="middle",r.fillText(n.add?"+":n.name[0],512/2,308)),r.save(),r.translate(512/2,540),r.rotate(Math.PI/2),r.fillStyle=o,r.textAlign="left",r.textBaseline="middle";let h=216;do r.font=h+"px Yuji",h-=6;while(r.measureText(n.name).width>830&&h>50);r.fillText(n.name,0,0),r.restore();let f=new hn(s);return f.colorSpace=zt,f.anisotropy=8,f}async function Md(n){let e=new pt;for(let t=0;t<n.length;t++){let i=new pt,s=n[t].x,r=Py-t%2*.55,a=Ln(s,r);i.position.set(s-.62,a,r),i.rotation.z=(t%3-1)*.018;let o=ht({vertexShader:"varying vec3 vN,vW; void main(){ vN=mat3(modelMatrix)*normal; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:"varying vec3 vN,vW; void main(){ float l=.25+.75*max(dot(normalize(vN),normalize(vec3(-.5,.3,.6))),0.); gl_FragColor=vec4(applyMist(vec3(.13,.09,.055)*l+cMoon*.03,vW),1.); }"}),l=new He(new Xn(.022,.03,3.75,10),o);l.position.y=1.8;let c=new He(new Xn(.015,.015,1.16,8),o);c.rotation.z=Math.PI/2,c.position.set(.54,3.56,0);let u={uT:{value:await Iy(n[t],t)},uS:{value:t*2.7},uHot:{value:0}},h=new Bt(1.02,2.95,26,44);h.translate(.54,-1.475,0);let f=new He(h,ht({uniforms:u,side:it,vertexShader:`uniform float uS; varying vec2 vUv; varying vec3 vW,vN;
      vec3 f(vec2 q){ float s=q.x, d=-q.y/2.95; float g=.35+.65*gust((modelMatrix*vec4(0.,0.,0.,1.)).xz); float a=d*(.3+.7*s)*g;
        float z=.17*a*sin(s*3.6-d*4.4-uTime*3.1+uS)+.06*a*sin(s*8.-d*9.-uTime*5.3+uS*2.)-.22*a*d; return vec3(q.x+.2*a*d*d,q.y+.1*a*d*s,z); }
      void main(){ vUv=uv; vec3 p=f(position.xy),dx=f(position.xy+vec2(.02,0.))-p,dy=f(position.xy+vec2(0.,.02))-p; vN=normalize(mat3(modelMatrix)*cross(dx,dy)); p.y+=3.54; vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform sampler2D uT; uniform float uHot; varying vec2 vUv; varying vec3 vW,vN;
      void main(){ vec3 t=texture2D(uT,vUv).rgb; vec3 n=normalize(vN); if(n.z<0.)n=-n; float l=.2+.9*pow(max(dot(n,normalize(vec3(-.55,.25,.8))),0.),1.6);
        vec3 c=t*l*mix(.58,1.12,uHot)*vec3(1.,.97,.92)+t*cMoon*.1; gl_FragColor=vec4(applyMist(c,vW),1.); }`}));f.frustumCulled=!1,i.add(l,c,f);let m=new He(new Bt(1.2,3.2),new hr({visible:!1}));m.position.set(.54,2.05,.1),m.userData.k=t,i.add(m),i.userData={u,hit:m,target:0},e.add(i)}return e}function wd(n,e,t,i){let s=t*7919+13,r=()=>(s=s*16807%2147483647)/2147483647,a=(c,u)=>c+r()*(u-c),o="",l=(c,u,h,f,m)=>{let v=Math.max(6,(u-c)/14|0),x=[],p=[];for(let d=0;d<=v;d++){let y=d/v,g=f*(1-.85*y**5)*(y<.06?.7+5*y:1),_=(r()-.5)*f*.35,T=Math.sin(y*2.6)*-e*.035;x.push([c+(u-c)*y,h+T-g/2+_]),p.unshift([c+(u-c)*y,h+T+g/2+_*.5])}o+=`<path opacity="${m.toFixed(2)}" d="M${x.concat(p).map(d=>d.map(y=>y.toFixed(1))).join("L")}Z"/>`};for(let c=0;c<15;c++){let u=c/14,h=Math.abs(u-.5)<.27;l(n*a(0,h?.02:.08),n*(h?a(.9,.99):a(.6,.97)),e*(.17+.66*u),e*(h?a(.13,.2):a(.04,.11)),h?a(.9,1):a(.3,.75))}for(let c=0;c<9;c++)l(n*a(.7,.88),n*a(.93,1),e*a(.2,.8),a(.8,2.4),a(.4,.8));return`<svg width="${n}" height="${e}" viewBox="0 0 ${n} ${e}" fill="${i}">${o}</svg>`}var Td=n=>new Oe(n),bd=Td(9428208),Ed=Td(15986402),Sd=20261225,fn=()=>(Sd=Sd*16807%2147483647)/2147483647,Ad=()=>{for(;;){let n=new L(fn()*2-1,fn()*2-1,fn()*2-1);if(n.lengthSq()<1)return n}},Dy=()=>Ad().normalize().multiplyScalar(9+fn()*9),Kc=329741,Ss=2100;function Rd(){let n=new xn,e=new Lt(38,1,.1,80),t=new pt;n.add(t);let i=[],s=new Map,r=.25,a=g=>[g.x,g.y,g.z].map(_=>Math.floor(_/r)).join();for(;i.length<Ss;){let g=Ad().normalize(),_=fn()<.74,T=g.x<0?-1:1,S=1+.085*Math.sin(g.y*11+3*Math.sin(g.z*7))+.06*Math.sin(g.z*15+g.x*9),R=(_?.93+fn()*.09:Math.cbrt(fn())*.88)*S,C=new L(g.x*1.12,g.y*.98,g.z*1.22).multiplyScalar(R*1.42);C.x+=T*.09,C.y<-.7&&C.multiplyScalar(.93);let Y={p:C,f:Dy(),k:fn(),s:_?.55+fn()*.75:.4+fn()*.5,c:bd.clone().lerp(Ed,fn()*.6).multiplyScalar(_?.95:.6)};fn()<.03&&(Y.s=2.1,Y.c=Ed.clone()),Y.n=i.length,i.push(Y);let M=a(C);(s.get(M)||s.set(M,[]).get(M)).push(Y)}let o=[];for(let g of i){let[_,T,S]=a(g.p).split(",").map(Number),R=[];for(let C=-1;C<2;C++)for(let Y=-1;Y<2;Y++)for(let M=-1;M<2;M++)for(let A of s.get([_+C,T+Y,S+M].join())||[]){let I=A.p.distanceTo(g.p);A!==g&&I<r&&R.push([I,A])}R.sort((C,Y)=>C[0]-Y[0]).slice(0,4).forEach(([,C])=>{(C.k>g.k||fn()<.4)&&(o.push([g,C]),fn()<.06&&fn())})}let l={uG:{value:0},uB:{value:0},uHot:{value:new L(1,.17,.06)},uPx:{value:1},uGlow:{value:0},uAsp:{value:1},uTi:{value:0},uWay:{value:0}},c=new jt(new Float32Array(Ss*3),3),u=`uniform float uG,uB,uPx,uTi,uWay; attribute vec3 from; attribute float seed; varying float vG,vH,vM;
    vec3 place(){ float s=seed; vec3 p=position+vec3(sin(s*31.),cos(s*47.),sin(s*23.))*.035,n=normalize(p); vH=0.; vM=1.;
      if(uWay>1.5){ float k=clamp(uB*1.5-seed*.5,0.,1.),m=k*k*k*(k*(k*6.-15.)+10.),g=smoothstep(0.,.55,k),a=(g-m)*5.2+.6*g*(1.-m),c=cos(a),d=sin(a); vM=m; vec3 q=mix(from,p,m); float R=length(q.xy); q.z=mix(q.z,p.z*m+sin(R*1.6-uTi*2.)*.35,g*(1.-m)*.8); q.xy=mat2(c,d,-d,c)*q.xy; q+=vec3(sin(uTi*1.3+seed*40.),cos(uTi*1.1+seed*55.),sin(uTi*.9+seed*21.))*.16*(1.-m); vG=smoothstep(.35,1.,k); vH=(1.-vG)*.9; return q; }
      if(uWay>.5){ float F=uB*4.6,d=length(p)+.55*fract(seed*9.1)+.25*sin(atan(p.y,p.x)*5.),e=F-d; vG=1.; vH=e<0.?-1.:exp(-e*2.6)*(1.-smoothstep(.75,1.,uB)); return p*(1.+.05*max(vH,0.)); }
      if(uB<=0.){ vG=0.; float k=clamp((uG*1.25-s*.25)/.62,0.,1.),m=k*k*(3.-2.*k),e=clamp((uG-.42-.10*fract(s*5.3))/.48,0.,1.); e*=e*e; float a=s*151.+uG*2.6+e*7.,R=(1.55+1.5*pow(fract(s*9.7),1.6))*(1.-e); vec3 o=vec3(cos(a)*R,sin(a)*R,sin(a*2.+s*20.)*.5*(1.-e)),q=mix(from,o,m); q.xy+=vec2(sin(uTi*3.+s*40.),cos(uTi*2.6+s*55.))*.14*k*(1.-k); return q+n*.05*e; }
      float b=uB,rest=1.-smoothstep(.7,1.,b); vG=smoothstep(0.,.92,b); float f=exp(-b*6.5)*cos(b*9.5)*rest,fly=pow(b,.55)*pow(1.-b,2.6)*pow(fract(s*17.),5.)*15.; return p*(1.-f)+n*fly; }`,h={transparent:!0,depthWrite:!1,depthTest:!1,blending:cn,uniforms:l},f=new je,m=(g,_,T,S)=>g.setAttribute(_,new Se(S,T));m(f,"position",3,i.flatMap(g=>g.p.toArray())),m(f,"color",3,i.flatMap(g=>g.c.toArray())),m(f,"size",1,i.map(g=>g.s)),m(f,"seed",1,i.map(g=>g.k)),f.setAttribute("from",c);let v=new Ci(f,new $e({...h,vertexShader:u+`attribute vec3 color; attribute float size; uniform vec3 uHot; varying vec3 vC; varying float vA; void main(){ vec3 p=place(); float tw=.72+.28*sin(seed*60.),fresh=uWay>.5?step(-.5,vH):uB>0.?1.:smoothstep(0.,.10,uG*1.25-seed*.25),hot=uWay>.5?max(vH,0.):1.-smoothstep(.25,.9,vG); vC=mix(color,uWay>.5?mix(uHot,vec3(1.),uWay<1.5?hot*.8:.25):mix(uHot,vec3(1.,.93,.84),uB>0.?exp(-uB*9.):uG*uG*.6),hot);
      vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_PointSize=min(120.,size*(1.+hot*(1.3+1.6*fract(seed*13.)))*uPx*58./-m.z); vA=(tw+hot*1.3)*fresh*mix(1.,smoothstep(-26.,-9.,m.z),vG); }`,fragmentShader:"varying vec3 vC; varying float vA; void main(){ vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); if(r>1.)discard; float core=exp(-r*20.),halo=exp(-r*4.)*(1.-r); gl_FragColor=vec4(vC*(core*2.2+halo*.55),vA); }"})),x=f.clone();for(let g of["position","seed"])x.setAttribute(g,f.attributes[g]);x.setAttribute("from",c),x.setIndex(o.flatMap(([g,_])=>[g.n,_.n]));let p=new pr(x,new $e({...h,vertexShader:u+"varying float vA; void main(){ vec4 m=modelViewMatrix*vec4(place(),1.); gl_Position=projectionMatrix*m; float q=uB-.16-.42*fract(seed*5.7); vA=(uWay>1.5?smoothstep(.90,1.,vM)*.15*smoothstep(.55,.95,uB)+smoothstep(.94,1.,vM)*.4*exp(-pow((uB-.80-.1*fract(seed*5.7))*14.,2.))*(1.-smoothstep(.88,1.,uB)):uWay>.5?step(-.5,vH)*(.15+.85*max(vH,0.)):.15*smoothstep(0.,.2,q)+.75*exp(-q*q*260.)*step(.001,uB))*smoothstep(-26.,-9.,m.z); }",fragmentShader:`varying float vA; void main(){ gl_FragColor=vec4(${bd.toArray().map(g=>g.toFixed(5)).join()},vA); }`})),d=new He(new Bt(9,7.4),new $e({...h,vertexShader:"varying vec2 v; void main(){ v=uv*2.-1.; vec4 m=modelViewMatrix*vec4(0.,0.,0.,1.); m.xy+=position.xy; gl_Position=projectionMatrix*m; }",fragmentShader:"uniform float uGlow; varying vec2 v; void main(){ float r=length(v); vec3 c=mix(vec3(.10,.34,.44),vec3(.42,.30,.16),exp(-r*r*14.)); gl_FragColor=vec4(c,exp(-r*r*5.5)*.62*smoothstep(1.,.7,r)*uGlow); }"}));d.renderOrder=-1;for(let g of[d,v,p])g.frustumCulled=!1,t.add(g);function y(g,_,T,S,R=0){e.aspect=l.uAsp.value=g/_,e.fov=g/_>1.2?38:60,e.position.set(0,0,(g/_>2?11.4:12.6)-R),e.lookAt(0,.05,0),e.updateProjectionMatrix(),e.updateMatrixWorld(),l.uPx.value=T*_/956,t.rotation.set(.06,S,0),t.updateMatrixWorld()}return{scene:n,cam:e,mind:t,U:l,from:c,frame:y}}var Uy=n=>Math.min(1,Math.max(0,n)),Fy=(n,e,t)=>{let i=Uy((t-n)/(e-n));return i*i*(3-2*i)};function za(n,e){let t=new Ct(4,4,{samples:4,depthBuffer:!1}),i=new Oe,s={t:{value:t.texture},uBk:{value:0},uG:{value:0},uB:{value:0},uAs:{value:1},uHot:{value:e}},r=new En(new $e({uniforms:s,transparent:!0,depthTest:!1,depthWrite:!1,blending:Zt,blendSrc:bt,blendDst:Vn,vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`uniform sampler2D t; uniform float uBk,uG,uB,uAs; uniform vec3 uHot; varying vec2 v; float hh(float x){ return fract(sin(x*127.1)*43758.5453); } float n1(float x){ float i=floor(x),f=fract(x); return mix(hh(i),hh(i+1.),f*f*(3.-2.*f)); }
    void main(){ vec2 p=(v*2.-1.)*vec2(uAs,1.)-vec2(0.,-.012); float r=length(p),a=atan(p.y,p.x),end=1.-smoothstep(.55,1.,uB); vec3 c=texture2D(t,v).rgb,o=vec3(0.);
      if(uB<=0.){ float g=pow(uG,4.),dim=1.-smoothstep(.965,1.,uG)*.75; o=(mix(uHot,vec3(1.,.93,.84),g)*(exp(-r*mix(9.,26.,g))*.9*g+exp(-r*r*mix(900.,5000.,uG))*2.2*smoothstep(.35,.9,uG)))*dim; o+=vec3(1.,.9,.8)*exp(-abs(p.y)*340.)*exp(-abs(p.x)*5.)*g*dim*.9; }
      else { float R=2.7*pow(uB,.62),w=mix(.035,.22,uB),d=(r-R)/w,ring=exp(-d*d)*(d>0.?1.:1.)+.35*exp(-max(-d,0.)*.9)*step(d,0.)*step(uB,.6); float sp=.45+1.1*n1(a*7.+4.)*n1(a*19.+9.); 
        o+=mix(vec3(1.,.95,.88),vec3(.30,.72,.85),smoothstep(.0,.35,uB))*ring*sp*exp(-uB*6.5)*1.15; // the front
        o+=vec3(1.,.96,.9)*(exp(-uB*26.)*.75+exp(-uB*7.)*exp(-r*mix(2.2,7.,uB))*1.5); // the light of it
        float ray=pow(n1(a*11.+1.7),5.)+.7*pow(n1(a*31.+8.),7.); o+=mix(vec3(1.,.86,.7),vec3(.56,.86,.94),smoothstep(0.,.3,uB))*ray*exp(-r*1.5)*smoothstep(0.,.12,r)*exp(-uB*8.)*2.2; 
        // where the front passes, the picture splits a little into its colours
        vec2 q=normalize(p+1e-4)*.012*exp(-d*d*.5)*end/vec2(uAs,1.); c=vec3(texture2D(t,v+q).r,c.g,texture2D(t,v-q).b); }
      gl_FragColor=vec4(c+o*end+uBk*vec3(${[16,8,0].map(u=>((Kc>>u&255)/255).toFixed(5)).join()}),uBk); }`}));function a(u,h,f,{g:m,b:v,back:x,t:p,seats:d}){let y=u.getPixelRatio(),g=Math.round(h*y),_=Math.round(f*y);(t.width!==g||t.height!==_)&&t.setSize(g,_);let T=Math.pow(1-v,3);n.frame(h,f,y,v>0?-2.6*T:0,5.2*Math.pow(1-v,2.4)),v<=0&&d&&d();let S=n.U;S.uG.value=m,S.uB.value=v,S.uTi.value=p,S.uGlow.value=Fy(.05,.6,v),S.uHot.value.copy(e),s.uBk.value=x,s.uG.value=m,s.uB.value=v,s.uAs.value=h/f;let R=u.autoClear,C=u.getClearAlpha();u.getClearColor(i),u.setClearColor(0,0),u.setRenderTarget(t),u.clear(),u.render(n.scene,n.cam),u.setClearColor(i,C),u.setRenderTarget(null),u.autoClear=!1,r.render(u),u.autoClear=R}let o={t:{value:t.texture},uBk:{value:0},uA:{value:1},uAt:{value:new L(0,0,1)},uCh:{value:0}},l=new En(new $e({uniforms:o,transparent:!0,depthTest:!1,depthWrite:!1,blending:Zt,blendSrc:bt,blendDst:Vn,vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`uniform sampler2D t; uniform float uBk,uA,uCh; uniform vec3 uAt; varying vec2 v; vec3 g(vec2 p){ return p.x<0.||p.y<0.||p.x>1.||p.y>1.?vec3(0.):texture2D(t,p).rgb; } void main(){ vec2 p=uAt.z==1.&&uAt.x==0.&&uAt.y==0.?v:(v-.5-uAt.xy)/uAt.z+.5; vec3 c=g(p); if(uCh>0.){ vec2 q=(p-.5)*uCh; c=vec3(g(p+q).r,c.g,g(p-q).b); } gl_FragColor=vec4(c*uA+uBk*vec3(${[16,8,0].map(u=>((Kc>>u&255)/255).toFixed(5)).join()}),uBk); }`}));function c(u,h,f,{way:m,b:v,back:x,t:p,a:d=1,glow:y=1,spin:g=0,near:_=0,at:T=null,split:S=0,tint:R=e}){let C=u.getPixelRatio(),Y=Math.round(h*C),M=Math.round(f*C);(t.width!==Y||t.height!==M)&&t.setSize(Y,M),n.frame(h,f,C,g,_);let A=n.U;A.uWay.value=m,A.uG.value=1,A.uB.value=v,A.uTi.value=p,A.uGlow.value=y,A.uHot.value.copy(R),o.uBk.value=x,o.uA.value=d,o.uCh.value=S,T?o.uAt.value.set(T.x,T.y,T.k):o.uAt.value.set(0,0,1);let I=u.autoClear,Z=u.getClearAlpha();u.getClearColor(i),u.setClearColor(0,0),u.setRenderTarget(t),u.clear(),u.render(n.scene,n.cam),u.setClearColor(i,Z),u.setRenderTarget(null),u.autoClear=!1,l.render(u),u.autoClear=I,A.uWay.value=0}return{render:a,arrive:c}}var We={cuts:[.08,.28,.385,.465,.53,.58,.62],ink:.68,hold:.7,fall:.8,out:2.72,draw:1.78,form:2.8,burst:2.88,arrive:3.78,fade:2.78},Oa=19,Pd=6.5,Ny=5.5+(Oa-1)*Pd+9,Qi=n=>Math.min(1,Math.max(0,n)),Ts=(n,e,t)=>{let i=Qi((t-n)/(e-n));return i*i*(3-2*i)},Ld=n=>{let e=Qi((n-We.hold)/(We.out-We.hold));return Ny*(.13*e+.87*Math.pow(e,2.25))},Ba=Array.from({length:Oa},(n,e)=>{let t=We.hold,i=We.out;for(let s=0;s<24;s++){let r=(t+i)/2;Ld(r)<5.5+e*Pd?t=r:i=r}return t}),zy=329741,Jc=`float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
  float fb(vec2 p){ return .5*n(p)+.25*n(p*2.03+7.)+.125*n(p*4.1+13.)+.0625*n(p*8.3+29.); }`,ka=1,ft=()=>(ka=ka*16807%2147483647)/2147483647;function Cd(n){return[[-.1,.02,21],[.35,.1,-38],[-.45,-.15,64],[.1,-.35,6],[-.2,.42,-17],[.75,-.1,78],[.05,.05,-62]].map(([t,i,s],r)=>{let a=(s+(ft()-.5)*10)*Math.PI/180;return{x:t*n+(ft()-.5)*.12,y:i+(ft()-.5)*.1,a,dir:r%2?-1:1,w:r===0?1:.55+ft()*.35,t:We.cuts[r],slip:(r===0?.085:.03+ft()*.025)*(r%2?-1:1)}})}function Oy(n,e,t){let i=-Math.sin(e.a),s=Math.cos(e.a),r=[],a=o=>(o[0]-e.x)*i+(o[1]-e.y)*s;for(let{p:o,s:l}of n){let c=[],u=[];o.forEach((h,f)=>{let m=o[(f+1)%o.length],v=a(h),x=a(m);if((v>=0?c:u).push(h),v*x<0){let p=v/(v-x),d=[h[0]+(m[0]-h[0])*p,h[1]+(m[1]-h[1])*p];c.push(d),u.push(d)}}),[c,u].forEach((h,f)=>{if(h.length>2){let m=[...l];m[t]=f?-1:1,r.push({p:h,s:m})}})}return r}function Id({mind:n}){let e,t,i=!1,s=null,r=null,a=null,o=null;function l(){e||(t=document.createElement("canvas"),t.id="gate",document.body.append(t),e=new gs({canvas:t,antialias:!0,powerPreference:"high-performance"}),e.setClearColor(zy,1),e.autoClear=!1,s=u(),r=za(n,new L(1,.3,.08)),a=new Ct(4,4,{type:un,samples:4}),o=h())}let c={uT:{value:0},uMap:{value:null},uAsp:{value:1},uFall:{value:0},uInk:{value:0},uPx:{value:1},uShk:{value:new Je},uC:{value:Array.from({length:7},()=>new Je)},uD:{value:Array.from({length:7},()=>new Je)}};function u(){let I=new xn,Z=new Lt(58,1,.1,170),D={uT:c.uT,uZ:{value:0},uPx:c.uPx,uDawn:{value:0},uLit:{value:0},uHono:{value:Pa}},k=`uniform float uZ,uT,uDawn,uLit; ${Jc}
      float lit(float k){ float a=uLit-k*13.; return smoothstep(0.,1.5,a)*(1.35+3.2*exp(-max(a,0.)*.10)); } // the lanterns catch one after another, running ahead of you, and flare as they do
      vec3 light(vec3 c,vec3 w,vec3 nn){ // a lantern hangs every second gate, on alternate sides
        float k=floor(-w.z/13.+.5); vec3 s=vec3(mod(k,2.)<.5?-1.75:1.75,2.9,-k*13.+.9),v=s-w; float d2=dot(v,v),fl=(.86+.14*sin(uT*9.+k*4.))*lit(k); float lam=.35+.65*max(dot(nn,normalize(v)),0.);
        vec3 e=vec3(0.,2.6,-140.)-w; float back=pow(max(dot(nn,normalize(e)),0.),1.)*.5;
        return c*(vec3(.26,.33,.44)+vec3(1.9,.92,.42)*fl*lam*3.9/(1.+d2*.42)+vec3(.55,.85,1.)*back*(.5+uDawn)); }
      vec3 shine(vec3 w,vec3 nn,float gl){ vec3 e=normalize(cameraPosition-w),a=vec3(0.); float k0=floor(-w.z/13.+.5); for(int i=0;i<2;i++){ float k=k0+float(i)*sign(-w.z/13.+.5-k0-.5); vec3 v=vec3(mod(k,2.)<.5?-1.75:1.75,2.9,-k*13.+.9)-w; float d2=dot(v,v); a+=lit(k)*vec3(1.,.62,.32)*pow(max(dot(nn,normalize(normalize(v)+e)),0.),12.+70.*gl)*gl*2.6/(1.+d2*.3); }
        return a+vec3(.35,.62,.8)*pow(max(1.-dot(nn,e),0.),4.)*gl*(.10+.5*uDawn); }
      vec3 fog(vec3 c,vec3 w){ float d=uZ-w.z,f=1.-exp(-pow(max(d,0.)*.0165,1.35)); vec3 m=mix(vec3(.03,.05,.072),mix(vec3(.16,.26,.31),vec3(.62,.24,.10),uDawn),smoothstep(40.,110.,d)*exp(-pow((w.y-2.6)*.2,2.)-pow(w.x*.22,2.))*(.55+uDawn*.6)); return mix(c,m,f); }`,X=(H,K={})=>new $e({uniforms:D,side:it,...K,vertexShader:"varying vec3 vP,vW,vN; void main(){ vP=position; vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vP,vW,vN; ${k} void main(){ vec3 nn=normalize(vN)*(gl_FrontFacing?1.:-1.); ${H} }`}),ee=Ua(),Q=Oa,te=new ut,ae=ee.children[0].geometry,le=jr(ee.children.slice(1).map(H=>{H.updateMatrix();let K=(H.geometry.index?H.geometry.toNonIndexed():H.geometry.clone()).applyMatrix4(H.matrix);for(let $ of Object.keys(K.attributes))$!=="position"&&$!=="normal"&&K.deleteAttribute($);return K})),fe=(H,K,$,de)=>{let ce=new dr(H,K,$);for(let w=0;w<$;w++)ce.setMatrixAt(w,de(w));return ce.frustumCulled=!1,I.add(ce),ce},_e=H=>te.makeScale(1+.02*Math.sin(H*5),1+.03*Math.sin(H*3.1),1.15).setPosition(.06*Math.sin(H*2.3),0,-H*6.5),G=new $e({uniforms:D,vertexShader:"attribute vec4 g; varying vec4 vG; varying vec3 vP,vW,vN; varying float vI; void main(){ vP=position; vG=vec4(g.xy,g.z+instanceMatrix[3].z*.37,g.w); vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec4 vG; varying vec3 vP,vW,vN; ${k} ${La} void main(){ float b,gl; vec3 c=timber(vG,vP,b,gl),nn=normalize(vN); nn=bump(nn,vW,b,.016*smoothstep(38.,6.,uZ-vW.z));
        float under=mix(.45,1.,smoothstep(0.,.5,abs(vP.y-5.36)+step(5.4,vP.y))); c*=mix(1.,under,step(4.9,vP.y)); vec3 o=light(c*1.05,vW,nn); float m=max(o.r,max(o.g,o.b))+1e-4,t=1.-exp(-m*1.5); o*=t/m; o=mix(o,vec3(dot(o,vec3(.4,.45,.15))),.10)+o.r*o.r*vec3(.0,.10,.035); gl_FragColor=vec4(fog(o*.94+shine(vW,nn,gl)*.8,vW),1.); }`});fe(ae,G,Q,_e),fe(le,X("vec3 c=mix(vec3(.72,.62,.42),vec3(.80,.78,.72),step(.225,vP.z)); c*=.62+.55*fb(vP.xy*vec2(26.,9.)); gl_FragColor=vec4(fog(light(c,vW,nn),vW),1.);"),4,H=>_e(H*5+2));let z=new ai(.24,40,48);{let H=z.attributes.position;for(let K=0;K<H.count;K++){let $=H.getY(K)/.24,de=Math.abs($)>.86?.52/Math.max(Math.sqrt(1-$*$),.02):1+.022*Math.cos($*62);H.setXYZ(K,H.getX(K)*Math.min(de,1.4),H.getY(K)*1.4,H.getZ(K)*Math.min(de,1.4))}z.computeVertexNormals()}return fe(z,X("float y=vP.y/.336,k=floor(-vW.z/13.+.5),rib=.86+.14*cos(y*62.),face=abs(dot(nn,normalize(cameraPosition-vW))),fib=fb(vec2(atan(vP.x,vP.z)*9.,vP.y*60.)),fl=(.92+.08*sin(uT*9.+k*4.))*(.05+min(lit(k),2.4)); float core=exp(-pow((y+.18)*1.5,2.))*pow(face,1.3); vec3 c=mix(vec3(.92,.33,.09),vec3(1.7,1.12,.56),core)*rib*(.82+.36*fib)*fl; c=mix(c,vec3(.05,.035,.03)*(.6+face),step(.865,abs(y))); gl_FragColor=vec4(fog(c,vW),1.);"),Math.ceil(Oa/2),H=>te.identity().setPosition(H%2?1.75:-1.75,2.9,-H*13+.9)),fe(new Bt(30,190,1,1).rotateX(-Math.PI/2),X(`vec2 q=vW.xz*vec2(.95,.7); q.x+=.5*mod(floor(q.y),2.); vec2 f=abs(fract(q)-.5); float seam=smoothstep(.5,.44,max(f.x,f.y)),st=h(floor(q)),path=smoothstep(1.95,1.75,abs(vW.x)+.18*n(vW.xz*3.));
      vec3 stone=vec3(.25,.27,.3)*(.55+.6*st)*(.35+.65*seam)*(.7+.6*fb(vW.xz*6.)),grass=vec3(.028,.045,.04)*(.4+1.2*fb(vW.xz*vec2(5.,2.)));
      float k=floor(-vW.z/13.+.5); vec3 s=vec3(mod(k,2.)<.5?-1.75:1.75,0.,-k*13.+.9); float wet=exp(-pow((vW.x-s.x)*1.3,2.)-pow((vW.z-s.z)*.22,2.))*(.35+.65*fb(vW.xz*vec2(9.,2.)));
      vec3 c=light(mix(grass,stone,path),vW,vec3(0.,1.,0.))+vec3(1.,.42,.15)*wet*path*.5*lit(k); gl_FragColor=vec4(fog(c,vW),1.);`),1,()=>te.identity().setPosition(0,0,-75)),fe(new Xn(.32,.48,22,9),X("vec3 c=vec3(.05,.055,.06)*(.5+fb(vP.xy*vec2(9.,.6))); gl_FragColor=vec4(fog(light(c,vW,nn),vW),1.);"),90,H=>te.identity().setPosition((H%2?1:-1)*(4.4+ft()*9),10.5,-ft()*165+4)),((H,K,$,de)=>{let ce=new je,w=[],W=[];for(let N=0;N<H;N++)w.push(...K(N)),W.push(ft());ce.setAttribute("position",new Se(w,3)),ce.setAttribute("k",new Se(W,1));let F=new Ci(ce,new $e({uniforms:D,transparent:!0,depthWrite:!1,blending:cn,vertexShader:`attribute float k; uniform float uT,uPx,uDawn; varying float vK,vA; void main(){ vK=k; vec3 q=position; ${de} }`,fragmentShader:`uniform float uT; varying float vK,vA; void main(){ vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); if(r>1.)discard; ${$} }`}));F.frustumCulled=!1,I.add(F)})(260,()=>[(ft()-.5)*8,ft()*5.5,-ft()*118],"float a=vK*20.+uT*5.; vec2 e=mat2(cos(a),-sin(a),sin(a),cos(a))*p; if(abs(e.y)>.42*(1.-e.x*e.x))discard; gl_FragColor=vec4(.85,.12,.08,vA*.8);","q.y-=mod(uT*.7+k*5.,5.)-2.5; q.x+=sin(uT*1.6+k*30.)*.5; vec4 m=viewMatrix*vec4(q,1.); gl_Position=projectionMatrix*m; gl_PointSize=min(26.,uPx*62./-m.z); vA=smoothstep(.4,2.,-m.z)*exp(m.z*.03);"),{scene:I,cam:Z,V:D}}function h(){return new En(new $e({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},uV:{value:0},uT:c.uT,uAsp:c.uAsp,uDk:{value:0},uHit:{value:0}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`uniform sampler2D t; uniform float uV,uT,uAsp,uDk,uHit; varying vec2 v; ${Jc} void main(){ vec2 p=v-.5; float r=length(p*vec2(uAsp,1.)),j=h(gl_FragCoord.xy+fract(uT)*91.),am=uV*.34*smoothstep(.02,.75,r)+uHit*.16; vec3 c=vec3(0.),ws=vec3(0.);
      for(int i=0;i<14;i++){ float x=(float(i)+j)/14.; vec3 w=vec3(1.5-x*1.1,1.,.45+x*1.1); c+=min(texture2D(t,.5+p*(1.-am*x)).rgb,vec3(3.))*w; ws+=w; } c/=ws;
      float a=atan(p.y,p.x*uAsp)*46.,ln=pow(n(vec2(a,uT*17.)),7.)*pow(n(vec2(a*.31+9.,log(r+.02)*3.+uT*(7.+16.*uV))),2.); c+=vec3(1.,.62,.34)*ln*smoothstep(.12,.8,r)*uV*1.6;
      c*=1.-(.30+.35*uV)*smoothstep(.35,1.15,r); c=c*(1.+.35*uHit); gl_FragColor=vec4(c*(1.-uDk),1.); }`}))}function f(I,Z){let k=Z.reduce(Oy,[{p:[[-I*1.16,-1.16],[I*1.16,-1.16],[I*1.16,1.16],[-I*1.16,1.16]],s:[0,0,0,0,0,0,0]}]),X=[],ee=[],Q=[],te=[],ae=[],le=(z,B,H,K,$,de)=>{for(let ce=1;ce<z.length-1;ce++)for(let w of[z[0],z[ce],z[ce+1]])X.push(w[0],w[1],0),ee.push(B,H),Q.push(...K),te.push($[0],$[1],$[2],$[3]),ae.push($[4],$[5],$[6],de)};for(let{p:z,s:B}of k)le(z,z.reduce((H,K)=>H+K[0],0)/z.length,z.reduce((H,K)=>H+K[1],0)/z.length,[ft(),ft(),ft()],B,0);for(let z=0;z<230;z++){let B=Z[z%7],H=(ft()*2-1)*(I+.3),K=B.x+Math.cos(B.a)*H+(ft()-.5)*.1,$=B.y+Math.sin(B.a)*H+(ft()-.5)*.1,de=.012+Math.pow(ft(),3)*.06,ce=ft()*6;Math.abs(K)>I||Math.abs($)>1||le([0,2.1+ft(),4.2+ft()].map(w=>[K+Math.cos(ce+w)*de*(.6+ft()),$+Math.sin(ce+w)*de*(.6+ft())]),K,$,[ft(),ft(),ft()],[0,0,0,0,0,0,0],1)}let fe=new je,_e=(z,B,H)=>fe.setAttribute(z,new Se(B,H));_e("position",X,3),_e("c",ee,2),_e("k",Q,3),_e("sa",te,4),_e("sb",ae,4);let G=new He(fe,new $e({uniforms:c,side:it,depthTest:!0,vertexShader:`attribute vec2 c; attribute vec3 k; attribute vec4 sa,sb; uniform float uFall,uAsp,uT; uniform vec4 uShk,uC[7],uD[7]; varying vec2 vU,vP; varying float vL,vF,vS;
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
          gl_FragColor=vec4(c,1.); }`}));return G.frustumCulled=!1,G}let m="uniform vec4 uShk; vec2 shk(vec2 q){ float a=uShk.z; return mat2(cos(a),sin(a),-sin(a),cos(a))*q*uShk.w+uShk.xy; }";function v(I,Z){let D=[],k=[],X=[];Z.forEach((H,K)=>{let $=I*.95+.5,de=.2*H.w,ce=Math.cos(H.a),w=Math.sin(H.a);for(let[W,F]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])D.push(H.x+ce*$*W-w*de*F,H.y+w*$*W+ce*de*F,0),k.push(W*H.dir,F),X.push(H.t,K*7.7,$/de,H.w)});let ee=new je;ee.setAttribute("position",new Se(D,3)),ee.setAttribute("a",new Se(k,2)),ee.setAttribute("b",new Se(X,4));let Q={uniforms:c,transparent:!0,depthTest:!1,depthWrite:!1,side:it,blending:cn},te=new He(ee,new $e({...Q,vertexShader:`attribute vec2 a; attribute vec4 b; uniform float uAsp; varying vec2 vA; varying vec4 vB; ${m} void main(){ vA=a; vB=b; vec2 q=shk(position.xy); gl_Position=vec4(q.x/uAsp,q.y,0.,1.); }`,fragmentShader:`uniform float uT,uFall; varying vec2 vA; varying vec4 vB; ${Jc} void main(){ float t=uT-vB.x; if(t<0.||t>.24)discard; float x=vA.x*.5+.5,head=t/.05,tr=head-x; if(tr<0.)discard; float y=vA.y+.12*sin(x*3.1416)-.06;
        float lens=pow(max(sin(3.1416*pow(clamp(x,0.,1.),.8)),0.),.8)*mix(smoothstep(0.,.55,tr),1.,smoothstep(1.,1.6,head)),die=exp(-max(t-.04,0.)*19.),thin=.25+.75*die; float hair=fb(vec2(x*vB.z*.05+vB.y,y*34.)),core=exp(-pow(abs(y)/max(lens*.058*thin,.003),1.5)),halo=exp(-abs(y)*11./max(lens,.05))*.55,tip=exp(-tr*tr*260.)*exp(-y*y*900.)*step(head,1.2)*1.6;
        float brs=smoothstep(.52,.62,hair)*exp(-abs(y)*5.)*lens*step(y*(mod(vB.y,2.)<1.?1.:-1.),.12); vec3 c=vec3(1.,.97,.92)*(core*2.+tip)+vec3(1.,.10,.05)*(halo+brs*.9); gl_FragColor=vec4(c*die,1.); }`})),ae=322,le=[],fe=[],_e=[];for(let H=0;H<ae;H++){let K=Z[H%7],$=ft()*2-1,de=I*.95+.5,ce=Math.cos(K.a),w=Math.sin(K.a),W=K.dir*(.5+ft()*2.4),F=(ft()-.5)*1.5;le.push(K.x+ce*de*$,K.y+w*de*$,0),fe.push(ce*W-w*F,w*W+ce*F),_e.push(K.t+.05*($*K.dir*.5+.5),ft())}let G=new je;G.setAttribute("position",new Se(le,3)),G.setAttribute("v",new Se(fe,2)),G.setAttribute("z",new Se(_e,2));let z=new Ci(G,new $e({...Q,vertexShader:`attribute vec2 v,z; uniform float uT,uAsp,uPx; varying float vA,vH; ${m} void main(){ float t=uT-z.x,l=.16+.4*z.y; vA=t<0.||t>l?0.:1.-t/l; vH=vA; vec2 q=position.xy+v*(1.-exp(-t*7.))*.17; q.y-=t*t*1.1; q=shk(q); gl_Position=vec4(q.x/uAsp,q.y,0.,1.); gl_PointSize=vA<=0.?0.:uPx*(3.+9.*z.y*z.y*z.y+4.*vA); }`,fragmentShader:"varying float vA,vH; void main(){ if(vA<=0.)discard; vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); gl_FragColor=vec4(mix(vec3(1.,.22,.06),vec3(1.,.9,.75),vH*vH)*(exp(-r*7.)*1.7)*vA,1.); }"}));te.frustumCulled=z.frustumCulled=!1,te.renderOrder=5,z.renderOrder=6;let B=new pt;return B.add(te,z),B}function x(I){I.forEach((Z,D)=>{c.uC.value[D].set(Z.x,Z.y,Math.cos(Z.a),Math.sin(Z.a)),c.uD.value[D].set(0,0,Z.t,Z.slip)})}function p(){let I=n.from.array,Z=n.scene.children[0].children[1].geometry.attributes.seed.array,D=c.uAsp.value;for(let k=0;k<Z.length;k++){let X=Z[k]*977.3%1,ee=Z[k]*6283.1%6.2832,Q=2.2+3.4*Math.sqrt(X);I[k*3]=Math.cos(ee)*Q*Math.max(1,D*.75),I[k*3+1]=Math.sin(ee)*Q,I[k*3+2]=3*(X-.5)}n.from.needsUpdate=!0}function d(){if(l(),y(),i)return;ka=7;let I=Cd(c.uAsp.value);x(I);let Z=new xn;Z.add(f(c.uAsp.value,I),v(c.uAsp.value,I)),c.uMap.value=null,e.compile(Z,new oi),_=Z;let D=g;g={front:Z,flat:new oi,home:!0};for(let k of[.4,1.2,2.5,3.2])C(k),Y();g=D,e.clear()}function y(){let I=Math.min(devicePixelRatio||1,innerWidth>2e3?1:1.4);e.setPixelRatio(I),e.setSize(innerWidth,innerHeight,!1),a.setSize(Math.round(innerWidth*I),Math.round(innerHeight*I)),c.uAsp.value=innerWidth/innerHeight,c.uPx.value=I*innerHeight/956,s.cam.aspect=c.uAsp.value,s.cam.updateProjectionMatrix()}let g=null,_=null,T=[];function S(I,Z,D=!0){if(i)return;i=!0,l(),y(),ka=(Math.random()*1e9|0)+1,t.className="on",c.uT.value=0,c.uFall.value=0,c.uInk.value=0;let k=Cd(c.uAsp.value),X=new xn,ee=new oi;x(k),X.add(f(c.uAsp.value,k),v(c.uAsp.value,k));let Q=new kt(I);Q.colorSpace=Ot,Q.minFilter=Rt,Q.generateMipmaps=!1,Q.wrapS=Q.wrapT=Vr,Q.needsUpdate=!0,c.uMap.value=Q,g={front:X,flat:ee,tex:Q,done:Z,home:D,told:!1}}let R=()=>g.home?We.arrive:We.fade;function C(I){if(!g)return;c.uT.value=I;let{V:Z,cam:D}=s,k=Qi((I-We.hold)/(We.out-We.hold)),X=Math.max(0,I-We.fall);c.uFall.value=X;let ee=I-We.cuts[0];c.uInk.value=I>=We.fall+.012?0:I>=We.ink+.08?3:I>=We.ink+.04?2:I>=We.ink?1:ee>=.035&&ee<.07?2:0;let Q=0,te=0,ae=0,le=1;We.cuts.forEach(($,de)=>{let ce=I-$-.02;if(ce<0)return;let w=Math.exp(-ce*17)*(de?.55:1),W=de*2.4+1;Q+=Math.cos(W)*w*.03*Math.cos(ce*60),te+=Math.sin(W)*w*.03*Math.cos(ce*60),ae+=(de%2?-1:1)*w*.014*Math.cos(ce*48),le+=w*.035}),le+=.03*Qi(I/We.fall),c.uShk.value.set(Q,te,ae,le);let fe=Ld(I),_e=Math.pow(k,1.15),G=1-Ts(.1,.75,k),z=(I-We.hold)*13,B=Math.exp(-X*9)*(X>0?1:0),H=Ts(.72,1,k);D.position.set(.13*Math.sin(z*.5)*G,2.02+.075*Math.abs(Math.sin(z*.5))*G+.45*Ts(.2,.9,k),5.5-fe),D.up.set(0,1,0),D.lookAt(0,D.position.y+.35*(1-H),D.position.z-30),D.rotation.z+=.03*Math.sin(z*.5)*G+.1*Math.sin(k*5.6)*(1-H)*Ts(.15,.6,k),D.rotation.x+=Math.sin(I*83)*.012*B+.0035*_e*Math.sin(I*71)*(1-H),D.rotation.y+=Math.cos(I*67)*.012*B,D.fov=60+44*_e-10*B,D.updateProjectionMatrix(),Z.uZ.value=D.position.z,Z.uDawn.value=Ts(.35,.95,k),Z.uLit.value=4+34*Qi((I-We.fall)/.4)+150*Math.pow(Qi((I-We.fall-.1)/1.1),1.6);let K=o.material.uniforms;K.uV.value=_e,K.uHit.value=B,K.uDk.value=g.home?0:Ts(We.fade-.34,We.fade-.06,I)}function Y(){if(!g)return;let I=c.uT.value;e.setRenderTarget(null),e.clear(),I>=We.fall-.02&&I<We.out+.1&&(e.setRenderTarget(a),e.clear(),e.render(s.scene,s.cam),e.setRenderTarget(null),o.material.uniforms.t.value=a.texture,o.render(e)),e.clearDepth(),I<We.fall+1&&e.render(g.front,g.flat),g.home&&I>=We.draw&&r.render(e,innerWidth,innerHeight,{g:Qi((I-We.draw)/(We.form-We.draw)),b:Qi((I-We.burst)/(We.arrive-.04-We.burst)),back:Ts(We.out-.2,We.out,I),t:I,seats:p})}function M(I,Z,D){S(I,Z,D);let k=0;T.length=0;let X=ee=>{if(!g)return;k=k||ee,T.push(ee);let Q=(ee-k)/1e3;C(Math.min(Q,R())),Y(),!(Q>=R()&&(g.told||(g.told=!0,g.done()),Q>R()+.1))&&requestAnimationFrame(X)};requestAnimationFrame(X)}function A(){g&&(g.front.traverse(I=>{I.geometry?.dispose(),I.material?.dispose()}),g.tex.dispose(),g=null,i=!1,t.className="")}return{play:M,start:S,seek:C,draw:Y,clear:A,prepare:d,get busy(){return i},pace(){let I=T.slice(1).map((D,k)=>[D-T[k],(T[k]-T[0])/1e3]),Z=I.map(D=>D[0]).sort((D,k)=>D-k);return Z.length?`${Z.length} frames, middle ${Z[Z.length>>1].toFixed(1)}ms, slowest ${I.sort((D,k)=>k[0]-D[0]).slice(0,5).map(([D,k])=>`${D.toFixed(0)}ms at ${k.toFixed(2)}s`).join(", ")}`:"none"}}}var ge={still:.34,close:1.26,blade:1.56,hit:1.84,wide:1.84,shut:2.5,rise:2.3,form:3.42,burst:3.5,arrive:4.4},Tn=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Sn=(n,e,t)=>{let i=Tn((t-n)/(e-n));return i*i*(3-2*i)},ci=(n,e,t)=>n+(e-n)*t,ky=`float hh(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  float nn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y); }
  float ff(vec2 p){ return .5*nn(p)+.25*nn(p*2.03+7.)+.125*nn(p*4.1+13.)+.0625*nn(p*8.3+29.); }`;function Dd({scene:n,cam:e,renderer:t,ron:i,kat:s,lil:r,stars:a}){let o=-1,l=null,c=!1,u=!1,h=0,f=new L,m=new L,v=new L,x=new L,p=new L,d=11,y=()=>(d=d*16807%2147483647)/2147483647,g={t:{value:null},uT:{value:0},uPx:{value:new Me},uC:{value:new L},uF:{value:new L},uR:{value:new L},uU:{value:new L},uRon:{value:new L},uM:{value:new L},uDrain:{value:0},uWave:{value:-1},uSky:{value:0},uFig:{value:0},uGl:{value:new Je},uOut:{value:0},uZb:{value:new Je},uEm:{value:0},uAs:{value:1},uRg:{value:new Me},uSl:{value:new Je},uSp:{value:new Me}},_=new En(new $e({uniforms:g,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`uniform sampler2D t; uniform float uT,uDrain,uWave,uSky,uFig,uOut,uAs; uniform vec2 uPx; uniform vec3 uC,uF,uR,uU,uRon,uM; uniform vec4 uGl,uZb,uSl; uniform vec2 uRg,uSp; uniform float uEm; varying vec2 v; ${ky}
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
      c*=1.-uOut; if(uEm>0.){ float gp,mr=.1465*(1.-uEm*.93),md=moonAt(rd,mr,gp),m=smoothstep(mr+.0035,mr-.0035,md)*gp+.5*uEm*exp(-max(md-mr,0.)*13.); c+=mix(vec3(.58,.013,.010),vec3(1.4,.62,.36),pow(uEm,1.6))*m*uOut*(1.-smoothstep(.72,.95,uEm)); } gl_FragColor=vec4(c,s.a); }`})),T=new ba(1,1);{let w=T.attributes.position;for(let W=0;W<w.count;W++){let F=w.getX(W),N=w.getY(W),P=w.getZ(W),q=.62+.5*Math.abs(Math.sin(F*3.1+N*5.3)*Math.cos(P*4.7-F*2.2));w.setXYZ(W,F*q*1.25,N*q*.72,P*q)}}T.computeVertexNormals();let S=120,R=new dr(T,ht({side:it,vertexShader:"varying vec3 vN,vW; void main(){ vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:"varying vec3 vN,vW; void main(){ vec3 n=normalize(vN); float l=max(dot(n,normalize(uMoon+vec3(.2,.5,0.))),0.); gl_FragColor=vec4(vec3(.016,.020,.025)+vec3(.55,.62,.66)*pow(l,2.2)*.5*(.6+.8*n2(vW.xy*9.)),1.); }"}),S);R.frustumCulled=!1,R.visible=!1,n.add(R);let C=Array.from({length:S},(w,W)=>{let F=y()*6.283,N=1.3+Math.pow(y(),.7)*11;return{x:Math.cos(F)*N,z:Math.sin(F)*N,s:(.03+Math.pow(y(),3.2)*.3)*(N>3?1:.55),v:.35+y()*.9,d:y()*.75,r:[y()*6,y()*6,y()*6],w:(y()-.5)*1.8}}),Y=new ut,M=new _t,A=new ri,I=Rd(),Z=r.geometry.attributes.aO.array,D=Z.length/4,k=r.material.uniforms.uW.value,X=new ut,ee=Array.from({length:Ss},()=>[y()*6.283,y()*.2]),Q=za(I,new L(1,.17,.06));function te(){X.copy(I.mind.matrixWorld).invert();let w=I.from.array,W=I.cam.matrixWorld.elements,F=Math.tan(I.cam.fov*Math.PI/360),N=I.cam.position.z;for(let P=0;P<Ss;P++){let q=P*7%D,j=Z[q*4],b=Z[q*4+1],E=((j-e.position.x+k*.5)%k+k)%k-k*.5+e.position.x;x.set(E+Math.cos(ee[P][0])*ee[P][1],Ln(E,b)+Z[q*4+2]-.05+Math.sin(ee[P][0])*ee[P][1]*.6,b);let V=Tn((e.position.z-b)*.45+2.2,2.2,7);x.project(e),p.set(x.x*F*I.cam.aspect*V,x.y*F*V,-V).applyMatrix4(I.cam.matrixWorld).applyMatrix4(X),x.z>1&&p.set(0,-30,0),w[P*3]=p.x,w[P*3+1]=p.y,w[P*3+2]=p.z}I.from.needsUpdate=!0}let ae=new L,le=1.35;function fe(){if(o<0)return;g.uRon.value.copy(i.position),g.uM.value.copy(Ee.uMoon.value);let w=e.aspect<1;if(o>=ge.still&&o<ge.close||o>=ge.blade&&o<ge.hit){let W=Math.min(1.5,(o-ge.still)/(ge.close-ge.still)),F=ci(w?7.8:6.9,w?6.3:5.1,W)+9*Math.exp(-(o-ge.still)*13);if(ae.copy(i.position),ae.y+=1.42*le,e.position.copy(ae).addScaledVector(Ee.uMoon.value,-F),e.position.x+=ci(-1.25,-.75,W)*(w?.3:1),e.position.y=Math.max(e.position.y,Ln(e.position.x,e.position.z)+.55),x.copy(ae),x.x+=w?0:ci(-1.05,-.6,W),x.y+=ci(.42,.32,W)+(w?.5:0),e.up.set(0,1,0),e.lookAt(x),e.rotation.z+=ci(-.05,0,W),o>=ge.blade){let N=Math.exp(-(o-ge.blade)*9)*.03;e.rotation.x+=Math.sin(o*131)*N,e.rotation.y+=Math.cos(o*97)*N}e.fov=40,e.updateProjectionMatrix(),Ee.uZoom.value=1}else if(o>=ge.close&&o<ge.blade){let W=(o-ge.close)/(ge.blade-ge.close);s.updateMatrixWorld(),x.set(0,ci(-.1,-.16,W),0).applyMatrix4(s.matrixWorld),p.set(.52,-.1,.62).applyMatrix4(s.matrixWorld).sub(x).normalize(),e.position.copy(x).addScaledVector(p,ci(.62,.52,W)),e.lookAt(x),e.rotation.z+=.55,e.fov=w?52:34,e.updateProjectionMatrix(),Ee.uZoom.value=1}else if(o<ge.still){let W=Math.pow(Tn((o-.1)/(ge.still-.1)),2.6);x.copy(i.position),x.y+=1.5,p.copy(x).sub(e.position);let F=w?49:45;e.rotation.y+=(Math.atan2(-p.x,-p.z)-e.rotation.y)*W,e.rotation.x+=(Math.atan2(p.y,Math.hypot(p.x,p.z))-e.rotation.x)*W,e.fov=ci(F,13,W),e.updateProjectionMatrix(),Ee.uZoom.value=Sn(0,.22,o)}else{let W=Sn(ge.wide,ge.form,o);e.position.y+=.16*W,Ee.uZoom.value=1;let F=Sn(ge.shut-.15,ge.form-.25,o);F>0&&(p.copy(Ee.uMoon.value),e.rotation.y+=(Math.atan2(-p.x,-p.z)-e.rotation.y)*F,e.rotation.x+=(Math.atan2(p.y,Math.hypot(p.x,p.z))-e.rotation.x)*F);let N=w?49:45;e.fov=N+16*Math.exp(-Math.max(o-ge.wide,0)*7)-17*Math.pow(Tn((o-ge.shut)/(ge.form-ge.shut)),2.2),e.updateProjectionMatrix();let P=.034*Math.exp(-Math.max(o-ge.wide,0)*4.5)+.006*Math.pow(Tn((o-ge.rise)/(ge.form-ge.rise)),3);e.rotation.x+=Math.sin(o*71)*P,e.rotation.y+=Math.cos(o*57)*P}}let _e=[];function G(w){o<0||(!u&&o<ge.arrive&&_e.push(performance.now()),u||(o=Math.min(ge.arrive,o+w)),z(),o>=ge.arrive&&!c&&(c=!0,l?.()))}function z(){Ee.uCalm.value=o<ge.still?Sn(0,.22,o):o<ge.close?ci(.6,-1.1,Sn(ge.still,ge.still+.7,o)):o<ge.wide?1:o<ge.shut?-1.3*(1-Sn(ge.wide+.4,ge.shut,o)):Sn(ge.shut,ge.shut+.2,o);let w=Ee.uBlast.value[0];if(o>=ge.wide&&o<ge.rise?(Ee.uBlastOn.value=1,w.set(i.position.x,i.position.z,Ee.uTime.value-(o-ge.wide)-.25,1.5)):(w.w=0,Ee.uBlastOn.value=0),R.visible=o>=ge.still&&o<ge.close||o>=ge.blade&&o<ge.hit,a.visible=o<ge.still,R.visible){let W=o-ge.still;C.forEach((F,N)=>{let P=Math.max(0,W+.55-F.d),q=i.position.x+F.x,j=i.position.z+F.z;M.setFromEuler(A.set(F.r[0]+F.w*P,F.r[1]+F.w*.7*P,F.r[2])),Y.compose(x.set(q,Ln(q,j)-.2+F.v*(1-Math.exp(-P*1.7))*3.3,j),M,p.setScalar(P>0?F.s:0)),R.setMatrixAt(N,Y)}),R.instanceMatrix.needsUpdate=!0}}function B(w,W){g.t.value=w.texture,g.uT.value=Ee.uTime.value,g.uPx.value.set(1/w.height*w.height/w.width,1/w.height).multiplyScalar(w.height/1080*1),g.uAs.value=e.aspect;let F=Math.tan(e.fov*Math.PI/360);e.updateMatrixWorld(),e.matrixWorld.extractBasis(m,v,f),g.uC.value.copy(e.position),g.uF.value.copy(f).negate(),g.uR.value.copy(m).multiplyScalar(F*e.aspect),g.uU.value.copy(v).multiplyScalar(F),g.uDrain.value=o<ge.still?Sn(.05,ge.still,o)*.75:1,g.uFig.value=o>=ge.still&&o<ge.close||o>=ge.blade&&o<ge.hit?Sn(ge.still,ge.still+.35,o):0;let N=o-ge.wide,P=ge.shut-ge.wide,q=Tn((o-ge.rise)/(ge.form-ge.rise));g.uWave.value=N<0?-1:.6+64*Math.pow(Tn(N/P),1.55),g.uSky.value=N<0?0:Math.pow(Tn(N/P),1.25),g.uOut.value=Sn(.5,.92,q),g.uEm.value=Math.pow(q,1.9);{let b=o<ge.still?Math.pow(Tn((o-.08)/(ge.still-.08)),2)*.46:o<ge.still+.3?.34*Math.exp(-(o-ge.still)*15):N>=0&&o<ge.rise?.34*Math.exp(-N*9):.2*Math.pow(q,2.5);x.copy(i.position),x.y+=1.6,o>=ge.rise&&x.copy(Ee.uMoon.value).multiplyScalar(200).add(e.position),x.project(e),g.uZb.value.set(x.x*.5+.5,x.y*.5+.5,b,0)}g.uRg.value.set(N<0?0:2.3*Math.pow(N,.8),N<0?0:.055*Math.exp(-N*3.6));let j=o-ge.blade;if(g.uSl.value.set(.04,j<0||N>.3?0:N<0?j>.16&&j<.2?1:.35:.8*Math.exp(-N*18),j<0?0:Tn(j/.05)*1.4,j<.05||N>=0?0:.006+.022*Math.pow((j-.05)/(ge.wide-ge.blade),.5)),g.uSp.value.set(N<0?0:(.05+.17*(1-Math.exp(-N*3)))*(1-Sn(.45,.85,q)),N<0?0:(.018+.035*(1-Math.exp(-N*3)))*(1-Sn(.45,.85,q))),o>=ge.close&&o<ge.blade){let b=(o-ge.close)/(ge.blade-ge.close);x.set(.012,ci(-.02,-.42,b*b*(3-2*b)),0).applyMatrix4(s.matrixWorld).project(e),g.uGl.value.set(x.x*.5+.5,x.y*.5+.5,Math.sin(Math.PI*Tn(b*1.05)),0)}else g.uGl.value.z=0;t.setRenderTarget(W),_.render(t)}function H(w,W){h=o>=ge.arrive?h+1:0,!(o<ge.rise)&&Q.render(t,w,W,{g:Tn((o-ge.rise)/(ge.form-ge.rise)),b:Tn((o-ge.burst)/(ge.arrive-.04-ge.burst)),back:Sn(ge.form-.32,ge.form-.02,o),t:o,seats:te})}function K(w,W){if(!(o>=0)){for(let F of[.2,.8,1.4,1.7,2.1,3.2,3.9])$(F),w(0),W();ce(),u=!1,w(0),W()}}function $(w){u=!0,o<0&&(c=!0),o=w,z()}let de=()=>{let w=o-ge.blade;return w<0||o>=ge.hit?0:w<.05?6:w<.11?5:w<.16?6:w<.2?0:2};function ce(){o=-1,Ee.uCalm.value=0,Ee.uBlast.value[0].w=0,Ee.uBlastOn.value=0,R.visible=!1,a.visible=!0,g.uWave.value=-1}return{X:ge,camera:fe,tick:G,render:B,clear:ce,prepare:K,top:H,impact:de,stones:R,mind:I,birth:Q,play(w){l=w,c=!1,u=!1,_e.length=0,o=0},pace(){let w=_e.slice(1).map((F,N)=>[F-_e[N],(_e[N]-_e[0])/1e3]),W=w.map(F=>F[0]).sort((F,N)=>F-N);return W.length?`${W.length} frames, middle ${W[W.length>>1].toFixed(1)}ms, slowest ${w.sort((F,N)=>N[0]-F[0]).slice(0,5).map(([F,N])=>`${F.toFixed(0)}ms at ${N.toFixed(2)}s`).join(", ")}`:"none"},seek:$,free(){u=!1},get t(){return o},get active(){return o>=0},get rest(){return!u&&c&&o>=ge.arrive&&h>1}}}var ui=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),st=(n,e,t)=>{let i=ui((t-n)/(e-n));return i*i*(3-2*i)},xt=(n,e,t)=>n+(e-n)*t,Mt=(n,e,t)=>ui((t-n)/(e-n)),no=(n,e=3)=>1-Math.pow(1-ui(n),e),dn=(n,e)=>n<0?0:Math.exp(-n*e),Ha=(n,e=12)=>Math.floor(n*e+1e-4)/e,es=n=>()=>(n=n*16807%2147483647)/2147483647,jc=`float hh(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  float nn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y); }
  float ff(vec2 p){ return .5*nn(p)+.25*nn(p*2.03+7.)+.125*nn(p*4.1+13.)+.0625*nn(p*8.3+29.); }`,By="varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",Mr=(n,e,t={})=>new En(new $e({uniforms:n,depthTest:!1,depthWrite:!1,vertexShader:By,fragmentShader:`varying vec2 v; ${jc} ${e}`,...t}));function Qc(n,e){let t=-1,i=null,s=!1,r=!1,a=0,o=[],l=()=>{n.world?.(t)};return{X:n.X,get t(){return t},get active(){return t>=0},get solo(){return t>=0&&!!n.solo?.(t)},get rest(){return!r&&s&&t>=n.X.arrive&&a>1},free(){r=!1},camera(){t>=0&&n.camera(t)},tick(c){t<0||(!r&&t<n.X.arrive&&o.push(performance.now()),r||(t=Math.min(n.X.arrive,t+c)),l(),t>=n.X.arrive&&!s&&(s=!0,i?.()))},render(c,u){n.paint(c,u,t)},top(c,u){a=t>=n.X.arrive?a+1:0,n.over(c,u,t)},impact:()=>n.impact?.(t)??0,play(c){i=c,s=!1,r=!1,o.length=0,t=0},seek(c){r=!0,t<0&&(s=!0),t=c,l()},clear(){t=-1,n.reset?.()},prepare(c,u){if(!(t>=0)){for(let h of n.tests)this.seek(h),c(0),u();this.clear(),r=!1,c(0),u()}},pace(){let c=o.slice(1).map((h,f)=>[h-o[f],(o[f]-o[0])/1e3]),u=c.map(h=>h[0]).sort((h,f)=>h-f);return u.length?`${u.length} frames, middle ${u[u.length>>1].toFixed(1)}ms, slowest ${c.sort((h,f)=>f[0]-h[0]).slice(0,5).map(([h,f])=>`${h.toFixed(0)}ms at ${f.toFixed(2)}s`).join(", ")}`:"none"}}}var eu=2600;function Ud(){let n=new Gt;n.setAttribute("position",new Se([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]);let e=new gt(new Float32Array(eu*4),4),t=new gt(new Float32Array(eu*4),4);e.setUsage(zc),t.setUsage(zc),n.setAttribute("a",e),n.setAttribute("b",t);let i={uAs:{value:1}},s=new He(n,new $e({uniforms:i,transparent:!0,depthTest:!1,depthWrite:!1,blending:Zt,blendEquation:Ko,blendSrc:bt,blendDst:bt,vertexShader:"attribute vec4 a,b; uniform float uAs; varying vec2 vP; varying vec4 vA,vB; void main(){ vA=a; vB=b; float w=max(b.x,b.y)*13.+.02; vec2 d=a.zw-a.xy; float l=max(length(d),1e-5); d/=l; vP=mix(a.xy,a.zw,position.x*.5+.5)+d*position.x*w+vec2(-d.y,d.x)*position.y*w; gl_Position=vec4(vP.x/uAs,vP.y,0.,1.); }",fragmentShader:"varying vec2 vP; varying vec4 vA,vB; void main(){ vec2 d=vA.zw-vA.xy,q=vP-vA.xy; float k=clamp(dot(q,d)/max(dot(d,d),1e-9),0.,1.),r=length(q-d*k),w=mix(vB.x,vB.y,k); float x=r/max(w,1e-5); gl_FragColor=vec4(smoothstep(1.,.72,x)*vB.z,exp(-x*.62)*vB.z,exp(-x*.23)*vB.z*smoothstep(13.,8.,x),1.); }"}));s.frustumCulled=!1;let r=new xn;r.add(s);let a=new oi,o=new Ct(4,4,{type:un,depthBuffer:!1}),l=0,c=new Oe,u=(x,p,d,y,g,_,T)=>{l>=eu||(e.array.set([x,p,d,y],l*4),t.array.set([g,_,T,0],l*4),l++)};function h(x,p=1){for(let d=0;d<x.length-1;d++)u(x[d][0],x[d][1],x[d+1][0],x[d+1][1],x[d][2],x[d+1][2],p)}function f(x,p,{w:d=.006,p:y=1,rough:g=.17,seed:_=1,forks:T=5,deep:S=2,keep:R=1,steps:C=5,upto:Y=1}={}){let M=es((_*7919+13)%2147483646+1);M(),M();let A=[x,p],I=Math.hypot(p[0]-x[0],p[1]-x[1]),Z=g;for(let k=0;k<C;k++){let X=[A[0]];for(let ee=0;ee<A.length-1;ee++){let[Q,te]=A[ee],[ae,le]=A[ee+1],fe=Math.hypot(ae-Q,le-te)||1e-6,_e=.35+M()*.3,G=(M()*2-1)*Z*I;X.push([Q+(ae-Q)*_e-(le-te)/fe*G,te+(le-te)*_e+(ae-Q)/fe*G],A[ee+1])}A=X,Z*=.52}let D=Math.max(2,Math.ceil(A.length*Y));if(h(A.slice(0,D).map(([k,X],ee)=>[k,X,d*(1-(1-R)*ee/(A.length-1))*(.75+.5*M())]),y),S>0)for(let k=0;k<T;k++){let X=2+(M()*(A.length-5)|0);if(X>=D)continue;let[ee,Q]=A[X],te=Math.atan2(p[1]-x[1],p[0]-x[0])+(M()<.5?-1:1)*(.35+M()*.75),ae=I*(.1+.3*M()*M())*(S>1?1:.8);f([ee,Q],[ee+Math.cos(te)*ae,Q+Math.sin(te)*ae],{w:d*(.3+.28*M()),p:y*.8,rough:g*1.15,seed:_*31+k*17+S,forks:3,deep:S-1,keep:0,steps:C-1})}}function m(){l=0}function v(x,p,d){let y=x.getPixelRatio(),g=Math.round(p*y),_=Math.round(d*y);(o.width!==g||o.height!==_)&&o.setSize(g,_),i.uAs.value=p/d,n.instanceCount=l,e.needsUpdate=t.needsUpdate=!0;let T=x.autoClear,S=x.getClearAlpha();return x.getClearColor(c),x.setClearColor(0,0),x.setRenderTarget(o),x.clear(),x.autoClear=!1,l&&x.render(r,a),x.autoClear=T,x.setClearColor(c,S),o.texture}return{begin:m,bolt:f,path:h,seg:u,render:v,tex:o.texture,get n(){return l}}}var Va="vec3 bolt(vec3 b,vec3 c){ return vec3(1.,.985,1.)*b.r*3.2+mix(c,vec3(1.),.45)*b.g*1.5+c*b.b*.55; }";var we={hush:.86,strike:1.74,wide:1.94,climb:2.42,ride:3.34,core:4.2,arrive:5.2},Hy=new L(.32,.62,1);function Fd({cam:n,renderer:e,kat:t,ron:i,stars:s,birth:r,bolts:a}){let o=new L,l=new L,c=new L,u=new L,h=new L,f=new L,m=new L,v=new _t,x=new ut,p={t:{value:null},tb:{value:a.tex},uT:{value:0},uAs:{value:1},uPx:{value:new Me},uF:{value:m},uR:{value:h},uU:{value:f},uDark:{value:0},uFl:{value:0},uFp:{value:new L},uRain:{value:new Me},uZ:{value:new L(.5,.5,0)},uRing:{value:new Me},uSh:{value:new L},uSun:{value:0},uInk:{value:0},uAlt:{value:new Je(1,0,1,0)}},d=Mr(p,`uniform sampler2D t,tb; uniform float uT,uAs,uDark,uFl,uSun,uInk; uniform vec2 uPx,uRain,uRing; uniform vec3 uF,uR,uU,uFp,uZ,uSh; uniform vec4 uAlt; ${Va}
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
      c+=bolt(bl,vec3(.24,.50,1.)); gl_FragColor=vec4(c*uAlt.z,s.a); }`),y={tb:p.tb,uT:p.uT,uAs:p.uAs,uK:{value:0},uIn:{value:0},uHit:{value:0},uSk:{value:new Me},uZz:{value:0}},g=Mr(y,`uniform sampler2D tb; uniform float uT,uAs,uK,uIn,uHit,uZz; uniform vec2 uSk; ${Va}
    void main(){ vec2 p=(v*2.-1.)*vec2(uAs,1.)+uSk; float r=length(p)+1e-4; vec2 n=p/r; float z=.42/r+uZz; vec2 tw=mat2(cos(z*.35),sin(z*.35),-sin(z*.35),cos(z*.35))*n;
      float f1=ff(tw*1.7+vec2(z*.9,z*.55)),f2=ff(tw*4.2+vec2(z*2.1,-z*1.3)+f1*2.),m=smoothstep(.25,.75,f1*.65+f2*.45),fl=.55+.45*sin(uT*61.)*sin(uT*37.+1.);
      vec3 c=mix(vec3(.004,.007,.018),vec3(.016,.036,.092),m*m)*(.5+.8*smoothstep(1.6,.2,r)); c+=vec3(.07,.17,.50)*pow(m,4.)*(.25+1.2*fl)*exp(-r*1.3)*1.3; c+=vec3(.30,.55,1.)*exp(-r*mix(16.,3.4,uK))*(.25+1.3*uK*uK)*(.8+.3*fl); c*=smoothstep(0.,.05,r)*.5+.5;
      vec2 o=-(v-.5)*.075; float j=hh(v*811.+uT); vec3 b=vec3(0.); for(int i=0;i<6;i++)b+=texture2D(tb,v+o*(float(i)+j)/6.*r*.7).rgb; b=vec3(texture2D(tb,v).rg,b.b/6.); c+=bolt(b,vec3(.24,.50,1.)); c+=mix(vec3(.05,.17,.85),vec3(.85,.94,1.),exp(-r*2.6))*uHit*(.22+1.25*exp(-r*1.7)); gl_FragColor=vec4(c*uIn,1.); }`,{blending:Hn,transparent:!0,blendSrc:bt,blendDst:bt}),_=Mr({tb:p.tb,uA:{value:0},uW:{value:0},uAs:p.uAs},`uniform sampler2D tb; uniform float uA,uW,uAs; ${Va} void main(){ vec2 p=(v*2.-1.)*vec2(uAs,1.); vec3 c=bolt(texture2D(tb,v).rgb,vec3(.24,.52,1.))*uA; c=1.-exp(-c*1.3); c+=mix(vec3(.05,.20,.85),vec3(.85,.94,1.),exp(-dot(p,p)*2.6))*uW*(.16+1.1*exp(-dot(p,p)*1.8)); gl_FragColor=vec4(c,0.); }`,{transparent:!0,blending:Zt,blendSrc:bt,blendDst:bt}),T=(w,W={})=>(o.copy(w).project(n),W.x=o.x*n.aspect,W.y=o.y,W.ok=o.z<1,W),S=w=>.72+.28*Math.sin(Ha(w,24)*157)*Math.sin(Ha(w,24)*71+2),R=(()=>{let w=t.matrixWorld.clone();t.updateMatrixWorld(!0);let W=t.matrixWorld.clone().invert(),F=new Wn;return t.traverse(N=>{if(!N.isMesh)return;N.geometry.computeBoundingBox();let P=N.geometry.boundingBox;Number.isFinite(P.max.y)&&P.max.x-P.min.x<.2&&P.max.y-P.min.y<1.2&&F.union(P.clone().applyMatrix4(N.matrixWorld.clone().premultiply(W)))}),[0,F.max.y-.012,0]})(),C=()=>{t.updateMatrixWorld(),c.set(...R).applyMatrix4(t.matrixWorld),u.set(0,-.5,0).applyMatrix4(t.matrixWorld)},Y=new L,M=new _t,A=()=>({p:new L,q:new _t,f:40}),I=A(),Z=A(),D=new _t,k=(w,W,F,N,P=0)=>{x.lookAt(w.p,l.set(W,F,N),f.set(0,1,0)),w.q.setFromRotationMatrix(x),P&&w.q.multiply(v.setFromAxisAngle(m.set(0,0,1),P))};function X(w,W){let F=Mt(we.hush-.3,we.strike,w);I.p.copy(c).add(o.set(xt(-.36,-.25,F),xt(-.5,-.44,F),xt(.6,.47,F))),k(I,c.x+.02,c.y+xt(-.02,.06,F),c.z,xt(-.21,-.13,F)),I.f=W?58:44}function ee(w,W){let F=Mt(we.wide,we.ride,w);Z.p.set(c.x-.62-.3*F,1.02,c.z+3.05+.5*F),k(Z,c.x-.3,2.2,c.z),Z.f=W?70:54}let Q=w=>w*w*w*(w*(w*6-15)+10);function te(w){C();let W=n.aspect<1;Y.copy(n.position),M.copy(n.quaternion);let F=n.fov;if(n.up.set(0,1,0),w<we.wide){X(w,W);let N=Q(Math.pow(Mt(.03,we.hush,w),1.12)),P=dn(w-we.strike,9);n.position.lerpVectors(Y,I.p,N),n.position.y-=.16*Math.sin(Math.PI*N)*(1-N),n.quaternion.copy(M).slerp(I.q,st(.04,.96,N)),n.fov=xt(F,I.f,N)+9*P,Ee.uZoom.value=st(0,.28,w)}else{X(we.strike,W),ee(w,W);let N=no(Mt(we.wide,we.wide+.46,w),3.4),P=Mt(we.climb,we.ride+.06,w),q=Q(ui(P*1.16)),j=Math.pow(P,2.5);if(n.position.lerpVectors(I.p,Z.p,N),n.quaternion.copy(I.q).slerp(Z.q,no(Mt(we.wide,we.wide+.34,w),2.4)),n.fov=xt(I.f+9,Z.f,N)+13*dn(w-we.wide,6),P>0){x.lookAt(o.set(0,0,0),l.set(0,1,-1e-4),f.set(0,0,1)),D.setFromRotationMatrix(x).multiply(v.setFromAxisAngle(m.set(0,0,1),.9*P*P));let b=st(0,.62,P);n.position.set(xt(Z.p.x,c.x-.34,b),Z.p.y+(c.y+.4-Z.p.y)*st(.05,.6,P)+36*j,xt(Z.p.z,c.z+.42,b)),n.quaternion.copy(Z.q).slerp(D,q),n.fov=Z.f+26*P*P}Ee.uZoom.value=1}n.updateProjectionMatrix()}function ae(w){s.visible=w<.3,Ee.uCalm.value=w<we.hush-.1?xt(0,-1.15,st(.04,.4,w)):w<we.wide?1:-1.3;let W=Ee.uBlast.value[0];w>=we.wide?(Ee.uBlastOn.value=1,W.set(c.x,c.z,Ee.uTime.value-(w-we.wide)*.55,2.1)):(W.w=0,Ee.uBlastOn.value=0)}function le(w,W,F){a.begin();let N=T(c),P=N.x,q=N.y,j=Math.floor(w*15),b=es(j*97+5),E=0;if(w<we.hush)E=(dn(w-.3,13)+.8*dn(w-.46,15))*.9,p.uFp.value.set(-.5,.62,-1),(w>.3&&w<.4||w>.46&&w<.54)&&a.bolt([-n.aspect*.62,1.3],[-n.aspect*.28,-.02],{w:.0032,p:.8,seed:5+(w>.43?3:0),forks:6});else if(w<we.strike){let V=Mt(we.hush,we.strike,w);E=.06+.34*V*V*S(w),p.uFp.value.set(.1,1.5,-.7);let ne=T(u,{}),ie=1+Math.floor(V*5);for(let be=0;be<ie;be++){let ye=b()*.9,Ce=Math.min(1.04,ye+.1+.22*b()),De=Pe=>[xt(ne.x,P,Pe)+(b()-.5)*.045,xt(ne.y,q,Pe)+(b()-.5)*.03];a.bolt(De(ye),De(Ce),{w:.0011+.001*V,p:.4+.6*V,rough:.2,seed:j*13+be,forks:4,deep:1,steps:5})}let re=Mt(we.strike-.3,we.strike-.02,w);re>0&&(a.bolt([P+.55,1.5],[P+.03,q+.06],{w:.0024,p:.3+.25*S(w),rough:.16,seed:77,forks:9,upto:no(re,1.4),keep:.4}),a.bolt([P,q],[P+.06+.05*b(),q+.1+.2*re],{w:.003,p:.8,seed:j,forks:2,deep:1,steps:4,keep:0}))}else if(w<we.wide){let V=w-we.strike;E=2*dn(V,4);let ne=Math.floor(V*24/2);a.bolt([P+.45,1.7],[P,q],{w:.026-.006*ne,p:1.25,rough:.15,seed:77+ne*5,forks:10,keep:.9}),a.bolt([P-.3,1.7],[P,q],{w:.009,p:1,rough:.2,seed:31+ne,forks:6});for(let ie=0;ie<7;ie++){let re=-1.57+(ie-3)*.55+b()*.3;a.bolt([P,q],[P+Math.cos(re)*(.5+.7*b()),q+Math.sin(re)*(.35+.5*b())],{w:.006,p:1,rough:.26,seed:j*7+ie,forks:3,deep:1,keep:0})}}else if(w<we.ride+.14){let V=w-we.wide,ne=V<.24||V>.29&&V<.42||V>.46;E=(ne?1.25:.3)*(.6+.4*dn(V,4)),p.uFp.value.set(c.x-n.position.x,4.2+30*Mt(we.climb,we.ride,w),c.z-n.position.z),ne&&G(w,xt(1.5,1,Mt(0,.4,V))),V<.16&&N.ok&&(a.bolt([P-.7,1.5],[P-.22,.35],{w:.006,p:.9,seed:205,forks:7}),a.bolt([P+1.2,1.5],[P+.9,.1],{w:.005,p:.8,seed:210,forks:7})),w>we.ride-.1&&z(w)}else w<we.core+.02?z(w):H(w);p.uFl.value=E,a.render(e,W,F)}let fe=new L,_e=(w,W)=>{let F=Math.sin(w*127.1+W*311.7)*43758.5453;return F-Math.floor(F)-.5};function G(w,W){let F=Math.tan(n.fov*Math.PI/360),N=Math.floor(w*14),P=1-st(we.ride-.06,we.ride+.12,w);n.updateMatrixWorld();for(let q=0;q<4;q++){let j=[],b=!q,E=b?.17:.32+.16*q,V=b?58:40,ne=null;for(let ie=0;ie<V;ie++){let re=ie/(V-1),be=74*Math.pow(re,1.75),ye=Math.min(1,be*(b?.9:.7))*(1+be*.035),Ce=q*2.1+be*.55+N*.7*q;fe.set(c.x+(_e(ie+q*71,3)*.75+_e(ie+q*31,N)*.3)*E*2.6*ye+(b?0:Math.cos(Ce)*E*ye),c.y+be,c.z+(_e(ie+q*53,9)*.75+_e(ie+q*17,N+5)*.3)*E*2.6*ye+(b?0:Math.sin(Ce)*E*ye)).applyMatrix4(n.matrixWorldInverse);let De=fe.toArray(),Pe=J=>{let me=-J[2];j.push([J[0]/me/F,J[1]/me/F,Math.min(.034,(b?.036*W:.0095)/me/F*.62+(b?.0022:8e-4))])};if(-De[2]>.16){if(ne&&-ne[2]<=.16){let J=(.16+ne[2])/(ne[2]-De[2]);Pe(ne.map((me,Re)=>me+(De[Re]-me)*J))}Pe(De)}else if(ne&&-ne[2]>.16){let J=(-.16-ne[2])/(De[2]-ne[2]);Pe(ne.map((me,Re)=>me+(De[Re]-me)*J)),j.length>1&&B(j.splice(0),(b?1.15:.75)*P,q*13+3,N)}ne=De}j.length>1&&B(j,(b?1.15:.75)*P,q*13+3,N)}}function z(w){let W=y.uZz.value,F=Math.floor(w*15);for(let N=0;N<9;N++){let P=es(N*71+9),q=N<3,j=N/9*6.283+P()*.5,b=[],E=!1;for(let V=0;V<40;V++){let ne=.24+Math.pow(V/39,1.8)*9,ie=Math.floor(W*2.2+ne*2.2),re=Math.sin(ie*127.1+N*311.7)*43758.5453,be=re-Math.floor(re),ye=Math.sin(ie*73.3+N*91.1+F*1.7)*23758.5,Ce=ye-Math.floor(ye),De=j+(be-.5)*1.1+(Ce-.5)*.22+ne*.1,Pe=(.36+.26*be)*(1-.55*Mt(we.core-.35,we.core,w));if(!q&&(ie+N*5)%9>5){b.length>1&&B(b.slice(),.8,N,F),b.length=0;continue}b.push([Math.cos(De)*Pe/ne,Math.sin(De)*Pe/ne,(q?.0062:.0026)/Math.max(ne,.62)*(ne>4?.5:1)])}b.length>1&&B(b,q?1.1:.8,N,F)}}function B(w,W,F,N){for(let P=0;P<w.length-1;P++){let[q,j,b]=w[P],[E,V,ne]=w[P+1];Math.hypot(q,j)>4||(Math.hypot(E-q,V-j)>.1?a.bolt([q,j],[E,V],{w:b,p:W,rough:.16,seed:F*91+P*7+N*3,forks:P%3?1:2,deep:1,steps:4,keep:ne/b}):a.seg(q,j,E,V,b,ne,W))}}function H(w){let W=w-we.core,F=Math.floor(w*18),N=es(F*131+7),P=n.aspect,q=1-Mt(.1,.72,W);if(W<.16)for(let b=0;b<7;b++){let E=b/7*6.283+N()*.6;a.bolt([Math.cos(E)*P*1.2,Math.sin(E)*1.3],[Math.cos(E)*.1,Math.sin(E)*.1],{w:.0085*(1-W*4),p:1.1,rough:.13,seed:F*5+b,forks:4,keep:.8})}let j=Math.round(9*q*q);for(let b=0;b<j;b++){let E=N()*6.283,V=E+(N()-.5)*2.2,ne=.12+.32*N(),ie=.16+.34*N();a.bolt([Math.cos(E)*ne*1.12,Math.sin(E)*ne],[Math.cos(V)*ie*1.12,Math.sin(V)*ie],{w:.0036*(.4+q),p:.35+.65*q,rough:.24,seed:F*11+b,forks:2,deep:1,steps:4})}}function K(w,W,F){let N=Math.tan(n.fov*Math.PI/360);n.updateMatrixWorld(),n.matrixWorld.extractBasis(h,f,m),m.negate(),h.multiplyScalar(N*n.aspect),f.multiplyScalar(N),p.t.value=w.texture,p.uT.value=F<we.hush||F>=we.wide?Ee.uTime.value:40+F*.6,p.uAs.value=n.aspect,p.uPx.value.set(1/w.width,1/w.height).multiplyScalar(w.height/1080),p.uSun.value=Ee.uSun.value,C();let P=F-we.strike,q=F-we.wide;y.uZz.value=15.4*Math.pow(Mt(we.ride-.16,we.core,F),1.25),le(F,innerWidth,innerHeight);let j=we.ride+.14,b=F>we.ride-.16&&F<j;if(F<j){let E=T(c),V=Mt(we.climb,we.ride,F),ne=st(.05,.5,V);p.uDark.value=st(.03,.46,F),p.uRain.value.set(F<we.wide?st(.18,.5,F)*(1-st(we.hush-.16,we.hush,F)):1.1*(1-st(.12,.5,V)),F<we.strike+.08?st(we.hush-.1,we.hush+.06,F):0),p.uAlt.value.set(n.position.y,st(.25,.55,V)*(1-.5*V),1-st(we.ride-.12,j,F),0);let ie=E.ok?E.x/n.aspect*.5+.5:.5,re=E.ok?E.y*.5+.5:.5;p.uZ.value.set(xt(ui(ie,-.5,1.5),.5,ne),xt(ui(re,-.5,1.5),.5,ne),F<we.hush?.16*Math.sin(Math.PI*Math.pow(Mt(.1,we.hush,F),1.4)):P>=0&&q<0?.16*dn(P,14):q>=0?.24*dn(q,9)+.3*Math.pow(V,1.6):0),p.uRing.value.set(q<0?0:2.4*Math.pow(q,.7),q<.04?0:.045*dn(q,4.5));let be=P<0?.0012*Mt(we.strike-.4,we.strike,F):q<0?.02*dn(P,8):.026*dn(q,5)+.006*V,ye=Ha(F,24);p.uInk.value=de(F),p.uSh.value.set(Math.sin(ye*311)*be,Math.cos(ye*257)*be,Math.sin(ye*190)*be*.8),e.setRenderTarget(W),d.render(e)}if(F>=we.ride-.16){let E=Mt(we.ride,we.core,F);y.uK.value=Math.pow(E,2.2),y.uIn.value=st(we.ride-.16,j,F)*(1-Mt(we.core,we.core+.3,F)),y.uHit.value=.9*Math.pow(Mt(we.core-.06,we.core,F),2)*(F<we.core?1:dn(F-we.core,26)),y.uSk.value.set(Math.sin(F*9)*.1*(1-E)*Mt(j,j+.3,F)+Math.sin(F*83)*.008,Math.cos(F*7)*.07*(1-E)*Mt(j,j+.3,F)+Math.cos(F*71)*.008),g.material.blending=b?Zt:Hn;let V=e.autoClear;e.setRenderTarget(W),e.autoClear=!b,g.render(e),e.autoClear=V}}function $(w,W,F){let N=F-we.core;if(N<0)return;let P=ui(N/(we.arrive-.06-we.core));if(r.arrive(e,w,W,{way:1,b:Math.min(1,.03+no(P,2.2)*.97),back:st(0,.3,N),t:F,glow:st(.05,.8,P),spin:-1.5*Math.pow(1-P,3),near:7.6*Math.pow(1-P,2.7),split:.03*dn(N,7),tint:Hy}),P<1){let q=_.material.uniforms;q.uA.value=.85*(1-st(.6,.98,P)),q.uW.value=.8*dn(N,24),e.autoClear=!1,_.render(e),e.autoClear=!0}}let de=w=>{let W=w-we.strike;return W<0||W>=.165?0:W<.05?1:W<.1?2:W<.132?1:3};return{X:we,solo:w=>w>=we.ride+.14,camera:te,world:ae,paint:K,over:$,reset:()=>{Ee.uCalm.value=0,Ee.uBlast.value[0].w=0,Ee.uBlastOn.value=0,s.visible=!0},tests:[.4,1.2,1.8,2.2,3,3.3,3.7,4.5]}}var As=14,wr=(n,e)=>{let t=0;for(;t<n.length-2&&n[t+1][0]<e;)t++;let[i,s]=n[t],[r,a]=n[t+1],o=(n[t-1]||n[t])[1],l=(n[t+2]||n[t+1])[1],c=Math.min(1,Math.max(0,(e-i)/(r-i))),u=(a-o)/2,h=(l-s)/2;return(2*c**3-3*c*c+1)*s+(c**3-2*c*c+c)*u+(-2*c**3+3*c*c)*a+(c**3-c*c)*h},tu=[[0,.012],[.025,.036],[.07,.061],[.14,.086],[.24,.104],[.36,.106],[.5,.09],[.64,.066],[.78,.042],[.9,.026],[.96,.019],[1,.002]],nu=[[0,.012],[.025,.036],[.07,.064],[.14,.096],[.24,.124],[.36,.132],[.5,.116],[.64,.088],[.78,.06],[.9,.047],[.96,.046],[1,.012]];function Vy(){let n=[],e=[],t=[],i=[],s=[],r=0,a=(f,m,v,x,p,d,y,g,_,T,S,R)=>(n.push(f,m,v),t.push(x,p,d,y),e.push(g,_),i.push(T,S,R),r++),o=(f,m,v)=>{let x=[];for(let p=0;p<=f;p++)for(let d=0;d<=m;d++)x.push(v(p/f,d/m));for(let p=0;p<f;p++)for(let d=0;d<m;d++){let y=x[p*(m+1)+d],g=x[(p+1)*(m+1)+d],_=x[(p+1)*(m+1)+d+1],T=x[p*(m+1)+d+1];s.push(y,g,_,y,_,T)}};o(72,36,(f,m)=>{let v=f**1.25,x=m*6.28318,p=wr(tu,v),d=wr(nu,v),y=Math.sin(x),g=Math.cos(x),_=g<0?.9:1,T=.004,S=(wr(tu,Math.min(1,v+T))-wr(tu,Math.max(0,v-T)))/(2*T),R=Math.hypot(y/p,g/d)||1;return a(y*p,g*d*_-.004*(1-v),v,0,x,0,0,0,0,y/p/R,g/d/R,-S*1.05)});let l=s.length;for(let f of[1,-1])o(12,10,(m,v)=>{let x=m*3.14159,p=v*6.28318,d=.0165,y=Math.cos(x),g=Math.sin(x)*Math.cos(p),_=Math.sin(x)*Math.sin(p);return a(f*(.049+d*y*.75),.02+d*g,.078+d*_,1,y,Math.hypot(g,_),0,0,0,f*y,g,_)});let c=s.length,u=(f,m,v,x,p,d,y,g,_,T,S,R)=>o(m,v,(C,Y)=>{let[M,A,I]=x(C),Z=p+(d-p)*C,D=y(C)*(1-.05*Math.abs(Math.sin(C*Math.PI*9)))*Y,k=Math.sin(Z)*D,X=Math.cos(Z)*D+_*Y*Y*y(C);return a(M+g[0]*k+(g[2]||0)*Y*Y*y(C),A+g[1]*k+(g[3]||0)*Y*Y*y(C),I+X,f,C,Y,R*Y*(.4+.6*Y),T,S,0,0,0)});for(let f of[1,-1])u(2,26,16,v=>[0,f*.036*(1-v*.2),.93],.04,.86,v=>.3+.46*Math.sin(Math.min(1,v*1.12)*1.5708)**1.5*(v>.9?1-(v-.9)*1.6:1),[f*Math.sin(.62)*.8,f*Math.cos(.62)],.16,Math.cos(.62),-f*Math.sin(.62),.105);for(let f of[1,-1])u(3,24,14,m=>[f*(.08+.01*m),-.046-.01*m,.205+.045*m],1.42,.34,m=>.3*(.72+.55*Math.sin((m*.8+.1)*Math.PI)),[f*.96,-.2,0,-.1],.34,.1,1,.06);for(let f of[1,-1])u(3,16,10,m=>[f*.046,-.088+.008*m,.5+.035*m],1.05,.22,m=>.19*(.7+.5*Math.sin((m*.8+.1)*Math.PI)),[f*.8,-.42],.3,.3,.9,.04);u(4,34,9,f=>[0,wr(nu,.34+.38*f)-.008,.34+.38*f],1.15,.55,f=>.185*(1-.55*f)*(.55+.45*Math.min(1,f*7)),[0,1],.42,1,0,.034),u(4,14,9,f=>[0,-wr(nu,.74+.07*f)*.9+.006,.74+.07*f],.95,.3,f=>.17*(1-.4*f),[0,-1],.34,1,0,.036);for(let f of[1,-1])for(let[m,v,x]of[[.02,-.018,.1],[.04,-.03,.065]])o(1,9,(p,d)=>a(f*(.026+.045*Math.sin(d*1.9)),v-d*.034+(p-.5)*.0062*(1-d*.8),m-.01+x*d,5,p,d,.012*d*d,f*.7,-.7,0,0,0));let h=new je;return h.setAttribute("position",new Se(n,3)),h.setAttribute("q",new Se(t,4)),h.setAttribute("f",new Se(e,2)),h.setAttribute("n",new Se(i,3)),h.setIndex(s),h.addGroup(0,c,0),h.addGroup(c,s.length-c,1),h}var Nd=`attribute vec4 q; attribute vec2 f; attribute vec3 n; uniform vec3 uS[${As}],uUp; uniform float uT,uL,uPh,uAmp; varying vec3 vW,vN,vP; varying vec4 vQ;
  vec3 at(float u){ float x=clamp(u/1.75,0.,.9999)*float(${As-1}); int i=int(x); float k=x-float(i); vec3 a=uS[max(i-1,0)],b=uS[i],c=uS[min(i+1,${As-1})],d=uS[min(i+2,${As-1})]; return .5*((2.*b)+(c-a)*k+(2.*a-5.*b+4.*c-d)*k*k+(3.*b-a-3.*c+d)*k*k*k); }
  float wav(float u){ float a=.012+.125*u*u; return uAmp*a*sin(u*4.4-uT*7.2+uPh)-uAmp*.012*sin(-uT*7.2+uPh); }
  void main(){ float u=position.z,lag=q.x>1.5?q.z:0.; vec3 c=at(u),T=normalize(at(u+.03)-at(u-.03+.0001)); vec3 R=normalize(cross(T,uUp)),U=cross(R,T); float wv=wav(u),dw=(wav(u+.01)-wav(u-.01))/.02; vec3 T2=normalize(T+R*dw),R2=normalize(cross(T2,U));
    vec2 o=position.xy; if(q.w>0.){ float s=uT*(q.x<2.5?6.4:4.6)+uPh; o+=f*q.w*(sin(q.z*5.2-s+q.y*2.4)+.45*sin(q.z*9.-s*1.7+q.y*5.)); if(q.x>2.5&&q.x<3.5){ float fl=.55*sin(uT*3.1+uPh+position.z*3.); o.y+=q.z*abs(position.x)*.55*fl; } }
    vW=c+(R*wv+R2*o.x+U*o.y)*uL; vN=normalize(R2*n.x+U*n.y+T2*n.z); vP=position; vQ=q; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,Od=`uniform vec3 uMoon,uSea,uLamp; uniform float uT,uKind,uA; varying vec3 vW,vN,vP; varying vec4 vQ; ${jc}
  vec3 tint(float u,float th){ float s=abs(sin(th*.5)); vec2 k=vec2(u*6.2+uKind*4.3,sin(th)*.9+uKind*7.); float n=nn(k*1.15)*.62+nn(k*2.9+4.)*.28+nn(k*7.)*.10; float top=smoothstep(.93,.60,s); vec3 W=vec3(.60,.62,.58),V=vec3(.50,.030,.012),K=vec3(.010,.012,.017); if(uKind<.5){ float p=smoothstep(.475,.50,n*(.72+.30*top))*top; p=max(p,smoothstep(.052,.044,length(vec2(u-.105,sin(th)*.085)))*step(s,.7)); p*=smoothstep(.02,.05,u)*smoothstep(.965,.94,u); return mix(W,V,p); } float n2=nn(k*1.5+vec2(11.,3.))*.65+nn(k*4.2+9.)*.35; vec3 c=mix(K,V*.92,smoothstep(.49,.51,n)*top); return mix(c,W*.86,smoothstep(.60,.62,n2)*smoothstep(.10,.2,u)); }
  vec3 air(vec3 c,float d){ return mix(uSea,c,exp(-d*.115)); }`,Gy=Od+`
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
    vec2 w=vW.xz*3.1; float ca=pow(max(1.-abs(nn(w+uT*.7)-nn(w*1.7-uT*.6))*2.2,0.),7.); o+=c*vec3(.55,.95,1.)*ca*wrap*.75; gl_FragColor=vec4(air(o,d),1.)*uA; }`,Wy=Od+`
  void main(){ vec3 V=normalize(cameraPosition-vW),N=normalize(cross(dFdx(vW),dFdy(vW))); float d=length(cameraPosition-vW),a=vQ.y,b=vQ.z; if(vQ.x>4.5){ vec3 c=mix(vec3(.50,.36,.20),vec3(.30,.05,.02),uKind)*(.5+.6*abs(dot(N,uMoon))); gl_FragColor=vec4(air(c,d),1.)*uA*smoothstep(1.,.7,b); return; }
    float nr=vQ.x<2.5?19.:vQ.x<3.5?15.:17.; float x=a*nr+.35*sin(b*4.+a*9.),fr=abs(fract(x)-.5)*2.,split=abs(fract(x+.5)-.5)*2.; float ray=smoothstep(.62,.98,fr)+.7*smoothstep(.80,1.,split)*smoothstep(.45,.7,b); float edge=smoothstep(1.,.90-.05*hh(vec2(floor(x),3.)),b)*smoothstep(0.,.02,a)*smoothstep(1.,.98,a);
    vec3 W=vec3(.62,.68,.68),R=vec3(.55,.040,.018),K=vec3(.012,.018,.026); float st=nn(vec2(a*3.+uKind*5.+vQ.x,b*1.6)); vec3 base=uKind<.5?mix(W,R,smoothstep(.40,.72,st)*smoothstep(1.05,.25,b)):mix(mix(K,R,smoothstep(.35,.62,st)),W*.8,smoothstep(.70,.95,b)*.5);
    float thru=.35+.95*pow(abs(dot(N,uMoon)),.8)+.5*pow(max(dot(-V,uMoon),0.),3.); vec3 c=base*(vec3(.12,.22,.25)+vec3(.95,1.02,1.)*thru); c+=vec3(.40,.80,.88)*pow(1.-abs(dot(N,V)),3.)*.40; c+=base*ray*.55*thru; 
    float al=(mix(.80,.26,smoothstep(.0,.85,b))+ray*mix(.35,.50,b))*edge; al=clamp(al,0.,.96)*uA; gl_FragColor=vec4(air(c,d)*al,al); }`,zd=null;function iu(n){zd||=Vy();let e={uS:{value:Array.from({length:As},()=>new L)},uUp:{value:new L(0,1,0)},uT:{value:0},uL:{value:1},uPh:{value:n*2.1},uAmp:{value:1},uMoon:{value:new L(0,1,0)},uSea:{value:new L(.004,.035,.05)},uLamp:{value:new L},uKind:{value:n},uA:{value:1}},t=new He(zd,[new $e({uniforms:e,vertexShader:Nd,fragmentShader:Gy,side:it}),new $e({uniforms:e,vertexShader:Nd,fragmentShader:Wy,side:it,transparent:!0,depthWrite:!1,blending:Zt,blendSrc:bt,blendDst:Vn})]);t.frustumCulled=!1,t.renderOrder=n;let i=new L,s=new L;function r(a,o,l,c,u,h){e.uL.value=c,e.uT.value=h,e.uUp.value.copy(u).normalize();let f=e.uS.value;a.getPointAt(0,i),a.getTangentAt(0,s);for(let m=0;m<As;m++){let v=o-m/(As-1)*1.75*c;v>=0?a.getPointAt(Math.min(1,v/l),f[m]):f[m].copy(i).addScaledVector(s,v)}}return{mesh:t,U:e,swim:r}}var Ge={flood:.12,still:3,drop:3.12,turn:3.46,under:4.18,pass:3.92,gather:5.72,arrive:7.85},qy=new L(.35,.95,1);function kd({cam:n,renderer:e,kat:t,ron:i,stars:s,birth:r,mind:a}){let o=new L,l=new L,c=new L,u=new L,h=new L,f=new _t,m=new _t,v=new ut,x=new L(0,1,0),p=new L(1,0,0),d=new L(0,0,1),y={t:{value:null},tk:{value:null},uT:{value:0},uAs:{value:1},uPx:{value:new Me},uC:{value:new L},uF:{value:h},uR:{value:c},uU:{value:u},uM:Ee.uMoon,cMoon:Ee.cMoon,cGlow:Ee.cGlow,uH:{value:-5},uK:{value:0},uDrop:{value:new Je(0,0,-1,0)},uDeep:{value:0},uGone:{value:0},uDay:Ee.uDay,uL:{value:x},uLa:{value:p},uLb:{value:d},uMo:{value:1},uSw:{value:1},uBub:{value:0},uKoi:{value:new L}},g=Mr(y,`uniform sampler2D t,tk; uniform float uT,uAs,uH,uK,uDeep,uGone,uDay,uMo,uSw,uBub; uniform vec2 uPx; uniform vec3 uC,uF,uR,uU,uM,uL,uLa,uLb,cMoon,cGlow,uKoi; uniform vec4 uDrop;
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
      float mm=exp(-abs(men)*260.); c+=(cGlow*.9+vec3(.10,.22,.24))*mm*step(-.2,men)*step(men,.2)*step(abs(uC.y-uH),.25); c=mix(c,vec3(.0016,.0040,.0080),uGone); gl_FragColor=vec4(c,men<0.?1.:s.a); }`),_=null,T=new Ct(4,4,{type:un,samples:4}),S=new Lt(47,1,.05,40),R=new xn,C=new Oe,Y=new L,M=new L,A=new L,I=5,Z=(N,P,q,j,b)=>Array.from({length:b},(E,V)=>{let ne=V/(b-1),ie=N+P*6.2832*ne,re=q+(j-q)*Math.pow(ne,.8);return[Math.cos(ie)*re,Math.sin(ie)*re,-I+.22*Math.sin(ie*1+1)]}),D=N=>{let P=new qn(N.map(V=>new L(...V)),!1,"centripetal");P.arcLengthDivisions=600;let q=P.getLength(),j=N[N.length-k],b=new L,E=0;for(let V=q;V>0;V-=.02)if(P.getPointAt(V/q,b).distanceTo(le.set(...j))<.04){E=V;break}return{c:P,L:q,s0:E}},k=10;function X(){let N=iu(0),P=iu(1);R.add(P.mesh,N.mesh),_={A:N,B:P,a:D([[-3.6,-1.5,-3.9],[-2.3,-1.02,-2.9],[-1.1,-.42,-2.12],[.1,.02,-1.98],[1.15,.3,-2.6],[1.85,.2,-3.6],...Z(-.05,.98,1.58,.98,10)]),b:D([[4.6,2.7,-8],[3,2.1,-7],[1,2.15,-6.1],[-.6,1.75,-5.5],[-1.45,.85,-5.1],...Z(3.0916,.98,1.58,.98,10)])}}function ee(N,P,q){let j=Mt(Ge.pass,Ge.gather+1.38,N),b=st(Ge.pass,Ge.pass+.22,N)*(1-st(Ge.gather+.92,Ge.gather+1.4,N));if(y.uKoi.value.z=b,b<=0)return;_||X(),(T.width!==P||T.height!==q)&&T.setSize(P,q),S.fov=n.fov,S.aspect=n.aspect,S.updateProjectionMatrix(),S.updateMatrixWorld();let E=Math.min(1,n.aspect/1.35),{A:V,B:ne,a:ie,b:re}=_,be=(J,me,Re,oe,ve,xe,Fe)=>{let Le=xt(oe,ve,st(.35,.8,Re))*E;J.c.getPointAt(Math.min(1,Math.max(0,me/J.L)),M),J.c.getTangentAt(Math.min(1,Math.max(0,me/J.L)),A);let Ue=st(.42,.66,Re);Y.set(0,1,-.12).lerp(le.set(-M.x,-M.y,0).normalize().multiplyScalar(-.45).add(fe),Ue),xe.swim(J.c,me,J.L,Le,Y,N*xt(.82,1.05,Re)+Fe),xe.U.uMoon.value.copy(_e.set(G.dot(Q),G.dot(te),-G.dot(ae))).lerp(le.set(-.2,.62,.62).normalize(),.62).normalize(),xe.U.uA.value=1};n.updateMatrixWorld(),n.matrixWorld.extractBasis(Q,te,ae),ae.negate();let ye=z(j),Ce=1.1+(ie.L-1.1)*ye,De=Ce<ie.s0?1.3+(re.s0-1.3)*Math.pow((Ce-1.1)/(ie.s0-1.1),.9):re.s0+(Ce-ie.s0)/(ie.L-ie.s0)*(re.L-re.s0);be(ie,Ce,ye,1.72,1.5,V,0),be(re,De,ye,1.45,1.42,ne,3);let Pe=e.getClearAlpha();e.getClearColor(C),e.setClearColor(0,0),e.setRenderTarget(T),e.clear(),e.render(R,S),e.setClearColor(C,Pe),y.tk.value=T.texture}let Q=new L,te=new L,ae=new L,le=new L,fe=new L(0,.1,.9),_e=new L,G=x,z=N=>.42*N+.58*Math.pow(N,1.7),B=!1;function H(){if(B)return;B=!0;let N=es(777),P=a.from.array;for(let q=0;q<Ss;q++){let j=N()*6.283,b=-7+17.5*Math.pow(N(),1.3),E=1.1+(12.6-b)*.42*(.15+Math.pow(N(),.55));P[q*3]=Math.cos(j)*E*1.35,P[q*3+1]=Math.sin(j)*E*.8,P[q*3+2]=b}a.from.needsUpdate=!0}let K=N=>{let q=Mt(Ge.flood,Ge.still,N);return N<Ge.flood?-5:xt(-.14,1.62,.3*q+.7*Math.pow(q,1.35)*(1.55-.55*q))},$=new L;function de(N){let P=n.aspect<1,q=n.fov;$.copy(n.position);let j=K(N),b=st(Ge.flood+.1,Ge.still-.1,N),E=.012*Math.sin(N*1.7);Ee.uZoom.value=st(0,.5,N);let V=Math.max(xt($.y,j+.62,b),j+.34),ne=xt($.z,5.75,b);if(f.copy(n.quaternion),N<Ge.turn)n.position.set($.x+E,V,ne),o.set($.x+.85*b,V+xt(1,.34,b),-20),v.lookAt(n.position,o,u.set(0,1,0)),m.setFromRotationMatrix(v),n.quaternion.slerp(m,b),n.fov=xt(q,P?54:47,b);else{let ie=Mt(Ge.turn,Ge.under,N),re=ie*ie*(3-2*ie),be=Math.max(0,N-Ge.turn-.22),ye=1.62+.62-1.05*re-1.5*Math.pow(be,1.25);n.position.set($.x+.02,ye,5.75-.5*re),o.set($.x+.85,n.position.y+xt(.34*1,0,re)*1,-20),v.lookAt(n.position,o,u.set(0,1,0)),m.setFromRotationMatrix(v),n.quaternion.copy(m),n.rotateZ(Math.PI*st(0,1,ie)),x.copy(Ee.uMoon.value),x.y+=1.25,x.normalize(),o.copy(n.position).add(x),v.lookAt(n.position,o,u.set(0,-1,0)),m.setFromRotationMatrix(v),p.set(1,0,0).applyQuaternion(m),d.set(0,1,0).applyQuaternion(m),n.quaternion.slerp(m,st(Ge.turn+.24,Ge.gather-.1,N)),n.fov=(P?54:47)+16*Math.sin(Math.PI*ie)*.8}n.updateProjectionMatrix()}function ce(N){s.visible=N<.5,Ee.uCalm.value=st(0,.5,N)}function w(N,P,q){let j=Math.tan(n.fov*Math.PI/360);n.updateMatrixWorld(),n.matrixWorld.extractBasis(c,u,h),h.negate(),c.multiplyScalar(j*n.aspect),u.multiplyScalar(j),y.uC.value.copy(n.position),y.t.value=N.texture,y.uT.value=q,y.uAs.value=n.aspect,y.uPx.value.set(1/N.width,1/N.height),y.uH.value=K(q),y.uK.value=xt(1,.1,st(Ge.still-.7,Ge.drop-.05,q))+.5*st(Ge.turn,Ge.under,q),y.uDrop.value.set(n.position.x+(q<Ge.turn,.15),5.75-2.5,q<Ge.drop?-1:q-Ge.drop,1),y.uDeep.value=Math.max(0,K(q)-n.position.y),ee(q,N.width,N.height),y.uSw.value=1-.8*st(Ge.gather+.1,Ge.gather+1.1,q),y.uBub.value=q<Ge.turn+.28?0:1-st(Ge.turn+.34,Ge.turn+.95,q),y.uMo.value=1-.9*st(Ge.gather+.75,Ge.gather+1.45,q),y.uGone.value=st(Ge.gather+1,Ge.gather+1.75,q),e.setRenderTarget(P),g.render(e)}function W(N,P,q){if(q<Ge.under-.12){B=!1;return}H();let j=ui((q-Ge.gather)/(Ge.arrive-.06-Ge.gather)),b=st(Ge.under+.1,Ge.gather+.1,q);r.arrive(e,N,P,{way:2,b:Math.max(1e-4,j),back:st(Ge.gather+1.05,Ge.gather+1.8,q),t:q,a:b*xt(.55,1,st(.25,.8,j)),glow:st(.55,.97,j),spin:-.9*Math.pow(1-j,2),near:2.4*Math.pow(1-j,2),tint:qy})}return{X:Ge,solo:N=>N>=Ge.under+.1,camera:de,world:ce,paint:w,over:W,reset:()=>{Ee.uCalm.value=0,s.visible=!0,B=!1},tests:[.6,1.6,2.4,2.9,3.5,4.4,5.6]}}var Di,Rs,Xy=.5;function su(n,e,t,i){let s=n.sampleRate,r=n.createGain(),a=n.createGain(),o=n.createConvolver();r.connect(e),a.gain.value=.34,r.connect(a),a.connect(o),o.connect(e);{let d=s*2.2|0,y=n.createBuffer(2,d,s);for(let g=0;g<2;g++){let _=y.getChannelData(g),T=0;for(let S=0;S<d;S++){let R=Math.exp(-S/s*2.9),C=Math.max(.12,.75*Math.exp(-S/s*2.2));T+=C*(Math.random()*2-1-T),_[S]=T*R}}o.buffer=y}let l=n.createBuffer(1,s*3|0,s);{let d=l.getChannelData(0);for(let y=0;y<d.length;y++)d[y]=Math.random()*2-1}let c=(d,y,g=0,_=r)=>{let T=n.createGain(),S=n.createStereoPanner();S.pan.value=g,T.gain.setValueAtTime(1e-4,d);for(let[R,C]of y)T.gain.exponentialRampToValueAtTime(Math.max(C,1e-4),d+R);return T.connect(S),S.connect(_),T},u=(d,y,g,_,T,S,{pan:R=0,type:C="bandpass",bend:Y=1}={})=>{let M=n.createBufferSource(),A=n.createBiquadFilter();M.buffer=l,M.loop=!0,A.type=C,A.Q.value=T,A.frequency.setValueAtTime(g,d),A.frequency.exponentialRampToValueAtTime(_,d+y*Y),M.connect(A),A.connect(c(d,S,R)),M.start(d,Math.random()*2),M.stop(d+y+.05)},h=(d,y,g,_,T,{pan:S=0,type:R="sine",bend:C=.6}={})=>{let Y=n.createOscillator();Y.type=R,Y.frequency.setValueAtTime(g,d),Y.frequency.exponentialRampToValueAtTime(_,d+y*C),Y.connect(c(d,T,S)),Y.start(d),Y.stop(d+y+.02)},f=(d,y,g,_=1)=>{y*=1.9,u(d-.035,.15,1400,7800,1.1,[[.03,y*.9],[.06,y*.5],[.14,1e-4]],{pan:g,bend:.5}),u(d,.2,5200,2400,3,[[.006,y*.45],[.19,1e-4]],{pan:-g});for(let[T,S,R]of[[2637,.09,.7],[3951,.06,.55],[5870,.045,.4],[7912,.03,.28]])h(d,R*_,T*(1+g*.02),T*(1+g*.02)*.996,[[.004,S*y],[R*_,1e-4]],{pan:g*.6})},m=(d,y,g=92,_=27,T=1.5)=>{y*=.82,h(d,T,g,_,[[.008,y],[.25,y*.7],[T,1e-4]],{bend:.35}),h(d,T*.7,g*1.5,_*1.5,[[.006,y*.35],[T*.6,1e-4]],{bend:.25}),u(d,.5,900,90,.5,[[.006,y*.5],[.45,1e-4]],{type:"lowpass",bend:.4})},v=(d,y)=>{u(d,.34,6400,3e3,.7,[[.004,y],[.09,y*.4],[.32,1e-4]]);for(let g=0;g<46;g++){let _=d+Math.pow(Math.random(),2.1)*.95,T=2300+Math.random()*6200,S=.05+Math.random()*.22;h(_,S,T,T*.995,[[.002,y*(.02+.07*Math.random())*(1-(_-d)*.7)],[S,1e-4]],{pan:Math.random()*1.6-.8})}},x=(d,y,g)=>{let _=y-d;u(d,_,260,5200,1.4,[[_*.55,g*.22],[_*.96,g*.95],[_,1e-4]]);for(let[T,S]of[[110,1],[164.8,.7],[220,.5]])h(d,_,T,T*4,[[_*.5,g*.035*S],[_*.96,g*.15*S],[_,1e-4]],{type:"triangle",bend:1});h(d,_,38,74,[[_*.9,g*.5],[_,1e-4]],{bend:1})},p=d=>{m(d,1.15,118,30,2.3),u(d,1.4,7e3,420,.5,[[.006,.75],[.2,.3],[1.3,1e-4]],{bend:.7});for(let[y,g,_]of[[220,.1,0],[329.6,.085,.02],[440,.07,.04],[554.4,.055,.07],[659.3,.05,.1],[987.8,.03,.14]])for(let T of[-1,1])h(d+_,2.6,y*(1+T*.0022),y*(1+T*.0022),[[.05,g],[.7,g*.55],[2.5,1e-4]],{pan:T*.5,type:y<400?"triangle":"sine"});for(let y=0;y<34;y++){let g=d+.06+Math.pow(Math.random(),1.4)*.95,_=[1318.5,1760,2217.5,2637,3520,4435][Math.random()*6|0];h(g,.3,_,_,[[.004,.022*(1.1-(g-d)*.8)],[.28,1e-4]],{pan:Math.random()*1.8-.9})}};if(t==="gate")We.cuts.forEach((d,y)=>{let g=y===We.cuts.length-1;f(i+d+.02,y===0?1:.5+y*.06,y%2?.55:-.55,y===0?1.5:.8),h(i+d+.02,.16,y?150:110,48,[[.004,y?.32:.75],[.15,1e-4]]),g&&h(i+We.ink,.12,1200,900,[[.002,.1],[.1,1e-4]],{type:"triangle"})}),m(i+We.fall,1.1,96,29,1.2),v(i+We.fall,.62),u(i+We.fall+.1,We.out-We.fall-.1,180,1500,.7,[[.5,.16],[1.2,.34],[We.out-We.fall-.12,.85],[We.out-We.fall-.1,1e-4]],{bend:1}),Ba.forEach((d,y)=>{if(d<We.fall+.1)return;let g=(Ba[y+1]||We.out)-d,_=Math.min(.34,Math.max(.07,g*1.5)),T=y%2?1:-1,S=.55+.75*y/Ba.length;u(i+d-_*.55,_*1.3,420+y*34,210+y*12,1.1,[[_*.5,S],[_*1.25,1e-4]],{pan:T*.5,bend:1}),h(i+d-.01,Math.max(.07,_*.7),84+y*2,44,[[.01,S*.55],[Math.max(.06,_*.65),1e-4]])}),x(i+We.draw,i+We.form+.02,.85),p(i+We.burst);else if(t==="storm"){u(i,we.hush,180,620,.6,[[we.hush*.7,.55],[we.hush-.02,.8],[we.hush,1e-4]],{bend:1}),u(i,we.hush,6200,7400,.5,[[.2,.1],[we.hush-.02,.17],[we.hush,1e-4]]),h(i+.05,we.hush,46,34,[[.3,.5],[we.hush,1e-4]]);let d=we.strike-we.hush;for(let[g,_]of[[2093,.022],[3136,.018],[4699,.013]])h(i+we.hush+.1,d-.1,g,g*1.5,[[d*.6,_*.5],[d-.13,_*1.7],[d-.1,1e-4]],{bend:1});h(i+we.hush,d,58,61,[[d*.5,.05],[d-.02,.22],[d,1e-4]],{type:"sawtooth"});for(let g=0;g<46;g++){let _=Math.pow(Math.random(),.45),T=i+we.hush+.12+_*(d-.14);u(T,.012,5200+Math.random()*3600,3e3,1.5,[[.001,.04+.26*_*Math.random()],[.011,1e-4]],{pan:Math.random()*1.2-.6})}let y=i+we.strike;u(y,.1,9e3,3200,.4,[[.0015,1.5],[.03,.8],[.095,1e-4]]),[0,.05,.115,.2,.27].forEach((g,_)=>u(y+g,.16,5200-_*600,500,.5,[[.002,1.05-_*.14],[.03,.4],[.15,1e-4]],{pan:_%2?.5:-.4})),m(y,1.35,122,23,1.9),f(y+.01,.7,0,1.8);for(let g=0;g<9;g++)u(y+.16+g*.13+Math.random()*.05,.5,260-g*14,70,.7,[[.05,.62*Math.exp(-g*.22)*(.6+Math.random()*.7)],[.48,1e-4]],{type:"lowpass",pan:Math.random()*1.4-.7});u(i+we.climb,we.ride-we.climb+.1,240,2600,.7,[[.4,.2],[we.ride-we.climb-.05,.62],[we.ride-we.climb+.1,1e-4]],{bend:1}),x(i+we.climb+.2,i+we.core+.02,.72),h(i+we.ride,we.core-we.ride,60,240,[[.4,.06],[we.core-we.ride-.04,.2],[we.core-we.ride,1e-4]],{type:"sawtooth",bend:1}),p(i+we.core)}else if(t==="water"){let d=Ge.still-Ge.flood;u(i+Ge.flood,d+.1,200,460,.5,[[d*.4,.3],[d*.75,.4],[d,.1],[d+.08,1e-4]],{type:"lowpass",bend:1}),u(i+.3,d-.2,900,1500,1.2,[[d*.5,.05],[d-.25,1e-4]]);for(let C=0;C<26;C++){let Y=i+.4+Math.random()*(d-.6),M=240+Math.random()*420;h(Y,.09,M,M*1.7,[[.01,.045],[.085,1e-4]],{pan:Math.random()*1.2-.6})}let y=i+Ge.drop;h(y,.1,720,1680,[[.003,.55],[.09,1e-4]],{bend:.8}),h(y+.012,.5,1244.5,1240,[[.004,.12],[.48,1e-4]]),h(y+.16,.07,980,1900,[[.003,.2],[.065,1e-4]],{bend:.8,pan:.2});for(let[C,Y]of[[622.3,.07],[932.3,.05],[1864.7,.025]])h(y+.02,1.6,C,C,[[.03,Y],[1.5,1e-4]]);let g=i+Ge.turn+.36;u(i+Ge.turn,.38,200,900,.8,[[.3,.34],[.37,1e-4]],{bend:1}),u(g,1.1,1700,120,.6,[[.02,.95],[.22,.42],[1.05,1e-4]],{type:"lowpass",bend:.3}),h(g,1.3,78,34,[[.02,.85],[1.25,1e-4]]);let _=Ge.arrive-Ge.turn-.36;h(g,_,55,55,[[.5,.2],[_*.7,.26],[_,1e-4]]),u(g,_,170,240,.8,[[.4,.34],[_*.6,.22],[_,1e-4]],{type:"lowpass"});for(let C=0;C<46;C++){let Y=g+.05+Math.pow(Math.random(),1.4)*2.6,M=240+Math.random()*620,A=.04+Math.random()*.05;h(Y,A,M,M*1.8,[[.006,.1*(1-(Y-g)*.28)],[A,1e-4]],{pan:Math.random()*1.4-.7})}let T=i+Ge.pass+.55;u(T,1.3,150,330,.9,[[.55,.62],[1.25,1e-4]],{type:"lowpass",pan:-.4}),u(T+.45,1.1,260,170,1,[[.35,.45],[1.05,1e-4]],{type:"lowpass",pan:.5}),h(T+.1,1.4,92,61,[[.5,.26],[1.35,1e-4]]);let S=i+Ge.gather-.75,R=Ge.arrive-Ge.gather+1.85;for(let[C,Y,M]of[[110,.13,0],[164.8,.11,.25],[220,.1,.6],[277.2,.07,1],[329.6,.07,1.4],[493.9,.045,1.8],[659.3,.035,2.1]])for(let A of[-1,1])h(S+M,R-M,C*(1+A*.0025),C*(1+A*.0025),[[.7,Y*.5],[(R-M)*.62,Y],[R-M,1e-4]],{pan:A*.55,type:C<300?"triangle":"sine"});for(let C=0;C<46;C++){let Y=Math.pow(Math.random(),.6),M=S+.4+Y*2.1,A=[1318.5,1760,2217.5,2637,3520][Math.random()*5|0];h(M,.34,A,A,[[.01,.008+.018*Y],[.32,1e-4]],{pan:Math.random()*1.8-.9})}h(i+Ge.gather+1.6,1.4,88,55,[[.05,.42],[1.3,1e-4]])}else{u(i,ge.still+.06,260,1900,.8,[[ge.still-.04,.42],[ge.still+.05,1e-4]],{bend:1}),h(i+ge.still,.5,64,36,[[.006,.6],[.45,1e-4]]),u(i+ge.still,1.24,130,520,.8,[[.7,.34],[ge.blade-ge.still-.06,.6],[ge.blade-ge.still-.02,1e-4]],{bend:1}),h(i+ge.still,ge.blade-ge.still,33,58,[[.9,.42],[ge.blade-ge.still-.02,1e-4]],{bend:1}),u(i+ge.close+.03,.26,2200,6400,6,[[.03,.16],[.22,.22],[.26,1e-4]],{bend:1});for(let[d,y]of[[2140,.05],[3420,.035],[5230,.02]])h(i+ge.close+.05,.5,d,d*1.01,[[.02,y],[.36,1e-4]]);f(i+ge.blade+.02,1.25,.2,1.9),h(i+ge.blade,.3,130,44,[[.004,.7],[.28,1e-4]]),m(i+ge.wide,1.2,104,25,1.7),u(i+ge.wide,.72,2600,240,.5,[[.01,.8],[.25,.42],[.7,1e-4]],{bend:.8}),u(i+ge.wide+.1,1.1,480,1500,.6,[[.3,.3],[.8,.16],[1.05,1e-4]]);for(let d=0;d<40;d++){let y=i+ge.wide+.1+Math.random()*1.1;u(y,.03,2600+Math.random()*3e3,1600,2,[[.002,.05+.14*Math.random()],[.028,1e-4]],{pan:Math.random()*1.6-.8})}x(i+ge.rise,i+ge.form+.02,.85),p(i+ge.burst)}}function Bd(n){try{Di=Di||new(window.AudioContext||window.webkitAudioContext),Di.resume()}catch{return}ru();let e=Di.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=5,e.attack.value=.003,e.release.value=.18,Rs=Di.createGain(),Rs.gain.value=Xy,e.connect(Rs),Rs.connect(Di.destination),su(Di,e,n,Di.currentTime+.02)}function ru(n){if(Rs){let e=Rs;Rs=null,e.gain.setTargetAtTime(0,Di.currentTime,n?.06:.01),setTimeout(()=>e.disconnect(),500)}}var Yy=`
.leaving .ui,.leaving #song,.leaving #star,.expanding #tone{opacity:0!important;transition:opacity .16s!important}
#gate{position:fixed;inset:0;width:100%;height:100%;z-index:50;display:none;background:#05080d}#gate.on{display:block}`,ou=["gate","expand","storm","water"],Hd="ronin.ways";function Vd({send:n,snap:e,still:t,wave:i,expand:s,warm:r}){let a=document.createElement("style");a.textContent=Yy,document.head.append(a);let o=Id(s),l="/",c=l,u=!1,h=!1,f="",m="",v="",x=[];try{x=JSON.parse(localStorage.getItem(Hd)||"[]").filter(S=>ou.includes(S))}catch{}let p=()=>{try{localStorage.setItem(Hd,JSON.stringify(x))}catch{}};function d(){if(!x.length){x=[...ou];for(let S=x.length-1;S>0;S--){let R=Math.random()*(S+1)|0;[x[S],x[R]]=[x[R],x[S]]}x[0]===v&&x.push(x.shift())}return x[0]}let y=()=>{h||(h=!0,n({type:"asfaOpen",path:c}))};function g(S){t||u||i.on||(f=ou.includes(S)?S:f||d(),m!==f&&(m||o.prepare(),m=f,f!=="gate"&&(s.pick(f),r())))}function _(S=l,R){if(u)return;if(c=S,i.on&&!t){u=!0,h=!1,document.body.classList.add("leaving"),n({type:"asfaLoad",path:c}),i.leave(y);return}c===l?g(R):m||g(),u=!0,h=!1;let C=t||c!==l?"gate":f,Y=C==="gate"&&!t?e():null;document.body.classList.add("leaving"),document.body.classList.toggle("expanding",C!=="gate"),n({type:"asfaLoad",path:c===l&&!t?"/?in=expand":c}),c===l&&(v=C,x[0]===C?x.shift():x=x.filter(M=>M!==C),p(),f=""),t?y():(Bd(C),C==="gate"?o.play(Y,y,c===l):s.pick(C).play(y))}addEventListener("pointerdown",()=>{u&&!h&&(ru(!0),y())},!0);function T(){u=!1,o.clear(),s.clear(),document.body.classList.remove("leaving","expanding"),i.on?i.print(!0):setTimeout(()=>g(),1200)}return{enter:_,back:T,sound:su,warm:g,gate:o,film:s,T:We,get way(){return v},get next(){return f}}}var Zy=`
#morn{margin-top:1.15em;max-width:min(30vw,440px);text-shadow:0 1px 10px rgba(5,10,14,.95),0 0 3px rgba(5,10,14,.6)}#morn[hidden]{display:none}
#morn h2{font:400 clamp(19px,1.45vw,25px)/1.2 Yuji,serif;margin:0 0 .3em}#morn ul{list-style:none;margin:0;padding:0}
#morn button{all:unset;box-sizing:border-box;cursor:pointer;display:block;width:100%;padding:.28em 0 .28em .85em;position:relative;font-size:clamp(14.5px,1.08vw,18.5px);line-height:1.35}
#morn button::before{content:'';position:absolute;left:0;top:.45em;bottom:.45em;width:3px;background:#f3eee2;opacity:.55;clip-path:polygon(30% 0,100% 6%,70% 100%,0 92%)}#morn .hot::before{background:#e5383b;opacity:1}
#morn span{display:block;opacity:.82;font-size:.92em}#morn button:hover::before,#morn button:focus-visible::before{background:#e5383b;opacity:1}#morn button:hover b{color:#fff}#morn b{font-weight:500}
#morn button:focus-visible{outline:2px solid #f3eee2;outline-offset:2px}
#morn.in li{animation:morn .7s cubic-bezier(.2,.7,.2,1) both;animation-delay:calc(var(--n)*.13s + .3s)}@keyframes morn{from{opacity:0;transform:translateX(-18px)}}
@media (max-aspect-ratio:1/1){#home header{position:relative}#morn{position:absolute;top:36vh;margin:0;width:62vw;max-width:none}.mornon #menu{margin-top:19vh}}
@media (min-aspect-ratio:2/1){#home header{position:relative}#morn{position:absolute;left:18.4vw;top:.25em;margin:0;width:16.4vw;max-width:none}#morn h2{font-size:clamp(22px,1.25vw,34px)}}
@media (min-aspect-ratio:1/1) and (max-aspect-ratio:2/1){.mornon #today3 span{-webkit-line-clamp:1}#morn{margin-top:.5em}#morn h2{position:absolute;clip-path:inset(50%)}#morn button{padding:.08em 0 .08em .85em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#morn button::before{top:.25em;bottom:.25em}#morn span{display:inline;margin-left:.5em}}`,Gd=[5,12];function Wd({open:n}){let e=document.createElement("style");e.textContent=Zy,document.head.append(e);let t=document.getElementById("morn"),i=t.querySelector("ul"),s=null,r="",a=!1;function o(){let l=new Date().getHours(),c=new Date,u=`${c.getFullYear()}-${String(c.getMonth()+1).padStart(2,"0")}-${String(c.getDate()).padStart(2,"0")}`,h=!!s?.lines?.length&&(a||s.date===u&&l>=Gd[0]&&l<Gd[1]),f=!t.hidden;if(t.hidden=!h,document.body.classList.toggle("mornon",h),!h)return;let m=JSON.stringify(s.lines);m!==r&&(r=m,i.innerHTML="",s.lines.slice(0,3).forEach((v,x)=>{let p=document.createElement("li"),d=document.createElement("button"),y=document.createElement("b");if(p.style.setProperty("--n",x),y.textContent=v.t,d.append(y),v.d){let g=document.createElement("span");g.textContent=v.d,d.append(g)}v.hot&&(d.className="hot"),d.onclick=()=>n(/^\/(?!\/)/.test(v.page||"")?v.page:"/"),p.append(d),i.append(p)})),f||(t.classList.remove("in"),t.offsetWidth,t.classList.add("in"))}return setInterval(o,3e4),{receive(l){s=l,o()},preview(){a=!0,o()},get on(){return!t.hidden}}}function qd(n){let e=Dd(n),{birth:t,mind:i}=e,s=Ud(),r={...n,birth:t,mind:i,bolts:s,expand:e},a={expand:e,storm:Qc(Fd(r)),water:Qc(kd(r))},o=e;return{films:a,mind:i,names:Object.keys(a),pick(l){return o=a[l]||e,this},get film(){return o},get name(){return Object.keys(a).find(l=>a[l]===o)},get X(){return o.X},camera(){o.camera()},tick(l){o.tick(l)},render(l,c){o.render(l,c)},top(l,c){o.top(l,c)},impact:()=>o.impact(),play(l){o.play(l)},seek(l){o.seek(l)},clear(){o.clear()},prepare(l,c){o.prepare(l,c)},pace:()=>o.pace(),free(){o.free()},get t(){return o.t},get active(){return o.active},get solo(){return!!o.solo},get rest(){return o.rest}}}var Xd=`
#sea{display:none}.wave #sea{display:block;position:fixed;inset:0;width:100%;height:100%}
.wave{--w-ink:#0f2144;--w-halo:rgba(248,241,222,.9);--w-red:#a8281c;--w-slip:#f8f1de}.wave.night{--w-ink:#f4efde;--w-halo:rgba(8,18,42,.95);--w-red:#d0402f;--w-num:#ff8a78;--w-slip:#13244a}
.wave.flat{--w-ink:#0f2144;--w-halo:rgba(248,241,222,.9);--w-red:#a8281c}.wave.flat #sea{background:url(wave.webp) 50% 45%/cover}
.wave body{background:#f8f1de;color:var(--w-ink);-webkit-font-smoothing:antialiased}.wave.night body{background:#0a1630}
.wave #scene,.wave #tone,.wave #intro,.wave #cut,.wave #star,.wave #morn{display:none!important}
.wave body .ui{transform:none!important}.wave #home{left:0;top:0;right:0;bottom:0;display:block;transition:opacity .9s}
.wave:not(.printed) #home,.wave:not(.printed) #song{opacity:0!important}
.wave #home header{position:absolute;z-index:2;right:27.6vw;bottom:calc(var(--bottom) + max(3.2vh,22px) + clamp(50px,6.6vh,80px));width:clamp(340px,33vw,640px);max-height:calc(100vh - var(--top) - var(--bottom) - 130px);overflow-y:auto;scrollbar-width:none;padding:1.15em 1.4em 1.2em;background:var(--w-slip);border-radius:3px 5px 4px 6px;box-shadow:0 10px 30px rgba(6,14,34,.38),inset 0 0 0 1px rgba(20,40,77,.16);opacity:0;visibility:hidden;translate:0 14px;transition:opacity .22s,translate .35s cubic-bezier(.2,.8,.2,1),visibility 0s .35s}
.wave .today #home header{opacity:1;visibility:visible;translate:0 0;transition:opacity .22s,translate .35s cubic-bezier(.2,.8,.2,1)}
#todayb{display:none}.wave #todayb{display:block}.wave .today #todayb{background:#841c12}
.wave #title,.wave #artist,.wave #menu .lbl,.wave #sc .lbl{text-shadow:0 0 12px var(--w-halo),0 0 4px var(--w-halo),0 0 2px var(--w-halo)}
.wave #time,.wave #date{display:inline-block;position:static;width:auto;height:auto;clip-path:none;overflow:visible;font:400 clamp(21px,min(1.75vw,2.9vh),36px)/1.15 Yuji,serif;text-shadow:none}.wave #wx,.wave #pv,.wave #today3{text-shadow:none}.wave #time{margin-right:.7em}
.wave #wx{display:flex;flex-wrap:wrap;column-gap:1.1em;font-size:clamp(14.5px,min(1.06vw,1.75vh),21px);margin-top:.15em}
.wave #today3{margin-top:.55em;max-width:none;font-size:clamp(15px,min(1.14vw,1.9vh),23px);line-height:1.38}.wave #today3 li{margin-bottom:.22em}.wave body #today3 span{display:block}.wave #today3 li::before{color:var(--w-num,#a8281c);font-weight:600}
.wave .ink{color:inherit}.wave .ink .ink-stroke,.wave .ink .over{display:none}
.wave #menu{position:absolute;left:74.5vw;top:max(calc(var(--top) + 17.5vh),150px);gap:0}
.wave #menu .ink{font-size:clamp(20px,3vh,38px);line-height:1.3;padding:.1em 14px .1em 0;transition:translate .5s cubic-bezier(.2,.8,.2,1)}
.wave #menu .ink::before,.wave #sc .ink::before{content:'';position:absolute;left:-.86em;top:50%;width:.44em;height:.44em;margin-top:-.2em;background:var(--w-red);border-radius:12% 20% 14% 22%;scale:0;rotate:-14deg;transition:scale .18s cubic-bezier(.3,1.6,.6,1),rotate .18s}
.wave #menu .ink.hot,.wave #menu .ink:focus-visible{translate:10px 0}.wave .ink.hot::before,.wave .ink:focus-visible::before{scale:1!important;rotate:-4deg}
.wave #song{left:74.5vw;right:max(2.4vw,24px);top:max(calc(var(--top) + 3.2vh),24px);max-width:none;text-align:left;padding:0;border:0;transition:opacity .9s;transform:none}
.wave #title{font-size:clamp(20px,min(1.75vw,2.9vh),36px);padding:.1em 0;margin:0}.wave #row{display:block;margin-top:0}.wave #artist{padding:0;margin:0;font-size:clamp(14.5px,min(1.06vw,1.75vh),21px)}
.wave #sc{gap:2em;margin:.3em 0 0;font-size:clamp(17px,2.2vh,27px)}.wave #sc .ink{font-size:1em}.wave #sc .ink:first-child::before{left:-.8em}
.wave #foot,.wave #power{position:absolute;left:auto;right:max(2.4vw,24px);bottom:calc(var(--bottom) + max(3.2vh,22px));gap:12px;transform:none}
.wave #foot .ink,.wave #power .ink{padding:.42em .72em .48em;background:#a8281c;color:#fbf5e4;font-size:clamp(17px,2.15vh,26px);line-height:1.1;border-radius:4px 6px 5px 7px;rotate:-1.6deg;transition:background .15s,translate .2s}
.wave #foot .ink:nth-child(even),.wave #power .ink:nth-child(even){rotate:1.2deg;border-radius:6px 4px 7px 5px}.wave #foot .lbl,.wave #power .lbl{text-shadow:none}
.wave #foot .ink.hot,.wave #power .ink.hot{background:#841c12;translate:0 -3px}.wave #foot .ink::before,.wave #power .ink::before{content:none}
.wave .ink:focus-visible{outline:2px solid var(--w-red);outline-offset:3px;border-radius:3px}.wave #foot .ink:focus-visible,.wave #power .ink:focus-visible{outline-color:#fbf5e4}
.wave .leaf #song,.wave .leaf #menu,.wave .leaf #foot,.wave .leaf header,.wave .open #song{opacity:0!important;pointer-events:none;transition:opacity .25s}.wave #foot,.wave #menu{transition:opacity .4s}
.wave .leaving #home,.wave .leaving #song{transition:opacity .25s!important}
@media (max-aspect-ratio:1/1){.wave #home header{right:44vw;width:50vw}.wave #menu,.wave #song{left:58vw}}
@media (prefers-reduced-motion:reduce){.wave #home header,.wave .ink,.wave .ink::before,.wave #home,.wave #song{transition:none!important}}`;var $y=`#version 300 es
in vec2 p; void main(){ gl_Position=vec4(p,0.,1.); }`,Ky=`#version 300 es
precision highp float; out vec4 o; uniform sampler2D tC,tM,tP; uniform vec2 uR,uV,uMs; uniform vec3 uZ,uAt; uniform float uT,uIn,uNi,uDu,uSw,uGo,uPx;
const float A=1.4918;
float hh(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float nn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y); }
vec3 ink(vec2 p){ return texture(tC,clamp(p/vec2(A,1.),.001,.999)).rgb; }
float mp(vec2 p,float k){ p=clamp(p/vec2(A,1.),.002,.998); return texture(tM,vec2(p.x,(p.y+k)*.5)).r; }
// a swell: slow to gather, quicker to let go
float sw(float t){ return sin(t+.55*sin(t)); }
vec2 act(vec2 p,vec2 c,vec2 r,vec2 pv,float a,vec2 m){ vec2 q=(p-c)/r; float w=exp(-dot(q,q)); vec2 d=p-pv; return w*(vec2(-d.y,d.x)*a+m); }
vec2 flow(vec2 p){ float t=uT*.72,k=uSw; vec2 d=vec2(0.);
  d+=act(p,vec2(.56,.24),vec2(.36,.27),vec2(.34,.74), .034*k*sw(t),vec2(.010*k*sw(t),0.));
  d+=act(p,vec2(.80,.32),vec2(.15,.16),vec2(.64,.27), .070*k*sw(t-.8),vec2(0.,.004*k*sw(t-.8)));
  d+=act(p,vec2(.15,.56),vec2(.24,.20),vec2(.1,.6),   .012*k*sw(t-1.6),vec2(-.004,.013)*k*sw(t-2.));
  d+=act(p,vec2(.50,.72),vec2(.25,.17),vec2(.5,.9),   .020*k*sw(t-2.7),vec2(.004,.016)*k*sw(t-2.9));
  d+=act(p,vec2(.90,.89),vec2(.32,.12),vec2(.86,.90), .034*k*sw(t-3.5),vec2(-.004,.015)*k*sw(t-3.9));
  d+=act(p,vec2(1.17,.70),vec2(.22,.09),vec2(1.14,.72),.024*k*sw(t-4.4),vec2(.002,.008)*k*sw(t-4.6));
  d+=act(p,vec2(1.42,.66),vec2(.24,.21),vec2(1.3,.8), .016*k*sw(t-5.1),vec2(-.003,.017)*k*sw(t-5.2));
  float sea=smoothstep(.62,.92,p.y+.10*p.x)*k; d+=sea*vec2(.0035*sin(p.x*9.-t*1.4),.0065*sin(p.x*7.+p.y*5.-t*1.7));
  // the claws, each finding its own grip
  float cl=exp(-dot((p-vec2(.68,.27))/vec2(.25,.17),(p-vec2(.68,.27))/vec2(.25,.17)))+.7*exp(-dot((p-vec2(.27,.46))/vec2(.24,.12),(p-vec2(.27,.46))/vec2(.24,.12)))+.6*exp(-dot((p-vec2(.40,.82))/vec2(.24,.14),(p-vec2(.40,.82))/vec2(.24,.14))); vec2 n=vec2(nn(p*17.+vec2(uT*.42,3.)),nn(p*17.+vec2(9.,-uT*.38)))-.5; d+=cl*k*n*.0105;
  // nothing near the title, his name or the mountain moves
  float still=1.-smoothstep(.20,.12,p.x)*smoothstep(.36,.30,p.y); still*=1.-.92*exp(-dot((p-vec2(.955,.675))/vec2(.075,.05),(p-vec2(.955,.675))/vec2(.075,.05))); still*=smoothstep(0.,.035,min(min(p.x,A-p.x),min(p.y,1.-p.y))); return d*still; }
void main(){ vec2 f=vec2(gl_FragCoord.x,uR.y-gl_FragCoord.y),s=(f/uR-.5)*uV,zc=uZ.xy; vec2 p=zc+s; 
  float dep=smoothstep(.30,1.,p.y)*.6+.4*exp(-dot((p-vec2(.5,.3))/vec2(.4,.3),(p-vec2(.5,.3))/vec2(.4,.3))); vec2 q=p-uMs*(.004+.016*dep); q-=flow(q);
  vec3 col=ink(q); float sky=smoothstep(.10,.55,mp(q,0.)); vec3 paper=vec3(.985,.968,.905);
  if(uIn<1.){ // one block after another, rubbed down from the back by hand, and not quite in register until the last
    vec2 rw=p+.06*(vec2(nn(p*6.+1.),nn(p*6.+8.))-.5)+.018*(vec2(nn(p*25.+4.),nn(p*25.+2.))-.5); float rub=nn(rw*4.3)*.40+nn(rw*12.)*.24+nn(rw*34.)*.16+nn(rw*92.)*.11+nn(rw*vec2(260.,140.))*.09,swp=(p.x/A)*.55+p.y*.35; vec3 r=paper; float dry=0.; float reg=1.-smoothstep(.55,.95,uIn);
    for(int i=0;i<5;i++){ float fi=float(i),k=clamp((uIn*6.1-fi*1.05)/1.35,0.,1.); vec2 of=vec2(sin(fi*2.4+1.),cos(fi*1.7))*.0042*reg*step(.5,fi); vec3 x=ink(q+of); float l=dot(x,vec3(.3,.59,.11)),b=x.b-x.r,K=max(mp(q+of,1.),step(q.x,.137)*step(q.y,.31)*smoothstep(.62,.5,l)),D=smoothstep(.36,.27,l)*(1.-K),M=smoothstep(.62,.52,l)*smoothstep(.10,.18,b)*(1.-D)*(1.-K),P=smoothstep(-.03,.02,b)*(1.-D)*(1.-M)*(1.-K),W=(1.-D)*(1.-M)*(1.-P)*(1.-K); float w=i==0?K:i==1?W:i==2?P:i==3?M:D; float on=smoothstep(0.,.16,k*1.45-swp*.95-rub*.30); r=mix(r,r*x/paper,w*on); if(i==1)dry=on; }
    col=r; sky*=mix(1.,dry,uNi); }
  float L=dot(col,vec3(.3,.59,.11));
  // dusk is one more colour of ink; night is the indigo print, and the moon is where nobody put any
  vec3 du=mix(col,col*mix(vec3(1.02,.80,.70),vec3(.86,.60,.62),smoothstep(.15,.72,p.y)),sky); du=mix(du,du*vec3(.90,.86,.98),1.-sky); col=mix(col,du,uDu);
  if(uNi>0.){ float h=smoothstep(.0,.74,p.y); vec3 nk=mix(vec3(.030,.058,.130),vec3(.150,.250,.385),h*h); nk*=.80+.42*smoothstep(.70,.95,L)*(1.-h); nk+=vec3(.24,.27,.27)*exp(-pow(length((p-vec2(.955,.70))*vec2(.62,1.7)),2.)*22.)*.45; 
    vec2 g=p*46.,ic=floor(g),fc=fract(g)-.5-(vec2(hh(ic+3.),hh(ic+7.))-.5)*.7; float sr=hh(ic),st=smoothstep(.10*sr*sr*sr+.018,.0,length(fc))*step(.80,sr)*(1.-smoothstep(.40,.60,p.y)); nk+=vec3(.80,.82,.74)*st*(.55+.45*sin(uT*(.6+sr)+sr*40.));
    vec2 mo=p-vec2(1.005,.155); float ml=length(mo),me=ml-.0605+.0012*nn(p*90.); vec3 mc=paper*vec3(.93,.94,.93)*(1.-.09*smoothstep(.42,.66,nn(mo*30.+vec2(2.,7.))*.6+nn(mo*71.)*.4)); nk+=vec3(.20,.25,.30)*exp(-max(me,0.)*13.)*.55; nk=mix(nk,mc,smoothstep(uPx,-uPx,me)); nk=mix(nk,vec3(.66,.72,.74),smoothstep(.55,.25,L)*step(q.x,.15)*step(q.y,.325)*.95);
    vec3 wt=mix(col*vec3(.60,.74,.92)*.92,vec3(.70,.82,.90)*L,.35); wt=mix(wt*vec3(.55,.66,.90),wt,smoothstep(.15,.85,L)); float lit=exp(-dot((p-vec2(.62,.16))*vec2(1.,1.3),(p-vec2(.62,.16))*vec2(1.,1.3))*5.); float lee=exp(-pow(length((p-vec2(.62,.13))/vec2(.50,.34)),2.)); wt*=.62+.22*lit+.52*lee; wt=mix(wt,wt*vec3(1.12,1.04,.90),lee*smoothstep(.6,.95,L)); float wr=smoothstep(.10,.22,col.r-col.b)*(1.-sky); wt=mix(wt,col*vec3(.86,.66,.50),wr*.75); col=mix(col,mix(wt,nk,sky),uNi); }
  // the sheet itself, which never moves
  vec2 gp=f/uR.y*uV.y*2.05+3.; vec2 gm=abs(fract(gp*vec2(1.,1.4925)*.5)*2.-1.); float gr=texture(tP,gm).r*.4+.8; col*=mix(1.,gr,mix(1.,.8,uNi)); 
  vec2 v=f/uR-.5; col*=1.-dot(v,v)*mix(.10,.42,uNi); 
  if(uGo>0.){ // wet ink: it runs further along some fibres than others, is darkest where it stops, and the lines stay dry inside it
    vec2 w=p+.055*(vec2(nn(p*7.+1.),nn(p*7.+8.))-.5)+.020*(vec2(nn(p*23.+4.),nn(p*23.+2.))-.5); float th=nn(w*3.1+3.)*.44+nn(w*8.3)*.24+nn(w*21.)*.14+nn(w*52.)*.09+nn(w*131.)*.06+nn(p*vec2(310.,160.))*.03,R=uGo*uGo*.35+uGo*2.15,d=length(p-uAt.xy)-R*(.62+.62*th); float wet=smoothstep(.085,.0,d+.05*nn(w*61.)),a=max(smoothstep(.004,-.009,d),wet*wet*.30),rim=smoothstep(.030,.0,abs(d+.004)); vec3 dark=vec3(.0196,.0314,.0510); float key=max(mp(q,1.),smoothstep(.55,.30,L)*step(q.x,.14)*step(q.y,.33)); vec3 dry=mix(vec3(.56,.86,.94),vec3(.93,.90,.82),.35)*key*(1.-smoothstep(.52,.97,uGo)); col*=1.-.30*rim*(1.-a); col=mix(col,dark+dry*.80,a); col=mix(col,dark,smoothstep(.90,1.,uGo)); }
  o=vec4(col,1.); }`,Jy=`#version 300 es
in vec4 p; in float a; uniform vec2 uV; uniform vec3 uZ; uniform float uH; out float vS; void main(){ vec2 s=(p.xy-uZ.xy)/uV*2.; gl_Position=vec4(s.x,-s.y,0.,1.); gl_PointSize=max(1.,p.z*uH/uV.y); vS=p.w; }`,jy=`#version 300 es
precision highp float; in float vS; uniform float uNi; out vec4 o; void main(){ vec2 q=gl_PointCoord*2.-1.; float a=atan(q.y,q.x)+vS*6.,r=length(q)*(1.+.16*sin(a*3.+vS*9.)+.06*sin(a*5.+vS*21.)); if(r>.86)discard; o=vec4(mix(vec3(.985,.968,.905),vec3(.76,.85,.90),uNi),1.); }`;function Qy(n,e){let t=n.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"high-performance"});if(!t)throw Error("no WebGL 2");let i=(c,u)=>{let h=t.createProgram();for(let[m,v]of[[t.VERTEX_SHADER,c],[t.FRAGMENT_SHADER,u]]){let x=t.createShader(m);if(t.shaderSource(x,v),t.compileShader(x),!t.getShaderParameter(x,t.COMPILE_STATUS))throw Error(t.getShaderInfoLog(x));t.attachShader(h,x)}if(t.bindAttribLocation(h,0,"p"),t.linkProgram(h),!t.getProgramParameter(h,t.LINK_STATUS))throw Error(t.getProgramInfoLog(h));let f=new Proxy({},{get:(m,v)=>v in m?m[v]:m[v]=t.getUniformLocation(h,v)});return{pr:h,u:f}},s=i($y,Ky),r=i(Jy,jy),a=t.createBuffer(),o=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,a),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let l=(c,u)=>{let h=t.createTexture();t.activeTexture(t.TEXTURE0+u),t.bindTexture(t.TEXTURE_2D,h),t.texImage2D(t.TEXTURE_2D,0,t.RGB,t.RGB,t.UNSIGNED_BYTE,c),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR);for(let f of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D,f,t.CLAMP_TO_EDGE)};return{load:c=>c.forEach(l),draw(c,u){let h=Math.min(e(),devicePixelRatio||1),f=Math.round(n.clientWidth*h),m=Math.round(n.clientHeight*h);(n.width!==f||n.height!==m)&&(n.width=f,n.height=m),t.viewport(0,0,f,m);let{V:v,Z:x}=e2(f/m);t.useProgram(s.pr);let p=s.u;t.uniform1i(p.tC,0),t.uniform1i(p.tM,1),t.uniform1i(p.tP,2),t.uniform2f(p.uR,f,m),t.uniform2f(p.uV,...v),t.uniform3f(p.uZ,...x,1),t.uniform2f(p.uMs,c.x,c.y),t.uniform1f(p.uT,c.t),t.uniform1f(p.uIn,c.open),t.uniform1f(p.uNi,c.night),t.uniform1f(p.uDu,c.dusk),t.uniform1f(p.uSw,c.swell),t.uniform1f(p.uGo,c.go),t.uniform3f(p.uAt,x[0]+(c.ax-.5)*v[0],x[1]+(c.ay-.5)*v[1],0),t.uniform1f(p.uPx,v[1]/m),t.bindBuffer(t.ARRAY_BUFFER,a),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),t.drawArrays(t.TRIANGLES,0,3),u&&c.go<.02&&(t.useProgram(r.pr),t.uniform2f(r.u.uV,...v),t.uniform3f(r.u.uZ,...x,1),t.uniform1f(r.u.uH,m),t.uniform1f(r.u.uNi,c.night),t.bindBuffer(t.ARRAY_BUFFER,o),t.bufferData(t.ARRAY_BUFFER,u,t.DYNAMIC_DRAW),t.vertexAttribPointer(0,4,t.FLOAT,!1,0,0),t.drawArrays(t.POINTS,0,u.length/4))}}}var io=1.4918,Ga=.988;function e2(n){let e=Ga,t=e*n;t>io*Ga&&(t=io*Ga,e=t/n);let i=t>=io*Ga-.001?io/2:Math.min(io-t/2-.02,Math.max(t/2+.02,.7)),s=e>.9?.5:Math.max(e/2+.022,Math.min(.5,.055+e/2));return{V:[t,e],Z:[i,s]}}var Yd=(n,e,t)=>{let i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)},Kn=(()=>{let n=7;return()=>(n=n*16807%2147483647)/2147483647})(),Zd=Array.from({length:150},()=>({a:-Kn()*7}));function t2(n,e){let t=new Float32Array(Zd.length*4);return Zd.forEach((i,s)=>{if(i.a+=n,i.a>(i.l||0))if(i.a>0&&Kn()>.25+.6*e)i.a=-Kn()*.8,i.l=0;else{let o=Kn();i.x=.64+.23*o+Kn()*.03,i.y=.2+.2*o*o+Kn()*.06,i.vx=.035+.085*Kn(),i.vy=-.035+.05*Kn(),i.s=.0022+.0062*Kn()**2.4,i.l=1.6+2.6*Kn(),i.a=0,i.k=Kn()}let r=i.a>=0&&i.a<i.l;r&&(i.vy+=.04*n,i.x+=i.vx*n*.8,i.y+=i.vy*n);let a=r?Math.min(1,i.a*5,(i.l-i.a)*1.6):0;t.set([r?i.x:-9,r?i.y:-9,(i.s||0)*a,i.k||0],s*4)}),t}var n2=n=>new Promise((e,t)=>{let i=new Image;i.onload=()=>e(i),i.onerror=()=>t(Error("could not load "+n)),i.src=n});function $d({still:n,sun:e,rate:t,sharp:i,held:s,log:r}){let a=document.documentElement,o={t:20+Date.now()/1e3%60,x:0,y:0,open:0,night:0,dusk:0,swell:1,go:0,ax:.8,ay:.3},l={x:0,y:0,swell:1},c=document.createElement("style");c.textContent=Xd,document.head.append(c);let u=null,h=null,f=!1,m=null,v=null,x=0,p=0,d=3.4,y=null,g=!1,_=[];function T(){let I=e();o.night=Yd(-3,-5,I),o.dusk=Yd(9,1,I)*(1-o.night*.6),a.classList.toggle("night",o.night>.4),n&&h&&f&&S()}let S=()=>h.draw(o,o.open>.8?m:null);function R(I){let Z=1-Math.exp(-I*1.8);for(let k of["x","y","swell"])o[k]+=(l[k]-o[k])*Z;o.t+=I*(.86+.14*o.swell),o.open<1&&!v&&(o.open=Math.min(1,o.open+I/d)),o.open>.62&&!v&&a.classList.add("printed");let D=o.t*.72;if(m=t2(I,.5+.5*Math.sin(D+.55*Math.sin(D))),v){v.t+=I;let k=Math.min(1,v.t/1);o.open=v.from+(.19-v.from)*(k<.5?2*k*k:1-2*(1-k)*(1-k)),o.go=Math.min(1,Math.max(0,v.t-.88)/.74),o.go>=1&&!v.done&&(v.done=!0,v.then())}}function C(I){if(!f||n){g=!1;return}if(requestAnimationFrame(C),s()||!h||v?.done){x=I;return}let Z=v||o.open<1?120:t();if(I<p-5)return;p=Math.max(p+1e3/Z,I);let D=Math.min(.1,(I-x)/1e3);x=I,R(D),S(),_.push(I),_.length>900&&_.shift()}function Y(){n||g||window.__test||(g=!0,x=performance.now(),requestAnimationFrame(C))}let M=I=>{r("the sea is still: "+I.message),a.classList.add("flat","printed")};function A(){if(y)return y;u=document.createElement("canvas"),u.id="sea",u.ariaHidden="true",document.getElementById("scene").after(u);try{let I=Qy(u,i);y=Promise.all(["wave","wave-maps","wave-paper"].map(Z=>n2(Z+".webp"))).then(Z=>{I.load(Z),h=I,n&&S()}).catch(M)}catch(I){M(I),y=Promise.resolve()}return y}return addEventListener("resize",()=>{f&&n&&h&&S()}),setInterval(()=>f&&T(),6e4),{show(){f=!0,a.classList.add("wave"),this.print(),A(),T(),Y()},hide(){f=!1,v=null,o.go=0,a.classList.remove("wave","night","printed")},print(I){v=null,o.go=0,o.open=n?1:I?.24:0,d=I?2.5:3.4,a.classList.toggle("printed",n||!!a.classList.contains("flat")),n&&h&&S()},leave(I){if(!h)return I();o.ax=l.x+.5,o.ay=l.y+.5,v={t:0,from:o.open,then:I}},look(I,Z,D){l.x=I/innerWidth-.5,l.y=Z/innerHeight-.5,l.swell=D>=0?1.25+.06*Math.min(D,9):1},light:T,step:R,draw:S,V:o,get on(){return f},get ready(){return y},pace(){let I=_.slice(1).map((D,k)=>D-_[k]).sort((D,k)=>D-k),Z=D=>+(I[Math.floor(I.length*D)]||0).toFixed(1);return{n:I.length,mid:Z(.5),slow:Z(.95),worst:Z(.999)}},cost(I=20){let Z=u.getContext("webgl2"),D=new Uint8Array(4),k=()=>{R(.01),S(),Z.readPixels(0,0,1,1,Z.RGBA,Z.UNSIGNED_BYTE,D)};k(),k();let X=performance.now();for(let ee=0;ee<I;ee++)k();return+((performance.now()-X)/I).toFixed(1)}}}var Ye=n=>document.querySelector(n),mt=(n,e,t)=>Math.min(t,Math.max(e,n)),i2=n=>1-Math.pow(1-n,4),ti=n=>{try{window.webkit.messageHandlers.ronin.postMessage(n)}catch{window.__sent=(window.__sent||[]).concat(n)}};window.addEventListener("error",n=>ti({type:"log",msg:"error: "+n.message}));window.addEventListener("unhandledrejection",n=>ti({type:"log",msg:"reject: "+n.reason}));var Oi=matchMedia("(prefers-reduced-motion: reduce)").matches,It=new gs({canvas:Ye("#scene"),antialias:!1,powerPreference:"high-performance"});It.toneMapping=si;It.outputColorSpace=Gn;var zi=new xn,lt=new Lt(45,1.6,.05,700);Ee.uNoise.value=$f();var dp=new pt,ho=Ua(),vn=td(),mu=ed(),lo=md(),jn=vd(),Xa=pd();dp.add(ho,vn,mu);var Qe=id(zi,lt,{p:new L(1.12,Ln(1.12,3.35)+1.5,3.35),q:new _t().setFromEuler(new ri(.06,-.5,.2,"ZYX"))},{ron:vn,tor:ho}),Su=Qe.me,is=cd(zi,lt,ti),pp,Ya=od();zi.add(Ya,ud(),Zc(52e3,30,5.1,-16,1.25,.42,.98,.0085,4,11),Zc(3e4,120,-13,-56,1.35,.7,1.5,.035,2,23),hd(900,36,3.4,-22,1.15,31),pp=fd(300,32,47),gd(),dd(150),xd(),yd(),lo,jn,Xa,dp);var Jn=new Ct(4,4,{type:un,samples:4}),vu=new Ct(4,4,{type:un,depthBuffer:!1}),go=()=>new Ct(4,4,{type:un,depthBuffer:!1}),Ui=go(),gu=go(),co=go(),xu=go(),yu=go(),s2="varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",il=(n,e)=>new En(new $e({uniforms:e,vertexShader:s2,fragmentShader:n,depthTest:!1,depthWrite:!1})),so=il(`uniform sampler2D t; uniform vec2 px,uL; uniform float uAs; varying vec2 v; void main(){ vec3 c=vec3(0.); float sky=0.; for(int i=0;i<4;i++){ vec2 o=vec2(i<2?-1.:1.,mod(float(i),2.)<.5?-1.:1.)*px; vec4 s=texture2D(t,v+o); float l=dot(s.rgb,vec3(.3,.6,.1)); c+=s.rgb*smoothstep(.62,1.5,l); sky+=step(.995,s.a)*min(l,2.5); }
  vec2 d=(v-uL)*vec2(uAs,1.); gl_FragColor=vec4(c*.25,sky*.25*exp(-dot(d,d)*11.)); }`,{t:{value:null},px:{value:new Me},uL:{value:new Me},uAs:{value:1.6}}),ro=il("uniform sampler2D t; uniform vec2 d; varying vec2 v; void main(){ vec4 c=texture2D(t,v)*.20; c+=(texture2D(t,v+d*1.4)+texture2D(t,v-d*1.4))*.165; c+=(texture2D(t,v+d*3.3)+texture2D(t,v-d*3.3))*.125; c+=(texture2D(t,v+d*5.2)+texture2D(t,v-d*5.2))*.075; c+=(texture2D(t,v+d*7.1)+texture2D(t,v-d*7.1))*.035; gl_FragColor=c; }",{t:{value:null},d:{value:new Me}}),au=il(`uniform sampler2D t; uniform vec2 uL; varying vec2 v; float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);} void main(){ vec2 d=(uL-v)/26.; vec2 p=v+d*h(v*700.); float a=0.,w=1.; for(int i=0;i<26;i++){ a+=texture2D(t,p).a*w; w*=.955; p+=d; } gl_FragColor=vec4(a/14.); }`,{t:{value:null},uL:{value:new Me}}),Za={on:!0};var r2=`uniform sampler2D tDiffuse,tB1,tB2,tSh; uniform vec3 uSh; uniform vec2 uDof; uniform float uT,uFade,uExp,uWet,uHz,uAs; uniform vec3 uTint; uniform vec2 uRon; uniform float uImp; uniform vec4 uCutL,uCutS,uCutC; uniform vec2 uRes; uniform sampler2D tVid,tK,tPl; uniform float uVid,uVa; varying vec2 v;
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
  c+=(h(v*900.+fract(uT))-.5)*.022; gl_FragColor=vec4(c*uFade,1.); }`,Fi=il(r2,{tDiffuse:{value:null},tB1:{value:null},tB2:{value:null},tSh:{value:null},uSh:{value:new L},uDof:{value:new Me},uT:{value:0},uFade:{value:1},uExp:{value:1.55},uWet:{value:0},uHz:{value:0},uTint:{value:new L(1,1,1)},uAs:{value:1.6},uRon:{value:new Me(-9,-9)},uImp:{value:0},uCutL:{value:new Je},uCutS:{value:new Je},uCutC:{value:new Je},tVid:{value:null},tK:{value:null},tPl:{value:null},uVid:{value:0},uVa:{value:1.54},uRes:{value:new Me(1,1)}}),Cs=1.3,Kt=0,Wt=0;function Tr(){if(Kt=innerWidth,Wt=innerHeight,!Kt||!Wt)return;let n=Math.min(devicePixelRatio||1,Cs);It.setPixelRatio(n),It.setSize(Kt,Wt,!1);let e=Math.round(Kt*n),t=Math.round(Wt*n);Jn.setSize(e,t),vu.setSize(e,t);for(let i of[Ui,gu,yu])i.setSize(e>>2,t>>2);for(let i of[co,xu])i.setSize(e>>3,t>>3);lt.aspect=Kt/Wt,lt.fov=mp=Kt/Wt<1.5?49:45,lt.updateProjectionMatrix()}addEventListener("resize",()=>{Tr(),xo()});var pn=qd({scene:zi,cam:lt,renderer:It,ron:vn,kat:Su,lil:pp,tor:ho,stars:is.group}),sl=!1,mp=45,Qn={apps:[],menu:[],games:[],insets:{}},Nt=[],Ni=null,gn="home",mn=0;var In=0,Tu=0,Au=0,Wa=0,qa=0,Ls=1,pi=20,Ps=!1,Ru=30,el=0,fo=-1,Kd=new L(0,1.42,6),vp=n=>Qn.apps.find(e=>e.id===n),Cu={rain:0,snow:0,cloud:0,temp:12,thunder:!1},po={lat:51.51,lon:-.13},Dn=null;function Pu(n,e,t){let i=Math.PI/180,s=n/864e5+24405875e-1-2451545,r=(280.46+.9856474*s)%360,a=(357.528+.9856003*s)%360*i,o=(r+1.915*Math.sin(a)+.02*Math.sin(2*a))*i,l=(23.439-4e-7*s)*i,c=Math.asin(Math.sin(l)*Math.sin(o)),u=Math.atan2(Math.cos(l)*Math.sin(o),Math.cos(o))/i,h=((280.46061837+360.98564736629*s+t-u)%360+540)%360-180;return{h:Math.asin(Math.sin(e*i)*Math.sin(c)+Math.cos(e*i)*Math.cos(c)*Math.cos(h*i))/i,rising:h<0}}var Fn=n=>new Oe(n),Jd={night:{moon:16771528,glow:9413542,mist:4939880,zen:726300,ink:857369,amb:[1,1,1],exp:1.55,clk:8327705},dusk:{moon:16759180,glow:11108492,mist:5068404,zen:1186360,ink:1053471,amb:[1.05,.98,1.12],exp:1.5,clk:3803670},sunset:{moon:16725776,glow:15764050,mist:8410730,zen:2763864,ink:1839642,amb:[1.5,1,.84],exp:1.22,clk:3998984},dawn:{moon:16741444,glow:15902864,mist:8159894,zen:2837108,ink:1579039,amb:[1.4,1.12,1.02],exp:1.22,clk:4852240},gold:{moon:16760937,glow:15646860,mist:9407628,zen:3498122,ink:2104346,amb:[1.9,1.55,1.12],exp:1.15,clk:7147528},day:{moon:16770992,glow:11848914,mist:7773356,zen:1923718,ink:1845803,amb:[2.1,2.05,1.75],exp:1.02,clk:9049618}},ct={moon:Fn(16771528),glow:Fn(9413542),mist:Fn(4939880),zen:Fn(726300),ink:Fn(857369),amb:new Oe(1,1,1),clk:Fn(8327705),exp:1.55,sun:0,day:0,warm:0,y:.262,tint:new L(1,1,1),frost:0,heat:0,wet:0},jd=[[0,.4,9313554,12076570,0,13220004,14207928,[1,1,1]],[0,.3,9313554,12076570,0,14857917,15847378,[1,1,.98]],[1,.55,15909836,16770278,.55,15243947,16503768,[.94,1.08,.9]],[1,1,15774656,16769252,1,15110052,16569562,[.8,1.16,.72]],[0,.22,5208620,8824900,1,3099174,6257728,[.72,1.22,.6]],[0,.2,5208620,8824900,1,2506783,5139510,[.7,1.2,.58]],[0,.2,5208620,8824900,1,2374686,4875827,[.78,1.16,.6]],[0,.24,5929516,10135620,1,2901024,6254132,[.92,1.1,.66]],[0,.55,10703386,13208106,1,6244896,9071148,[1.08,1.02,.74]],[0,1,9378320,13652506,1,6167056,10239768,[1.16,.98,.74]],[0,1,9376272,12859924,.8,5772302,9384472,[1.1,.97,.82]],[0,.55,9313554,12076570,0,9180944,12076570,[1,1,1]]];function gp(n){let e=n/864e5+24405875e-1-2451545,t=Math.PI/180,i=(357.528+.9856003*e)*t,s=280.46+.9856474*e+1.915*Math.sin(i)+.02*Math.sin(2*i),r=(134.963+13.064993*e)*t,a=(297.85+12.190749*e)*t,l=((218.316+13.176396*e+6.289*Math.sin(r)+1.274*Math.sin(2*a-r)+.658*Math.sin(2*a)-.186*Math.sin(i)+.214*Math.sin(2*r)-s)%360+360)%360;return{angle:l,lit:(1-Math.cos(l*t))/2}}var xp=!1,$a=6,fi=-1,uo=1,Us=null;function o2(){let n=new Date,e=Dn?.month!=null?Dn.month+.5:n.getMonth()+(n.getDate()-1)/31,t=Math.floor(e+12-.5)%12,i=(t+1)%12,s=(e+12-.5)%1,r=jd[t],a=jd[i],o=h=>r[h]+(a[h]-r[h])*s,l=(h,f)=>h.copy(Fn(r[f])).lerp(Fn(a[f]),s),c=s<.5?r[0]:a[0],u=s<.5?r:a;return _r.uPet.value=c,_r.uMuch.value=o(1),_r.cA.value.copy(Fn(u[2])),_r.cB.value.copy(Fn(u[3])),eo.uLeaf.value=o(4),l(eo.cL1.value,5),l(eo.cL2.value,6),Ee.uGreen.value.set(...[0,1,2].map(h=>r[7][h]+(a[7][h]-r[7][h])*s)),e}function a2(n){let e=di?.wx||Cu,t=1-ct.day,i=1-mt(e.rain*3+e.snow*3,0,1),s=o2(),r=mt((e.temp-11)/5,0,1)*mt((s-4.4)/.8,0,1)*mt((8.4-s)/.8,0,1);lo.material.uniforms.uAmt.value+=(r*i*(1-ct.sun)-lo.material.uniforms.uAmt.value)*(1-Math.exp(-n*.6)),lo.visible=lo.material.uniforms.uAmt.value>.01;let a=jn.material.uniforms;if(fi<0)$a-=n,$a<0&&(ct.sun>.5&&i>.7&&!Qe.active&&(fi=0,uo=Math.random()<.7?1:-1,a.uDir.value=uo,jn.userData={y:8.5+Math.random()*5,z:-34-Math.random()*16,v:4.6+Math.random()*1.4}),$a=(di?.low?16:45)+Math.random()*(di?.low?20:60));else{fi+=n;let u=jn.userData,h=-44+fi*u.v;a.uAt.value.set(In+h*uo,u.y+h*.035+Math.sin(fi*.5)*.35,u.z),a.uSz.value=1.05,jn.visible=!0,h>46&&(fi=-1,jn.visible=!1)}let o=new L(vn.position.x,vn.position.y+2.1,vn.position.z);lt.updateMatrixWorld(),o.project(lt),Us=[(o.x+1)/2*Kt,(1-o.y)/2*Wt],Fi.material.uniforms.uRon.value.set((o.x+1)/2,(o.y+1)/2+.012);let l=(Tu+1)/2*Kt-Us[0],c=(Au+1)/2*Wt-Us[1];vn.userData.update(n,{away:!Qe.active&&(Dn?.away??xp),wet:e.rain>.05||e.snow>.05,near:Qe.active||_u>0&&pi-_u<4&&!document.body.classList.contains("open"),lx:Qe.active?0:mt(l/Kt*1.5,-.75,.75),ly:Qe.active?0:mt(c/Wt*.5,-.22,.16),lamp:mt(1-ct.day*1.6,0,1)*(1-ct.warm*.35)})}var _u=-99,Qd=!1,yn={x:0,z:0,s:0,ok:!1},oo=new L;function l2(n,e){if(gn!=="home"||document.body.classList.contains("open"))return;if(oo.set(n/Kt*2-1,1-e/Wt*2,.5).unproject(lt).sub(lt.position).normalize(),oo.y>-.03){yn.ok=!1;return}let t=.3,i=0,s=0;for(let r=0;r<3;r++){let a=(t-lt.position.y)/oo.y;i=lt.position.x+oo.x*a,s=lt.position.z+oo.z*a,t=Ln(i,s)+.35}if(lt.position.z-s>22){yn.ok=!1;return}yn.ok&&(yn.s=Math.min(1,yn.s+Math.hypot(i-yn.x,s-yn.z)*.55)),yn.x=i,yn.z=s,yn.ok=!0}var yp=(n,e)=>Us&&gn==="home"&&!document.body.classList.contains("open")&&Math.abs(n-Us[0])<Wt*.045&&Math.abs(e-Us[1])<Wt*.07,di=null,Mu=!0;function mo(){let n=Dn?.sun!=null?{h:Dn.sun,rising:!!Dn.rising}:Pu(Date.now(),po.lat,po.lon),e=n.rising?"dawn":"sunset",t=[[-11,"night"],[-5,"dusk"],[-.5,e],[3,e],[7,"gold"],[11,"day"]],i=0;for(;i<t.length-1&&n.h>t[i+1][0];)i++;let s=Jd[t[i][1]],r=Jd[(t[i+1]||t[i])[1]],a=i<t.length-1?mt((n.h-t[i][0])/(t[i+1][0]-t[i][0]),0,1):0,o={sun:n.h>-4?1:0,exp:s.exp+(r.exp-s.exp)*a,day:mt((n.h-2)/8,0,1),warm:mt((n.h+7)/5,0,1)*mt((11-n.h)/6,0,1),low:n.h>-3&&n.h<7},l=Dn?.phase!=null?{angle:Dn.phase,lit:(1-Math.cos(Dn.phase*Math.PI/180))/2}:gp(Date.now());Ee.uPhase.value.set(-Math.cos(l.angle*Math.PI/180),Math.sin(l.angle*Math.PI/180)),Ee.uLit.value=.3+.7*l.lit;for(let v of["moon","glow","mist","zen","ink","clk"])o[v]=Fn(s[v]).lerp(Fn(r[v]),a);o.amb=new Oe(...s.amb).lerp(new Oe(...r.amb),a);let c=[[-11,.262],[-4.01,-.17],[-4,-.17],[-.8,.035],[4,.125],[10,.25],[30,.285]],u=0;for(;u<c.length-2&&n.h>c[u+1][0];)u++;o.y=c[u][1]+(c[u+1][1]-c[u][1])*mt((n.h-c[u][0])/(c[u+1][0]-c[u][0]),0,1);let h=Dn?.wx||Cu,f=window.__fightClear?{...h,rain:0,snow:0,cloud:.3,thunder:!1}:h,m=v=>{let x=v.r*.3+v.g*.55+v.b*.15;return v.lerp(new Oe(x*.93,x*1,x*1.06),mt(f.cloud,0,1)*(.3+.25*o.day)+.15*f.rain)};for(let v of["glow","mist","zen"])m(o[v]);o.zen.lerp(o.mist,f.cloud*.35*o.day),o.exp*=1-.12*f.rain*(.4+.6*o.day)-.05*f.cloud*o.day,o.amb.multiplyScalar(1-.16*f.cloud*o.day-.12*f.rain*o.day),o.frost=mt((3.5-f.temp)/4,0,1),o.heat=mt((f.temp-23)/8,0,1),o.wet=mt(f.rain*1.15,0,1),o.tint=new L(1+.07*o.heat-.05*o.frost,1+.015*o.heat,1-.1*o.heat+.06*o.frost),o.wx=f,di=o}var lu=0,cu=0,ep=!1;function c2(n){!!window.__fightClear!==ep&&(ep=!!window.__fightClear,mo()),di||mo();let e=Mu?1:1-Math.exp(-n*.9);Mu=!1;for(let s of["moon","glow","mist","zen","ink","clk","amb"])ct[s].lerp(di[s],e);for(let s of["exp","sun","day","warm","frost","heat","wet"])ct[s]+=(di[s]-ct[s])*e;ct.y+=(di.y-ct.y)*e,ct.tint.lerp(di.tint,e),Ee.cMoon.value.copy(ct.moon),Ee.cGlow.value.copy(ct.glow),Ee.cMist.value.copy(ct.mist),Ee.cZen.value.copy(ct.zen),Ee.cInk.value.copy(ct.ink),Ee.cClk.value.copy(ct.clk),Ee.uAmb.value.copy(ct.amb),Ee.uSun.value=ct.sun,Ee.uDay.value=ct.day,Ee.uWarm.value=ct.warm,Ee.uFrost.value=ct.frost,Ee.uHeat.value=ct.heat,Ee.uMoon.value.set(.118,ct.y,-1).normalize();let t=di.wx;Ee.uRain.value+=(t.rain-Ee.uRain.value)*e,Ee.uSnow.value+=(t.snow-Ee.uSnow.value)*e,Ee.uCloud.value+=(t.cloud-Ee.uCloud.value)*e,t.thunder&&!Oi?(pi>lu&&(lu&&(cu=1),lu=pi+5+Math.random()*13),cu*=Math.exp(-n*5),Ee.uFlash.value=cu*(.55+.45*Math.sin(pi*47))):Ee.uFlash.value=0,Ee.uFlash.value+=Qe.flash;let i=Fi.material.uniforms;i.uExp.value=ct.exp*(1-.24*Qe.dim),i.uWet.value=ct.wet,i.uHz.value=ct.heat,i.uTint.value.copy(ct.tint),i.uAs.value=lt.aspect}setInterval(mo,2e4);var u2=n=>{if(!Nt.length)return Na;let e=mt(Math.floor(n),0,Nt.length-1),t=Math.min(e+1,Nt.length-1);return Nt[e].x+(Nt[t].x-Nt[e].x)*(n-e)};function vo(n){let e=Qe.tick(n);is.tick(n,pi,Qe.active),n*=e,Qe.world(n),Xa.visible=Qe.age>=0,Xa.material.uniforms.uAge.value=Qe.age,Xa.material.uniforms.uFrom.value.copy(Qe.from),Qe.hits===1&&!Qd&&fi<0&&ct.sun>.5&&Ee.uRain.value<.1&&(uo=1,jn.material.uniforms.uDir.value=1,jn.userData={y:9.5,z:-40,v:10},fi=1.1),Qd=Qe.hits>0,Fi.material.uniforms.uImp.value=Qe.impact>2?3+ct.day:Qe.impact;{let u=Fi.material.uniforms;u.uCutL.value.copy(Qe.L),u.uCutS.value.copy(Qe.S),u.uCutC.value.copy(Qe.C),u.uRes.value.set(innerWidth,innerHeight)}pn.tick(n),pn.active&&(Fi.material.uniforms.uImp.value=pn.impact()),pi+=n,Ee.uTime.value=pi,Fi.material.uniforms.uT.value=pi,c2(n),yn.s*=Math.exp(-n*1.5);let t=Ee.uPtr.value,i=1-Math.exp(-n*14);t.x+=(yn.x-t.x)*i,t.y+=(yn.z-t.y)*i,t.z=Oi?0:yn.s;let s=1-Math.exp(-n*3.2);{let u=Qe.filmOn,h=u?Math.max(s,1-Math.exp(-n*4)):s;Wa+=((u?0:Tu)-Wa)*h,qa+=((u?0:Au)-qa)*h}let r=gn==="games"?u2(mn)-1.25:0;In+=(r-In)*(1-Math.exp(-n*(gn==="games"&&In>Na-4?5.5:2.6))),Math.abs(r-In)<5e-4&&(In=r),Ls<1&&(Ls=Math.min(1,Ls+n/3.4));let a=i2(Ls),o=mt(In/8,0,1),l=Kd.z-o*.35;lt.position.set(In+Wa*.16+(1-a)*.95,Kd.y+qa*-.07+(1-a)*.35+Math.sin(pi*.35)*.012,l-(1-a)*1.75),Qe.active&&lt.position.add(Qe.camOff),lt.rotation.set(Ff.degToRad(5.6+(1-a)*7)-qa*.012+o*.03,-Wa*.022,(1-a)*.05,"YXZ");{let u=Qe.zoom;if(Ee.uZoom.value=window.__noclock?1:u,u>0){let f=Qe.look.clone().sub(lt.position);lt.rotation.x+=(Math.atan2(f.y,Math.hypot(f.x,f.z))-lt.rotation.x)*u,lt.rotation.y+=(Math.atan2(-f.x,-f.z)-lt.rotation.y)*u}let h=mp*(1-(window.__zk||.6)*u);Math.abs(lt.fov-h)>1e-4&&(lt.fov=h,lt.updateProjectionMatrix())}pn.camera(),Ee.uCam.value.copy(lt.position),Ee.uHillX.value=5+In*.86,Ee.uLow.value=o;let c=Ee.uHillX.value;ho.position.set(c-2.6,Ln(c-2.6,-41)-.15,-41),ho.rotation.y=.34,vn.position.set(c+2.7,Ln(c+2.7,-37.5)+.25,-37.5),vn.scale.setScalar(1.35),mu.position.set(c-11.2,Ln(c-11.2,-42)-.2,-42),mu.scale.setScalar(1.16),a2(n),Su.visible=In<6&&Qe.shown&&!window.__noclock,vn.visible=!window.__noronin,h2(Ka?Qe.hideRonin?0:Qe.ronA:1),Ni&&(Ni.visible=In>2.5,Ni.children.forEach((u,h)=>{let f=u.userData.u.uHot;f.value+=((gn==="games"&&(h===fo||fo<0&&h===Math.round(mn))?1:0)-f.value)*(1-Math.exp(-n*8))}))}var tp=1,uu=[];function h2(n){if(n!==tp){uu.length||vn.traverse(e=>{if(e.isMesh&&!e.userData.lamp){let t=e.material;uu.push([e,t,e.renderOrder,{blending:t.blending,blendSrc:t.blendSrc,blendDst:t.blendDst,blendSrcAlpha:t.blendSrcAlpha,blendDstAlpha:t.blendDstAlpha}])}});for(let[e,t,i,s]of uu)if(e.layers.set(n>0?0:31),n>=1)Object.assign(t,s),e.renderOrder=i;else{let r=s.blendDst===bt;Object.assign(t,{blending:Zt,blendSrc:Dc,blendDst:r?bt:Uc,blendSrcAlpha:Ms,blendDstAlpha:bt,blendAlpha:n}),e.renderOrder=Math.max(i,1)}tp=n}}var hu=new L,br=null,Er=null,Sr=null,Ka=!1,np=new Oe;function Ar(){let n=Fi.material.uniforms;It.setRenderTarget(Jn),pn.solo||It.render(zi,lt);let e=pn.active?vu:Jn;if(pn.active&&pn.render(Jn,vu),Za.on){hu.copy(Ee.uMoon.value).multiplyScalar(300).add(lt.position).project(lt);let i=hu.x*.5+.5,s=hu.y*.5+.5,r=(c,u)=>{It.setRenderTarget(u),c.render(It)};so.material.uniforms.t.value=e.texture,so.material.uniforms.px.value.set(1/Jn.width,1/Jn.height),so.material.uniforms.uL.value.set(i,s),so.material.uniforms.uAs.value=lt.aspect,r(so,Ui);let a=ro.material.uniforms;a.t.value=Ui.texture,a.d.value.set(1/Ui.width,0),r(ro,gu),a.t.value=gu.texture,a.d.value.set(0,1/Ui.height),r(ro,Ui),a.t.value=Ui.texture,a.d.value.set(1/co.width,0),r(ro,co),a.t.value=co.texture,a.d.value.set(0,1/co.height),r(ro,xu),au.material.uniforms.t.value=Ui.texture,au.material.uniforms.uL.value.set(i,s),r(au,yu);let o=(ct.sun>.5?.2+.4*ct.warm:.13*Ee.uLit.value)*(1-.85*Ee.uCloud.value),l=Ee.cMoon.value;n.uSh.value.set(l.r*o,l.g*o,l.b*o),n.uDof.value.set(.0085/lt.aspect,.0085),n.tB1.value=Ui.texture,n.tB2.value=xu.texture,n.tSh.value=yu.texture}else n.uSh.value.set(0,0,0),n.uDof.value.set(0,0),n.tB1.value=n.tB2.value=n.tSh.value=_p;Qe.filmOn&&!br&&(br=new ma(Qe.vid),br.colorSpace=Ot),Ka=!!(br&&br.version>2&&Qe.filmOn),Qe.texReady=Ka;let t=Ka?Qe.filmA:0;if(n.uVid.value=t,t>0){Er||(Er=new Ct(Math.ceil(Jn.width/2),Math.ceil(Jn.height/2))),Er.width!==Math.ceil(Jn.width/2)&&Er.setSize(Math.ceil(Jn.width/2),Math.ceil(Jn.height/2));let i=Qe.vid;i.videoWidth&&(n.uVa.value=i.videoWidth/i.videoHeight),Ya.material.uniforms.uKOnly.value=1,It.getClearColor(np);let s=It.getClearAlpha();It.setClearColor(0,1),It.setRenderTarget(Er),It.clear(),It.render(Ya,lt),It.setClearColor(np,s),Ya.material.uniforms.uKOnly.value=0,n.tVid.value=br,n.tK.value=Er.texture;let r=Qe.plate;r&&(!Sr||Sr.image!==r)&&(Sr?.dispose(),Sr=new hn(r),Sr.colorSpace=Ot),n.tPl.value=Sr}n.tDiffuse.value=e.texture,It.setRenderTarget(null),Fi.render(It),pn.active&&pn.top(Kt,Wt)}var _p=new Ji(new Uint8Array(4),1,1);_p.needsUpdate=!0;var Ja=0,ja=0,fu=0,wu=1.3,Un=[];window.__pace=Un;function Mp(n){if(requestAnimationFrame(Mp),Un.push(-n),Ps||!Kt||en.on||ss.gate.busy||pn.rest)return;let e=pn.active?120:Ru;if(n<fu-5)return;fu=Math.max(fu+1e3/e,n);let t=Math.min(.1,(n-el)/1e3);el=n;let i=performance.now();vo(t);let s=performance.now();Ar(),Un.push(n,s-i,performance.now()-s),Un.length>4e3&&(Un.length=0),Ja++,n-ja>2e3&&(window.__fps=Ja/(n-ja)*1e3,Ja=0,ja=n)}function Lu(n,e,t,i){n.innerHTML="";let s=document.createElement("span");s.className="ink-stroke";let r=document.createElement("span");r.className="lbl",r.textContent=e;let a=r.cloneNode(!0);a.className="lbl over",a.ariaHidden="true",n.append(s,r,a),n._s=t}function Iu(n){let e=n.querySelector(".lbl");if(!e)return;let t=parseFloat(getComputedStyle(n).fontSize),i=Math.round(e.offsetWidth+t*1.7),s=Math.round(t*1.95),r=n.querySelector(".ink-stroke");r.style.cssText=`width:${i}px;height:${s}px;left:${-t*.75}px;top:${(n.offsetHeight-s)/2}px`,r.innerHTML=wd(i,s,n._s,n.classList.contains("red")?"#a8171b":"#f3eee2")}function xo(){document.querySelectorAll(".ink").forEach(Iu)}function hi(n,e,t,i=""){let s=document.createElement("button");return s.className="ink "+i,Lu(s,n,e),s.onclick=t,s}function f2(n,e){if(Oi||en.on)return;let t=Ye("#cut");t.style.setProperty("--x",n+"px"),t.style.setProperty("--y",e+"px"),t.classList.remove("go"),t.offsetWidth,t.classList.add("go")}function rl(n,e,t){f2(e??Kt/2,t??Wt/2),setTimeout(()=>ti({type:"launch",id:n}),Oi?0:170)}var en=$d({still:Oi,sun:()=>Dn?.sun??Pu(Date.now(),po.lat,po.lon).h,rate:()=>Ru,sharp:()=>Cs<wu?1.3:2,held:()=>Ps,log:n=>ti({type:"log",msg:n})});function bu(n){let e=n==="wave";e!==en.on&&(Qe.active&&e&&mi("home"),e?en.show():en.hide(),Qn.apps.length&&document.body.classList.add("ready"),e||(Mu=!0,el=performance.now()-40,Tr(),setTimeout(()=>ss.warm(),1200)),xo())}new URLSearchParams(location.search).get("desk")==="wave"&&bu("wave");var ss=Vd({send:ti,still:Oi,wave:en,expand:pn,warm:()=>pn.prepare(vo,Ar),snap:()=>{Ar();let n=document.createElement("canvas"),e=It.domElement;return n.width=e.width,n.height=e.height,n.getContext("2d").drawImage(e,0,0),n}}),d2=()=>{let n=hi("ASFA",45,()=>ss.enter(),"red");return n.addEventListener("pointerenter",()=>ss.warm()),n};setTimeout(()=>ss.warm(),9e3);var ip=Wd({open:n=>ss.enter(n)});function sp(){let n=Ye("#menu");n.innerHTML="",Qn.menu.map(vp).filter(Boolean).slice(0,8).forEach((r,a)=>n.append(hi(r.name,a+3,o=>rl(r.id,o.clientX||void 0,o.clientY||void 0))));let e=Ye("#foot");e.innerHTML="";{sl&&e.append(hi("Games",41,()=>mi("games"),"red"));{let r=hi("Today",46,()=>tl(),"red");r.id="todayb",r.ariaExpanded="false",e.append(r)}tl(!1),e.append(hi("All apps",42,()=>ei(!0),"red"),hi("Notes",44,()=>is.panel(!0),"red"),d2(),hi("Power",43,()=>Qa(!0),"red"))}let t=Ye("#power");t.innerHTML="",[["Lock","lock"],["Sleep","sleep"],["Restart","restart"],["Shut down","shutdown"]].forEach(([r,a],o)=>t.append(hi(r,61+o,()=>{Qa(!1),ti({type:"power",action:a})},"red"))),t.append(hi("Cancel",66,()=>Qa(!1)));let i=document.documentElement.style,s=Qn.insets||{};for(let r of["top","bottom","left","right"])i.setProperty("--"+r,(s[r]||0)+"px");xo()}function tl(n=!document.body.classList.contains("today")){document.body.classList.toggle("today",n);let e=Ye("#todayb");e&&(e.ariaExpanded=String(n))}addEventListener("click",n=>{n.target.closest?.("#todayb,#home header")||tl(!1)},!0);function Qa(n){document.body.classList.toggle("power",n),xo(),Ye(n?"#power":"#foot").firstElementChild?.focus({preventScroll:!0}),document.activeElement?.blur()}function p2(n){let e=Ye("#song");if(document.body.classList.toggle("music",!!n),!n)return;let t=n.name||"Nothing playing";Ye("#title").textContent!==t&&(Ye("#title").textContent=t,e.classList.remove("swap"),e.offsetWidth,e.classList.add("swap")),Ye("#artist").textContent=n.artist||n.app||"",e.classList.toggle("paused",!n.playing),_2(!!n.playing)}function m2(n){let e=[];if(n.place&&(po=n.place),n.weather){e.push(`${Math.round(n.weather.temp)}\xB0 ${n.weather.text}`);let t=n.weather;Object.assign(Cu,{rain:t.rain,snow:t.snow,cloud:t.cloud,temp:t.temp,thunder:!!t.thunder})}mo(),en.on&&en.light(),n.battery!=null&&e.push(`Battery ${n.battery}%${n.charging?", charging":""}`),Ye("#wx").innerHTML="",e.forEach(t=>{let i=document.createElement("p");i.textContent=t,Ye("#wx").append(i)})}var rp=0;async function v2(){if(!sl)return;let n=++rp,e=Qn.genres||{};Nt=Qn.games.map(vp).filter(Boolean).map(s=>({...s,genre:e[s.id]||"Other"})).sort((s,r)=>s.genre.localeCompare(r.genre)),Nt.push({name:"Add a game",add:!0});let t=Na;Nt.forEach((s,r)=>{r&&(t+=_d+(s.genre!==Nt[r-1].genre?.75:0)),s.x=t});let i=await Md(Nt);n===rp&&(Ni&&(zi.remove(Ni),Ni.traverse(s=>{s.geometry?.dispose(),s.material&&(s.material.uniforms?.uT?.value?.dispose(),s.material.dispose())})),Ni=i,zi.add(i),mn=mt(mn,0,Nt.length-1),ol())}var Eu=-9;function ol(){let n=mt(Math.round(mn),0,Nt.length-1);if(n===Eu&&Ye("#gname").dataset.n===Nt[n]?.name)return;Eu=n;let e=Nt[n];if(!e)return;let t=Ye("#gname");t.dataset.n=e.name,t.textContent=e.name,t.classList.remove("in"),t.offsetWidth,t.classList.add("in"),Ye("#gcount").textContent=e.add?"Choose what hangs here":`${e.genre}, ${n+1} of ${Nt.length-1}`,Lu(Ye("#gplay"),e.add?"Choose a game":"Play "+e.name,77),Iu(Ye("#gplay"))}function mi(n){n===gn||n==="games"&&!sl||(gn=n,document.body.dataset.view=n,fo=-1,n==="games"&&(Eu=-9,ol(),xo()))}function Du(n,e,t){let i=Nt[n];i&&(i.add?ti({type:"settings"}):rl(i.id,e,t))}Ye("#gplay").onclick=n=>Du(Math.round(mn),n.clientX||void 0,n.clientY||void 0);Ye("#gback").onclick=()=>mi("home");Lu(Ye("#gback"),"Back",88);var Is=0,Ds=[],wp=0,op=0,g2=document.querySelector(".rod.a"),x2=document.querySelector(".rod.b");function ns(n,e,t){wp=n;let i=Ye("#roll"),s=i.offsetWidth,r=74-34*Math.max(0,n),a=r/2+(s/2-r/2)*n,o=s/2-a,l=(a*1).toFixed(1);i.style.visibility=e>=1?"hidden":"visible",i.style.transform=`translateY(${(-e*46).toFixed(1)}vh) rotate(${(e*-7).toFixed(2)}deg)`,i.style.opacity=mt((1-e)*3,0,1),Ye("#sheet").style.clipPath=Ye("#under").style.clipPath=`inset(-60px ${o.toFixed(1)}px)`;for(let[u,h,f]of[[g2,o-r/2,-1],[x2,s-o-r/2,1]])u.style.setProperty("--x",h.toFixed(1)+"px"),u.style.setProperty("--w",r.toFixed(1)+"px"),u.style.setProperty("--o",f*l+"px"),u.style.setProperty("--c",(.35+.65*(1-n)).toFixed(2));let c=Ye("#tie").style;c.opacity=n>.02?0:mt((1-t)*2,0,1),c.transform=`translateY(${(t*70).toFixed(1)}px) rotate(${(t*24).toFixed(1)}deg) scaleX(${(1+t*.35).toFixed(2)})`}function y2(n,e){let t=++op,i=performance.now(),s=wp,r=f=>f<.5?4*f*f*f:1-Math.pow(-2*f+2,3)/2,a=Ye("#roll").style.visibility!=="visible";if(Oi){ns(n?1:0,n?0:1,1);return}let o=n&&a?e?120:330:0,l=n&&a?e?60:210:0,c=n?(e?420:900)*(1-s*.6):520*Math.max(.3,s),u=n?0:260,h=f=>{if(t!==op)return;let m=Math.max(0,f-i);if(n)if(m<o)ns(0,Math.pow(1-m/o,3)*.999,0);else if(m<o+l)ns(0,0,(m-o)/l);else{let v=mt((m-o-l)/c,0,1);if(ns(s+(1-s)*(1-Math.pow(1-v,3.4)+Math.sin(v*Math.PI)*0),0,1),v>=1)return}else{let v=mt(m/c,0,1);if(v<1)ns(s*(1-r(v)),0,1);else{let x=mt((m-c)/u,0,1);if(ns(0,x*x,x<1?0:1),x>=1)return}}requestAnimationFrame(h)};h(i)}addEventListener("resize",()=>{document.body.classList.contains("open")&&ns(1,0,1)});function ei(n,e=""){let t=document.body.classList.contains("open");document.body.classList.toggle("open",n),n&&(Ye("#find").value=e,bp()),n!==t&&y2(n,!!e),n?Ye("#find").focus({preventScroll:!0}):Ye("#find").blur()}var ap=null,du=(n,e,t)=>hi(n,e,()=>ti({type:"music",action:t}));function _2(n){if(n===ap)return;ap=n;let e=Ye("#sc");e.innerHTML="",e.append(du("Back",71,"previous"),du(n?"Pause":"Play",72,"toggle"),du("Next",73,"next")),e.querySelectorAll(".ink").forEach(Iu)}function bp(){let n=Ye("#find").value.trim().toLowerCase();Ds=Qn.apps.filter(t=>t.name.toLowerCase().includes(n)).sort((t,i)=>n&&i.name.toLowerCase().startsWith(n)-t.name.toLowerCase().startsWith(n)||t.name.localeCompare(i.name)),Is=0;let e=Ye("#grid");e.innerHTML="",Ds.forEach((t,i)=>{let s=document.createElement("button");s.className="app";let r=t.icon?Object.assign(new Image,{src:t.icon,alt:"",loading:"lazy"}):Object.assign(document.createElement("i"),{textContent:t.name[0]}),a=document.createElement("span");a.textContent=t.name,s.append(r,a),s.onclick=o=>{ei(!1),rl(t.id,o.clientX||void 0,o.clientY||void 0)},e.append(s)}),Ye("#none").hidden=!!Ds.length,Ep()}function Ep(){[...Ye("#grid").children].forEach((n,e)=>{n.classList.toggle("sel",e===Is),e===Is&&n.scrollIntoView({block:"nearest"})})}Ye("#find").oninput=bp;Ye("#shade").onclick=()=>ei(!1);Ye("#close").onclick=()=>ei(!1);addEventListener("keydown",n=>{if(document.body.classList.contains("open")){let e=Math.max(1,getComputedStyle(Ye("#grid")).gridTemplateColumns.split(" ").length),t={ArrowRight:1,ArrowLeft:-1,ArrowDown:e,ArrowUp:-e}[n.key];if(n.key==="Escape")ei(!1);else if(t&&Ds.length)n.preventDefault(),Is=mt(Is+t,0,Ds.length-1),Ep();else if(n.key==="Enter"&&Ds[Is]&&n.target.id!=="close"){n.preventDefault();let i=Ds[Is];ei(!1),rl(i.id)}return}if(!(n.metaKey||n.ctrlKey)){if(n.key==="Escape"&&document.body.classList.contains("today")){tl(!1);return}if(document.body.classList.contains("power")&&n.key==="Escape"){Qa(!1);return}if(gn==="games"){n.key==="ArrowRight"?nl(Math.round(mn)+1):n.key==="ArrowLeft"?nl(Math.round(mn)-1):n.key==="Escape"?mi("home"):n.key==="Enter"&&n.target.tagName!=="BUTTON"?Du(Math.round(mn)):/^[a-z0-9]$/i.test(n.key)&&(n.preventDefault(),ei(!0,n.key));return}if(n.key==="ArrowRight")mi("games");else if(n.key==="ArrowDown"||n.key==="ArrowUp"){n.preventDefault();let e=[...document.querySelectorAll("#menu button,#foot button,#power button")].filter(i=>i.offsetParent&&getComputedStyle(i).visibility!=="hidden"),t=e.indexOf(document.activeElement);e[(t+(n.key==="ArrowDown"?1:-1)+e.length)%e.length]?.focus()}else/^[a-z0-9]$/i.test(n.key)&&(n.preventDefault(),ei(!0,n.key))}});var lp;function nl(n){mn=mt(n,0,Nt.length-1),ol()}var ts=0,ao=0,cp=0,up=0;addEventListener("wheel",n=>{if(document.body.classList.contains("open"))return;let e=Math.abs(n.deltaX)>Math.abs(n.deltaY)?n.deltaX:n.deltaY,t=performance.now(),i=t-cp,s=Math.abs(e)>up*1.6+12;if(cp=t,up=Math.abs(e),ao){if(i<130&&!(s&&t-ao>350))return;ao=0}if(gn==="home"){if(!sl)return;ts=e>0?ts+e:0,ts>60&&(ts=0,mn=0,mi("games"),ao=t);return}if(mn<=0&&e<0){ts+=e,ts<-160&&(ts=0,mi("home"),ao=t);return}ts=0,mn=mt(mn+mt(e,-70,70)*.0024,0,Nt.length-1),ol(),clearTimeout(lp),lp=setTimeout(()=>nl(Math.round(mn)),170)},{passive:!0});var hp=new Sa;function Sp(n,e){if(gn!=="games"||!Ni)return-1;hp.setFromCamera(new Me(n/Kt*2-1,1-e/Wt*2),lt);let t=hp.intersectObjects(Ni.children.map(i=>i.userData.hit))[0];return t?t.object.userData.k:-1}var pu=null;function Tp(n,e){Tu=n/Kt*2-1,Au=e/Wt*2-1,_u=pi,en.on||l2(n,e);let t=document.elementFromPoint(n,e),i=t&&t.closest&&t.closest(".ink,.app");if(i!==pu&&(pu?.classList.remove("hot"),pu=i,i?.classList.add("hot")),en.on){en.look(n,e,i?[...document.querySelectorAll("#menu .ink")].indexOf(i):-1);let a=i?"pointer":"";document.body.style.cursor!==a&&(document.body.style.cursor=a);return}fo=i||document.body.classList.contains("open")?-1:Sp(n,e);let s=gn==="home"&&!i?is.move(n,e):is.move(-1e5,-1e5),r=i||fo>=0||s||yp(n,e)||!Qe.active&&gn==="home"&&Qe.hit(n,e,Kt,Wt)?"pointer":"";document.body.style.cursor!==r&&(document.body.style.cursor=r)}addEventListener("pointermove",n=>Tp(n.clientX,n.clientY));Ye("#scene").addEventListener("click",n=>{if(gn==="home"&&!Oi&&!document.body.classList.contains("open")&&Qe.hit(n.clientX,n.clientY,Kt,Wt)){Qe.start();return}if(gn==="home"&&is.click(n.clientX,n.clientY))return;if(yp(n.clientX,n.clientY)){vn.userData.bow();return}let e=Sp(n.clientX,n.clientY);e>=0&&Du(e,n.clientX,n.clientY)});addEventListener("contextmenu",n=>n.preventDefault());function Ap(){let n=new Date,e=n.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"});Ye("#time").textContent=e,sd(e),Ye("#date").textContent=n.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"}),setTimeout(Ap,(60-n.getSeconds())*1e3+30)}function fp(){if(mi("home"),ei(!1),en.on){Ye("#intro").style.display="none",en.print(),document.body.classList.add("ready");return}if(Oi){Ls=1,document.body.classList.add("ready");return}Ls=0,In=0,document.body.classList.remove("ready","cutting");let n=Ye("#intro");n.style.display="block",n.offsetWidth,document.body.classList.add("cutting"),setTimeout(()=>document.body.classList.add("ready"),1500),setTimeout(()=>{n.style.display="none",document.body.classList.remove("cutting")},2300)}window.ronin={async receive(n){if(n.type==="asfaClosed"){ss.back();return}if(n.type==="desk"){bu(n.name);return}if(n.type==="morning"){ip.receive(n);return}if(n.type==="vault"||n.type==="noteText"){is.receive(n);return}if(n.type==="init"){let e=!Qn.apps.length;Qn=n,sp(),await v2(),e&&(n.intro?fp():(Ye("#intro").style.display="none",document.body.classList.add("ready")))}else n.type==="insets"?(Qn.insets=n.insets,sp()):n.type==="pause"?(Ps=n.on,Ps||(el=performance.now()-40,ja=performance.now(),Ja=0)):n.type==="power"?(Ru=n.low?24:30,Cs=n.low?Math.min(1,wu):wu,Tr()):n.type==="status"?m2(n):n.type==="away"?xp=n.on:n.type==="preview"?(Dn=n.look,fi=-1,$a=4,jn.visible=!1,mo(),en.on&&en.light(),Ye("#pv").textContent=n.label?`Preview: ${n.label}`:""):n.type==="music"?p2(n.track):n.type==="intro"?fp():n.type==="move"?Tp(n.x,n.y):n.type==="home"&&(ei(!1),mi("home"))},L:{cam:lt,ron:vn,kat:Su,scene:zi},xp:pn,wave:en,desk:bu,go:mi,snap:nl,scroll:ei,poseScroll:ns,duel:Qe,vault:is,asfa:ss,morning:ip,post:Za,grade:Fi,pace(){let n=Un.filter(r=>r<0).map(r=>-r),e=[];for(let r=1;r<n.length;r++)e.push(n[r]-n[r-1]);let t=[];for(let r=0;r<Un.length;r++)Un[r]>0&&Un[r]>1e3&&(t.push([Un[r],Un[r+1],Un[r+2]]),r+=2);let i=[];for(let r=1;r<t.length;r++)i.push(t[r][0]-t[r-1][0]);let s=(r,a)=>(r=[...r].sort((o,l)=>o-l),+(r[Math.floor(r.length*a)]||0).toFixed(1));return JSON.stringify({raf:[s(e,.5),s(e,.95)],frame:[s(i,.5),s(i,.9),s(i,.99)],step:[s(t.map(r=>r[1]),.5),s(t.map(r=>r[1]),.95)],draw:[s(t.map(r=>r[2]),.5),s(t.map(r=>r[2]),.95)],n:i.length})},sunHeight:Pu,moonPhase:gp,bow(){vn.userData.bow()},ron:()=>({...vn.userData.S,xy:Us}),flyNow(){fi=5.5,uo=1,jn.material.uniforms.uDir.value=1,jn.userData={y:10,z:-38,v:5}},step:vo,draw:Ar,bench(){let n=It.getContext(),e=new Uint8Array(4),t=["sky","ground","nearGrass","farGrass","plumes","lilies","mist","leaves","wisps","weather","hill","katana"],i=zi.children.slice(0,12);Ps=!0;let s=(o=14)=>{let l=()=>{vo(.01),Ar(),n.readPixels(0,0,1,1,n.RGBA,n.UNSIGNED_BYTE,e)};l(),l();let c=performance.now();for(let u=0;u<o;u++)l();return+((performance.now()-c)/o).toFixed(1)},r={all:s()};i.forEach((o,l)=>{o.visible=!1,r["-"+t[l]]=s(8),o.visible=!0}),Za.on=!1,r["-lens"]=s(8),Za.on=!0;let a=Cs;for(let o of[1,.8])Cs=o,Tr(),r["ratio"+o]=s(8);return Cs=a,Tr(),r.allAgain=s(),Ps=!1,JSON.stringify(r)},set introT(n){Ls=n},set paused(n){Ps=n},info:()=>({fps:window.__fps,w:Kt,h:Wt,view:gn,ratio:Cs,games:Nt.length,apps:Qn.apps.length,calls:It.info.render.calls})};(async()=>(Tr(),document.body.dataset.view="home",await Promise.all([document.fonts.load("40px Yuji"),rd().catch(n=>ti({type:"log",msg:""+n}))]),Ap(),vo(.001),window.__test||(en.on||Ar(),requestAnimationFrame(Mp)),ti({type:"ready"})))();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
