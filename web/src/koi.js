// A carp, modelled: a lofted body with scales, eyes and whiskers, and long veiled fins with rays in them. Its spine is laid along the
// path it swims, so it bends through a turn the way a fish does, and the fins come after.
import * as THREE from 'three';
import { NOISE } from './film.js';
const S = 14, tab = (T, u) => { let i = 0; while (i < T.length - 2 && T[i + 1][0] < u) i++; const [a, x] = T[i], [b, y] = T[i + 1], p = (T[i - 1] || T[i])[1], q = (T[i + 2] || T[i + 1])[1], k = Math.min(1, Math.max(0, (u - a) / (b - a))), m = (y - p) / 2, n = (q - x) / 2; return (2 * k ** 3 - 3 * k * k + 1) * x + (k ** 3 - 2 * k * k + k) * m + (-2 * k ** 3 + 3 * k * k) * y + (k ** 3 - k * k) * n; };
const WD = [[0, .012], [.025, .036], [.07, .061], [.14, .086], [.24, .104], [.36, .106], [.50, .090], [.64, .066], [.78, .042], [.90, .026], [.96, .019], [1, .002]], HT = [[0, .012], [.025, .036], [.07, .064], [.14, .096], [.24, .124], [.36, .132], [.50, .116], [.64, .088], [.78, .060], [.90, .047], [.96, .046], [1, .012]];

