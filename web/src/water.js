// Under the water. The field floods without a sound until the whole night is lying on it upside down. One drop falls. The world turns
// over, the reflection becomes the sky, and you go down through it to where small lights are drifting together in the dark.
import * as THREE from 'three';
import { U, terrain } from './common.js';
import { painter, clamp, sm, mix, span, out, kick, seeded } from './film.js';
import { N as SP } from './mind.js';
export const X = { flood: .10, still: 1.02, drop: 1.10, turn: 1.34, under: 1.98, gather: 2.05, arrive: 4.20 };
const LUM = new THREE.Vector3(.35, .95, 1);

export function createWater({ cam, renderer, kat, ron, stars, birth, mind }) {
  const a = new THREE.Vector3(), b = new THREE.Vector3(), R3 = new THREE.Vector3(), U3 = new THREE.Vector3(), F3 = new THREE.Vector3(), qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), M = new THREE.Matrix4();
  const L = new THREE.Vector3(0, 1, 0), La = new THREE.Vector3(1, 0, 0), Lb = new THREE.Vector3(0, 0, 1);
  const P = { t: { value: null }, uT: { value: 0 }, uAs: { value: 1 }, uPx: { value: new THREE.Vector2() }, uC: { value: new THREE.Vector3() }, uF: { value: F3 }, uR: { value: R3 }, uU: { value: U3 }, uM: U.uMoon, cMoon: U.cMoon, cGlow: U.cGlow, uH: { value: -5 }, uK: { value: 0 }, uDrop: { value: new THREE.Vector4(0, 0, -1, 0) }, uDeep: { value: 0 }, uGone: { value: 0 }, uDay: U.uDay, uL: { value: L }, uLa: { value: La }, uLb: { value: Lb }, uMo: { value: 1 }, uSw: { value: 1 }, uBub: { value: 0 }, uKoi: { value: new THREE.Vector3() } };
  const pass = painter(P, `uniform sampler2D t; uniform float uT,uAs,uH,uK,uDeep,uGone,uDay,uMo,uSw,uBub; uniform vec2 uPx; uniform vec3 uC,uF,uR,uU,uM,uL,uLa,uLb,cMoon,cGlow,uKoi; uniform vec4 uDrop;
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
      float mm=exp(-abs(men)*260.); c+=(cGlow*.9+vec3(.10,.22,.24))*mm*step(-.2,men)*step(men,.2)*step(abs(uC.y-uH),.25); c=mix(c,vec3(.0016,.0040,.0080),uGone); gl_FragColor=vec4(c,men<0.?1.:s.a); }`);

  let seated = false; function seats() { if (seated) return; seated = true; const r = seeded(777), A = mind.from.array; for (let i = 0; i < SP; i++) { const an = r() * 6.283, z = -7 + 17.5 * Math.pow(r(), 1.3), w = 1.1 + (12.6 - z) * .42 * (.15 + Math.pow(r(), .55)); A[i * 3] = Math.cos(an) * w * 1.35; A[i * 3 + 1] = Math.sin(an) * w * .8; A[i * 3 + 2] = z; } mind.from.needsUpdate = true; }
  const level = t => { const h = 1.62; return t < X.flood ? -5 : mix(-.75, h, sm(X.flood, X.still, t) * .5 + .5 * out(span(X.flood, X.still, t), 1.6)); };
  const from = new THREE.Vector3();
  function camera(t) { const tall = cam.aspect < 1, f0 = cam.fov; from.copy(cam.position); const h = level(t), u = sm(X.flood, X.still, t), sway = .012 * Math.sin(t * 1.7); U.uZoom.value = sm(0, .5, t);
    const y0 = Math.max(mix(from.y, h + .62, u), h + .34), z0 = mix(from.z, 5.75, u); qa.copy(cam.quaternion);
    if (t < X.turn) { cam.position.set(from.x + sway, y0, z0); a.set(from.x + .85 * u, y0 + mix(1.0, .34, u), -20); M.lookAt(cam.position, a, U3.set(0, 1, 0)); qb.setFromRotationMatrix(M); cam.quaternion.slerp(qb, u); cam.fov = mix(f0, tall ? 54 : 47, u); }
    else { const w = span(X.turn, X.under, t), e = w * w * (3 - 2 * w), dn = Math.max(0, t - X.turn - .22), y = 1.62 + .62 - 1.05 * e - 2.5 * Math.pow(dn, 1.5); cam.position.set(from.x + .02, y, 5.75 - .5 * e); a.set(from.x + .85, cam.position.y + mix(.34 * 1, 0, e) * 1, -20); M.lookAt(cam.position, a, U3.set(0, 1, 0)); qb.setFromRotationMatrix(M); cam.quaternion.copy(qb); cam.rotateZ(Math.PI * sm(0, 1, w)); L.copy(U.uMoon.value); L.y += 1.25; L.normalize(); a.copy(cam.position).add(L); M.lookAt(cam.position, a, U3.set(0, -1, 0)); qb.setFromRotationMatrix(M); La.set(1, 0, 0).applyQuaternion(qb); Lb.set(0, 1, 0).applyQuaternion(qb); cam.quaternion.slerp(qb, sm(X.turn + .24, X.gather + .50, t)); cam.fov = (tall ? 54 : 47) + 16 * Math.sin(Math.PI * w) * .8; }
    cam.updateProjectionMatrix(); }
  function world(t) { stars.visible = t < .5; U.uCalm.value = sm(0, .5, t); }
  function paint(rt, to, t) { const h = Math.tan(cam.fov * Math.PI / 360); cam.updateMatrixWorld(); cam.matrixWorld.extractBasis(R3, U3, F3); F3.negate(); R3.multiplyScalar(h * cam.aspect); U3.multiplyScalar(h); P.uC.value.copy(cam.position); P.t.value = rt.texture; P.uT.value = t; P.uAs.value = cam.aspect; P.uPx.value.set(1 / rt.width, 1 / rt.height); P.uH.value = level(t); P.uK.value = mix(1, .10, sm(X.still - .35, X.drop - .05, t)) + .5 * sm(X.turn, X.under, t);
    P.uDrop.value.set(cam.position.x + (t < X.turn ? .15 : .15), 5.75 - 2.5, t < X.drop ? -1 : t - X.drop, 1); P.uDeep.value = Math.max(0, level(t) - cam.position.y); const sp = span(X.turn + .30, X.gather + 1.45, t); P.uKoi.value.set(-1.2 + 5.6 * Math.pow(sp, .92) + 1.5 * sp * sp * sp, mix(.86, .235, out(sp, 2.1)) - .10 * sm(.75, 1, sp), sm(.0, .16, sp) * (1 - sm(.84, 1, sp))); P.uSw.value = 1 - .80 * sm(X.gather + .1, X.gather + 1.1, t); P.uBub.value = t < X.turn + .28 ? 0 : 1 - sm(X.turn + .34, X.turn + .95, t); P.uMo.value = 1 - .9 * sm(X.gather + .75, X.gather + 1.45, t); P.uGone.value = sm(X.gather + 1.0, X.gather + 1.75, t); renderer.setRenderTarget(to); pass.render(renderer); }
  function overlay(W, H, t) { if (t < X.under - .12) { seated = false; return; } seats(); const k = clamp((t - X.gather) / (X.arrive - .06 - X.gather)), k0 = sm(X.under - .12, X.under + .55, t);
    birth.arrive(renderer, W, H, { way: 2, b: Math.max(.0001, k), back: sm(X.gather + 1.05, X.gather + 1.8, t), t, a: k0 * mix(.55, 1, sm(.25, .8, k)), glow: sm(.55, .97, k), spin: -.9 * Math.pow(1 - k, 2), near: 2.4 * Math.pow(1 - k, 2), tint: LUM }); }
  const reset = () => { U.uCalm.value = 0; stars.visible = true; seated = false; };
  return { X, solo: t => t >= X.turn + .75, camera, world, paint, over: overlay, reset, tests: [.5, 1.2, 1.7, 2.2, 3.2] };
}
