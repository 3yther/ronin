// Through the eye. Straight at him across the field, then a hard cut to the one thing on that hill that hasn't moved: his eye, shut.
// It opens. The moon and the gate are in it. The pupil snaps small, and you go in through it.
// The close-up is a drawing: flat tones, one hard shadow from the hat, ink that thickens where a hand would press.
import * as THREE from 'three';
import { U } from './common.js';
import { painter, clamp, sm, mix, span, out, drawn } from './film.js';
export const X = { rush: .06, cut: .52, open: 1.12, glint: 1.40, snap: 1.86, dive: 2.04, inside: 2.62, arrive: 4.20 };
const COLD = new THREE.Vector3(.35, .95, 1);
// Lids are drawings, not a slider: shut, a crack, half, too wide, settled. Each is held.
const LIDS = [[0, 0], [X.open, .10], [X.open + .083, .52], [X.open + .166, 1.13], [X.open + .29, 1.0], [X.snap, .80], [X.snap + .083, .88]];

export function createEye({ cam, renderer, ron, stars, birth }) {
  const head = new THREE.Vector3(), a = new THREE.Vector3(), q0 = new THREE.Quaternion(), q1 = new THREE.Quaternion(), M = new THREE.Matrix4(), from = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0); let found = false;
  const P = { t: { value: null }, uE: { value: 0 }, uAs: { value: 1 }, uT: { value: 0 }, uD: { value: 0 }, uB: { value: 0 }, uC: { value: new THREE.Vector2() }, uO: { value: 0 }, uZ: { value: 1 }, uPu: { value: .15 }, uIce: { value: 0 }, uLit: { value: 0 }, uNeg: { value: 0 }, uGl: { value: 0 }, uIn: { value: 0 }, uRun: { value: 0 }, uGone: { value: 0 }, uLk: { value: new THREE.Vector2() }, uPx: { value: .002 }, uHa: { value: 1 } };
  const pass = painter(P, `uniform sampler2D t; uniform float uE,uAs,uT,uD,uB,uO,uZ,uPu,uIce,uLit,uNeg,uGl,uIn,uRun,uGone,uPx,uHa; uniform vec2 uC,uLk;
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
      c=mix(c,vec3(.0016,.0040,.0080),uGone); gl_FragColor=vec4(max(c,0.),1.); }`);
  function find() { if (found) return; const b = new THREE.Box3().setFromObject(ron); if (!isFinite(b.max.y)) return; b.getCenter(head); head.y = b.max.y - .16 * (b.max.y - b.min.y); found = true; }
  function camera(t) { find(); U.uZoom.value = sm(0, .3, t); from.copy(cam.position); const k = span(X.rush, X.cut, t), e = -.03 * Math.sin(Math.PI * clamp(k * 3)) + Math.pow(k, 3.1), d = Math.max(.001, from.distanceTo(head)); a.copy(head).sub(from).normalize(); cam.position.copy(from).addScaledVector(a, (d - 2.3) * e); q0.copy(cam.quaternion); M.lookAt(from, head, up); q1.setFromRotationMatrix(M); cam.quaternion.copy(q0).slerp(q1, sm(0, .7, k)); cam.fov = mix(cam.fov, 26, k * k); cam.updateProjectionMatrix();
    cam.updateMatrixWorld(); a.copy(head).project(cam); P.uC.value.set(clamp(a.x * .5 + .5), clamp(a.y * .5 + .5)); }
  const world = t => { stars.visible = t < .3; };
  const lids = t => { let o = 0; for (const [at, v] of LIDS) if (t >= at) o = v; return o; };
  function paint(rt, to, t) {
    P.t.value = rt.texture; P.uAs.value = cam.aspect; P.uT.value = t; P.uD.value = drawn(t); const e = t >= X.cut; P.uE.value = e ? 1 : 0; const dive = span(X.dive, X.inside + .75, t);
    if (!e) P.uB.value = .20 * Math.pow(span(X.rush, X.cut, t), 2.2); else {
      const z = 1 + .035 * out(span(X.cut, X.open, t), 2) + .11 * (t > X.open ? out(span(X.open, X.open + .5, t), 4) : 0) + .035 * span(X.open + .3, X.dive, t); P.uZ.value = z * Math.exp(4.6 * Math.pow(dive, 1.65)); P.uPx.value = Math.min(.004, 1.5 / rt.height) / Math.min(z, 1.2) * (P.uZ.value > 2 ? 2 / P.uZ.value : 1) + .0002;
      P.uO.value = lids(t); P.uB.value = t > X.open + .16 ? mix(.95, .5, span(X.open + .16, X.open + .5, t)) : 0; P.uGl.value = t > X.open + .16 ? 1 - sm(X.dive + .16, X.dive + .42, t) : 0; P.uHa.value = 1 - sm(X.dive, X.dive + .3, t); P.uLit.value = t > X.glint ? sm(X.glint, X.glint + .2, t) : 0; P.uIce.value = t >= X.snap ? out(span(X.snap, X.dive + .25, t), 2) : 0;
      P.uPu.value = t < X.snap ? .165 - .012 * sm(X.open, X.snap, t) : mix(.155, .068, out(span(X.snap, X.snap + .10, t), 2)) + .10 * sm(X.dive, X.inside, t); P.uLk.value.set(0, 0); if (t < X.glint && t > X.open) P.uLk.value.set(-.05, -.03); // it finds you a beat after it opens
      P.uNeg.value = t >= X.snap && t < X.snap + .042 ? 1 : 0; P.uIn.value = sm(X.dive + .1, X.inside, t); P.uRun.value = t * 1.2 + 3.4 * Math.pow(dive, 1.5) + 5 * sm(X.inside, X.arrive, t); P.uGone.value = sm(X.inside + .55, X.inside + 1.35, t); }
    renderer.setRenderTarget(to); pass.render(renderer); }
  function overlay(W, H, t) { if (t < X.inside - .30) return; const k = span(X.inside - .30, X.arrive - .06, t), g = out(span(X.inside - .30, X.arrive - .35, t), 2.6), s = t >= X.arrive - .35 ? 1 : mix(.015, 1, g);
    birth.arrive(renderer, W, H, { way: 1, b: Math.max(.0001, Math.min(1, k * 1.02)), back: sm(X.inside + .55, X.inside + 1.35, t), t, a: sm(X.inside - .30, X.inside, t) * mix(1.4, 1, k), glow: sm(.35, .97, k), spin: -1.6 * Math.pow(1 - k, 2.4), near: 0, at: s === 1 ? null : { x: 0, y: 0, k: s }, tint: COLD }); }
  return { X, solo: t => t >= X.cut, camera, world, paint, over: overlay, reset: () => { stars.visible = true; }, tests: [.4, .8, 1.3, X.snap + .02, 2.4, 3.2] };
}