function build() {
  const P = [], F = [], Q = [], N = [], I = []; let n = 0; const v = (x, y, u, part, a, b, w, fx, fy, nx, ny, nu) => { P.push(x, y, u); Q.push(part, a, b, w); F.push(fx, fy); N.push(nx, ny, nu); return n++; };
  const sheet = (na, nb, fn) => { const id = []; for (let i = 0; i <= na; i++) for (let j = 0; j <= nb; j++) id.push(fn(i / na, j / nb)); for (let i = 0; i < na; i++) for (let j = 0; j < nb; j++) { const a = id[i * (nb + 1) + j], b = id[(i + 1) * (nb + 1) + j], c = id[(i + 1) * (nb + 1) + j + 1], d = id[i * (nb + 1) + j + 1]; I.push(a, b, c, a, c, d); } };
  sheet(72, 36, (i, j) => { const u = i ** 1.25, th = j * 6.28318, w = tab(WD, u), h = tab(HT, u), s = Math.sin(th), c = Math.cos(th), e = c < 0 ? .90 : 1, du = .004, dw = (tab(WD, Math.min(1, u + du)) - tab(WD, Math.max(0, u - du))) / (2 * du); const l = Math.hypot(s / w, c / h) || 1; return v(s * w, c * h * e - .004 * (1 - u), u, 0, th, 0, 0, 0, 0, s / w / l, c / h / l, -dw * 1.05); });
  const body = I.length;
  for (const sx of [1, -1]) sheet(12, 10, (i, j) => { const a = i * 3.14159, b = j * 6.28318, r = .0165, x = Math.cos(a), y = Math.sin(a) * Math.cos(b), z = Math.sin(a) * Math.sin(b); return v(sx * (.049 + r * x * .75), .020 + r * y, .078 + r * z, 1, x, Math.hypot(y, z), 0, 0, 0, sx * x, y, z); });
  const solid = I.length;
  // fins: a is across the rays, b along them. w is how far the water moves that point, (fx, fy) which way.
  const fan = (part, na, nb, root, a0, a1, len, up, sweep, fx, fy, w0) => sheet(na, nb, (a, b) => { const [rx, ry, ru] = root(a), g = a0 + (a1 - a0) * a, L = len(a) * (1 - .05 * Math.abs(Math.sin(a * Math.PI * 9))) * b, k = Math.sin(g) * L, z = Math.cos(g) * L + sweep * b * b * len(a); return v(rx + up[0] * k + (up[2] || 0) * b * b * len(a), ry + up[1] * k + (up[3] || 0) * b * b * len(a), ru + z, part, a, b, w0 * b * (.4 + .6 * b), fx, fy, 0, 0, 0); });
  for (const s of [1, -1]) { const T = .62; fan(2, 26, 16, a => [0, s * .036 * (1 - a * .2), .930], .04, .86, a => .30 + .46 * Math.sin(Math.min(1, a * 1.12) * 1.5708) ** 1.5 * (a > .9 ? 1 - (a - .9) * 1.6 : 1), [s * Math.sin(T) * .8, s * Math.cos(T)], .16, Math.cos(T), -s * Math.sin(T), .105); }
  for (const s of [1, -1]) fan(3, 24, 14, a => [s * (.080 + .010 * a), -.046 - .010 * a, .205 + .045 * a], 1.42, .34, a => .30 * (.72 + .55 * Math.sin((a * .8 + .1) * Math.PI)), [s * .96, -.20, 0, -.10], .34, .1, 1, .060);
  for (const s of [1, -1]) fan(3, 16, 10, a => [s * .046, -.088 + .008 * a, .50 + .035 * a], 1.05, .22, a => .19 * (.70 + .5 * Math.sin((a * .8 + .1) * Math.PI)), [s * .80, -.42], .30, .3, .9, .040);
  fan(4, 34, 9, a => [0, tab(HT, .34 + .38 * a) - .008, .34 + .38 * a], 1.15, .55, a => .185 * (1 - .55 * a) * (.55 + .45 * Math.min(1, a * 7)), [0, 1], .42, 1, 0, .034);
  fan(4, 14, 9, a => [0, -tab(HT, .74 + .07 * a) * .9 + .006, .74 + .07 * a], .95, .30, a => .17 * (1 - .4 * a), [0, -1], .34, 1, 0, .036);
  for (const s of [1, -1]) for (const [u0, y0, L] of [[.020, -.018, .10], [.040, -.030, .065]]) sheet(1, 9, (a, b) => v(s * (.026 + .045 * Math.sin(b * 1.9)), y0 - b * .034 + (a - .5) * .0062 * (1 - b * .8), u0 - .010 + L * b, 5, a, b, .012 * b * b, s * .7, -.7, 0, 0, 0));
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('q', new THREE.Float32BufferAttribute(Q, 4)); g.setAttribute('f', new THREE.Float32BufferAttribute(F, 2)); g.setAttribute('n', new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I); g.addGroup(0, solid, 0); g.addGroup(solid, I.length - solid, 1); return g;
}
const VS = `attribute vec4 q; attribute vec2 f; attribute vec3 n; uniform vec3 uS[${S}],uUp; uniform float uT,uL,uPh,uAmp; varying vec3 vW,vN,vP; varying vec4 vQ;
  vec3 at(float u){ float x=clamp(u/1.75,0.,.9999)*float(${S - 1}); int i=int(x); float k=x-float(i); vec3 a=uS[max(i-1,0)],b=uS[i],c=uS[min(i+1,${S - 1})],d=uS[min(i+2,${S - 1})]; return .5*((2.*b)+(c-a)*k+(2.*a-5.*b+4.*c-d)*k*k+(3.*b-a-3.*c+d)*k*k*k); }
  float wav(float u){ float a=.012+.125*u*u; return uAmp*a*sin(u*4.4-uT*7.2+uPh)-uAmp*.012*sin(-uT*7.2+uPh); }
  void main(){ float u=position.z,lag=q.x>1.5?q.z:0.; vec3 c=at(u),T=normalize(at(u+.03)-at(u-.03+.0001)); vec3 R=normalize(cross(T,uUp)),U=cross(R,T); float wv=wav(u),dw=(wav(u+.01)-wav(u-.01))/.02; vec3 T2=normalize(T+R*dw),R2=normalize(cross(T2,U));
    vec2 o=position.xy; if(q.w>0.){ float s=uT*(q.x<2.5?6.4:4.6)+uPh; o+=f*q.w*(sin(q.z*5.2-s+q.y*2.4)+.45*sin(q.z*9.-s*1.7+q.y*5.)); if(q.x>2.5&&q.x<3.5){ float fl=.55*sin(uT*3.1+uPh+position.z*3.); o.y+=q.z*abs(position.x)*.55*fl; } }
    vW=c+(R*wv+R2*o.x+U*o.y)*uL; vN=normalize(R2*n.x+U*n.y+T2*n.z); vP=position; vQ=q; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`;
const HEAD = `uniform vec3 uMoon,uSea,uLamp; uniform float uT,uKind,uA; varying vec3 vW,vN,vP; varying vec4 vQ; ${NOISE}
  vec3 tint(float u,float th){ float s=abs(sin(th*.5)); vec2 k=vec2(u*6.2+uKind*4.3,sin(th)*.9+uKind*7.); float n=nn(k*1.15)*.62+nn(k*2.9+4.)*.28+nn(k*7.)*.10; float top=smoothstep(.93,.60,s); vec3 W=vec3(.60,.62,.58),V=vec3(.50,.030,.012),K=vec3(.010,.012,.017); if(uKind<.5){ float p=smoothstep(.475,.50,n*(.72+.30*top))*top; p=max(p,smoothstep(.052,.044,length(vec2(u-.105,sin(th)*.085)))*step(s,.7)); p*=smoothstep(.02,.05,u)*smoothstep(.965,.94,u); return mix(W,V,p); } float n2=nn(k*1.5+vec2(11.,3.))*.65+nn(k*4.2+9.)*.35; vec3 c=mix(K,V*.92,smoothstep(.49,.51,n)*top); return mix(c,W*.86,smoothstep(.60,.62,n2)*smoothstep(.10,.2,u)); }
  vec3 air(vec3 c,float d){ return mix(uSea,c,exp(-d*.115)); }`;
const FB = HEAD + `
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
    vec2 w=vW.xz*3.1; float ca=pow(max(1.-abs(nn(w+uT*.7)-nn(w*1.7-uT*.6))*2.2,0.),7.); o+=c*vec3(.55,.95,1.)*ca*wrap*.75; gl_FragColor=vec4(air(o,d),1.)*uA; }`;
const FF = HEAD + `
  void main(){ vec3 V=normalize(cameraPosition-vW),N=normalize(cross(dFdx(vW),dFdy(vW))); float d=length(cameraPosition-vW),a=vQ.y,b=vQ.z; if(vQ.x>4.5){ vec3 c=mix(vec3(.50,.36,.20),vec3(.30,.05,.02),uKind)*(.5+.6*abs(dot(N,uMoon))); gl_FragColor=vec4(air(c,d),1.)*uA*smoothstep(1.,.7,b); return; }
    float nr=vQ.x<2.5?19.:vQ.x<3.5?15.:17.; float x=a*nr+.35*sin(b*4.+a*9.),fr=abs(fract(x)-.5)*2.,split=abs(fract(x+.5)-.5)*2.; float ray=smoothstep(.62,.98,fr)+.7*smoothstep(.80,1.,split)*smoothstep(.45,.7,b); float edge=smoothstep(1.,.90-.05*hh(vec2(floor(x),3.)),b)*smoothstep(0.,.02,a)*smoothstep(1.,.98,a);
    vec3 W=vec3(.62,.68,.68),R=vec3(.55,.040,.018),K=vec3(.012,.018,.026); float st=nn(vec2(a*3.+uKind*5.+vQ.x,b*1.6)); vec3 base=uKind<.5?mix(W,R,smoothstep(.40,.72,st)*smoothstep(1.05,.25,b)):mix(mix(K,R,smoothstep(.35,.62,st)),W*.8,smoothstep(.70,.95,b)*.5);
    float thru=.35+.95*pow(abs(dot(N,uMoon)),.8)+.5*pow(max(dot(-V,uMoon),0.),3.); vec3 c=base*(vec3(.12,.22,.25)+vec3(.95,1.02,1.)*thru); c+=vec3(.40,.80,.88)*pow(1.-abs(dot(N,V)),3.)*.40; c+=base*ray*.55*thru; 
    float al=(mix(.80,.26,smoothstep(.0,.85,b))+ray*mix(.35,.50,b))*edge; al=clamp(al,0.,.96)*uA; gl_FragColor=vec4(air(c,d)*al,al); }`;

let shared = null;
export function createKoi(kind) {
  shared ||= build(); const U = { uS: { value: Array.from({ length: S }, () => new THREE.Vector3()) }, uUp: { value: new THREE.Vector3(0, 1, 0) }, uT: { value: 0 }, uL: { value: 1 }, uPh: { value: kind * 2.1 }, uAmp: { value: 1 }, uMoon: { value: new THREE.Vector3(0, 1, 0) }, uSea: { value: new THREE.Vector3(.004, .035, .050) }, uLamp: { value: new THREE.Vector3() }, uKind: { value: kind }, uA: { value: 1 } };
  const m = new THREE.Mesh(shared, [new THREE.ShaderMaterial({ uniforms: U, vertexShader: VS, fragmentShader: FB, side: THREE.DoubleSide }), new THREE.ShaderMaterial({ uniforms: U, vertexShader: VS, fragmentShader: FF, side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor })]); m.frustumCulled = false; m.renderOrder = kind;
  const p = new THREE.Vector3(), q = new THREE.Vector3();
  // head: how far along the curve the nose is, in lengths of the curve's own units; the rest of him is laid out behind it
  function swim(curve, head, len, L, up, t) { U.uL.value = L; U.uT.value = t; U.uUp.value.copy(up).normalize(); const V = U.uS.value; curve.getPointAt(0, p); curve.getTangentAt(0, q); for (let i = 0; i < S; i++) { const s = head - i / (S - 1) * 1.75 * L; s >= 0 ? curve.getPointAt(Math.min(1, s / len), V[i]) : V[i].copy(p).addScaledVector(q, s); } }
  return { mesh: m, U, swim };
}
