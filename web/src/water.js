// Under the water. The field floods, slowly and without a sound, until the whole night is lying on it upside down. One drop falls. The
// world turns over, the reflection becomes the sky, and you go down through it. A carp comes past, close enough to see his scales, and
// goes up with another to circle the moon, and what gathers in the middle of the circle is ASFA's hive mind.
import * as THREE from 'three';
import { U, terrain } from './common.js';
import { painter, clamp, sm, mix, span, out, kick, seeded } from './film.js';
import { N as SP } from './mind.js';
import { createKoi } from './koi.js';
export const X = { flood: .12, still: 2.42, drop: 2.56, turn: 2.92, under: 3.64, pass: 3.42, gather: 4.96, arrive: 7.10 };
const LUM = new THREE.Vector3(.35, .95, 1);

export function createWater({ cam, renderer, kat, ron, stars, birth, mind }) {
  const a = new THREE.Vector3(), b = new THREE.Vector3(), R3 = new THREE.Vector3(), U3 = new THREE.Vector3(), F3 = new THREE.Vector3(), qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), M = new THREE.Matrix4();
  const L = new THREE.Vector3(0, 1, 0), La = new THREE.Vector3(1, 0, 0), Lb = new THREE.Vector3(0, 0, 1);
  const P = { t: { value: null }, tk: { value: null }, uT: { value: 0 }, uAs: { value: 1 }, uPx: { value: new THREE.Vector2() }, uC: { value: new THREE.Vector3() }, uF: { value: F3 }, uR: { value: R3 }, uU: { value: U3 }, uM: U.uMoon, cMoon: U.cMoon, cGlow: U.cGlow, uH: { value: -5 }, uK: { value: 0 }, uDrop: { value: new THREE.Vector4(0, 0, -1, 0) }, uDeep: { value: 0 }, uGone: { value: 0 }, uDay: U.uDay, uL: { value: L }, uLa: { value: La }, uLb: { value: Lb }, uMo: { value: 1 }, uSw: { value: 1 }, uBub: { value: 0 }, uKoi: { value: new THREE.Vector3() } };
  const pass = painter(P, `uniform sampler2D t,tk; uniform float uT,uAs,uH,uK,uDeep,uGone,uDay,uMo,uSw,uBub; uniform vec2 uPx; uniform vec3 uC,uF,uR,uU,uM,uL,uLa,uLb,cMoon,cGlow,uKoi; uniform vec4 uDrop;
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
      float mm=exp(-abs(men)*260.); c+=(cGlow*.9+vec3(.10,.22,.24))*mm*step(-.2,men)*step(men,.2)*step(abs(uC.y-uH),.25); c=mix(c,vec3(.0016,.0040,.0080),uGone); gl_FragColor=vec4(c,men<0.?1.:s.a); }`);

  // ---- the two of them ----
  // Laid out in front of the lens, so the shot is the same whichever way the camera has turned: x across, y up, z away.
  let koi = null; const krt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 }), kcam = new THREE.PerspectiveCamera(47, 1, .05, 40), ks = new THREE.Scene(), cc = new THREE.Color(), upA = new THREE.Vector3(), nose = new THREE.Vector3(), way = new THREE.Vector3(), CZ = 5.0;
  const ring = (a0, turns, r0, r1, n) => Array.from({ length: n }, (_, i) => { const k = i / (n - 1), th = a0 + turns * 6.2832 * k, r = r0 + (r1 - r0) * Math.pow(k, .8); return [Math.cos(th) * r, Math.sin(th) * r, -CZ + .22 * Math.sin(th * 1.0 + 1)]; });
  const route = P => { const c = new THREE.CatmullRomCurve3(P.map(v => new THREE.Vector3(...v)), false, 'centripetal'); c.arcLengthDivisions = 600; const L = c.getLength(), o = P[P.length - RN], p = new THREE.Vector3(); let s0 = 0; for (let s = L; s > 0; s -= .02) if (c.getPointAt(s / L, p).distanceTo(q3.set(...o)) < .04) { s0 = s; break; } return { c, L, s0 }; }, RN = 10;
  function shoal() { const A = createKoi(0), B = createKoi(1); ks.add(B.mesh, A.mesh); koi = { A, B, a: route([[-3.6, -1.5, -3.9], [-2.3, -1.02, -2.9], [-1.1, -.42, -2.12], [.10, .02, -1.98], [1.15, .30, -2.6], [1.85, .20, -3.6], ...ring(-.05, .98, 1.58, .98, 10)]), b: route([[4.6, 2.7, -8.0], [3.0, 2.1, -7.0], [1.0, 2.15, -6.1], [-.6, 1.75, -5.5], [-1.45, .85, -5.1], ...ring(3.0916, .98, 1.58, .98, 10)]) }; }
  function fish(t, W, H) { const g = span(X.pass, X.gather + 1.38, t), show = sm(X.pass, X.pass + .22, t) * (1 - sm(X.gather + .92, X.gather + 1.40, t)); P.uKoi.value.z = show; if (show <= 0) return; if (!koi) shoal(); if (krt.width !== W || krt.height !== H) krt.setSize(W, H); kcam.fov = cam.fov; kcam.aspect = cam.aspect; kcam.updateProjectionMatrix(); kcam.updateMatrixWorld(); const nar = Math.min(1, cam.aspect / 1.35);
    const { A, B, a: ra, b: rb } = koi, at = (r, h, u, L0, L1, K, ph) => { const L = mix(L0, L1, sm(.35, .8, u)) * nar; r.c.getPointAt(Math.min(1, Math.max(0, h / r.L)), nose); r.c.getTangentAt(Math.min(1, Math.max(0, h / r.L)), way); // he leans his back into the turn, and shows it to you
      const c = sm(.42, .66, u); upA.set(0, 1, -.12).lerp(q3.set(-nose.x, -nose.y, 0).normalize().multiplyScalar(-.45).add(z3), c); K.swim(r.c, h, r.L, L, upA, t * mix(.82, 1.05, u) + ph); K.U.uMoon.value.copy(U3m.set(L3.dot(R1), L3.dot(U1), -L3.dot(F1))).lerp(q3.set(-.20, .62, .62).normalize(), .62).normalize(); K.U.uA.value = 1; };
    cam.updateMatrixWorld(); cam.matrixWorld.extractBasis(R1, U1, F1); F1.negate(); const u = slow(g), ha = 1.1 + (ra.L - 1.1) * u, hb = ha < ra.s0 ? 1.3 + (rb.s0 - 1.3) * Math.pow((ha - 1.1) / (ra.s0 - 1.1), .9) : rb.s0 + (ha - ra.s0) / (ra.L - ra.s0) * (rb.L - rb.s0); at(ra, ha, u, 1.72, 1.50, A, 0); at(rb, hb, u, 1.45, 1.42, B, 3);
    const ca = renderer.getClearAlpha(); renderer.getClearColor(cc); renderer.setClearColor(0, 0); renderer.setRenderTarget(krt); renderer.clear(); renderer.render(ks, kcam); renderer.setClearColor(cc, ca); P.tk.value = krt.texture; }
  const R1 = new THREE.Vector3(), U1 = new THREE.Vector3(), F1 = new THREE.Vector3(), q3 = new THREE.Vector3(), z3 = new THREE.Vector3(0, .1, .9), U3m = new THREE.Vector3(), L3 = L;
  const slow = g => .5 * g + .5 * (g < .5 ? 2 * g * g : 1 - 2 * (1 - g) * (1 - g)) * .6 + .2 * g; // unhurried as he passes, and gathering way after
  let seated = false; function seats() { if (seated) return; seated = true; const r = seeded(777), A = mind.from.array; for (let i = 0; i < SP; i++) { const an = r() * 6.283, z = -7 + 17.5 * Math.pow(r(), 1.3), w = 1.1 + (12.6 - z) * .42 * (.15 + Math.pow(r(), .55)); A[i * 3] = Math.cos(an) * w * 1.35; A[i * 3 + 1] = Math.sin(an) * w * .8; A[i * 3 + 2] = z; } mind.from.needsUpdate = true; }
  const level = t => { const h = 1.62; const k = span(X.flood, X.still, t); return t < X.flood ? -5 : mix(-.14, h, .62 * k + .38 * k * k * (3 - 2 * k)); };
  const from = new THREE.Vector3();
  function camera(t) { const tall = cam.aspect < 1, f0 = cam.fov; from.copy(cam.position); const h = level(t), u = sm(X.flood + .1, X.still - .1, t), sway = .012 * Math.sin(t * 1.7); U.uZoom.value = sm(0, .5, t);
    const y0 = Math.max(mix(from.y, h + .62, u), h + .34), z0 = mix(from.z, 5.75, u); qa.copy(cam.quaternion);
    if (t < X.turn) { cam.position.set(from.x + sway, y0, z0); a.set(from.x + .85 * u, y0 + mix(1.0, .34, u), -20); M.lookAt(cam.position, a, U3.set(0, 1, 0)); qb.setFromRotationMatrix(M); cam.quaternion.slerp(qb, u); cam.fov = mix(f0, tall ? 54 : 47, u); }
    else { const w = span(X.turn, X.under, t), e = w * w * (3 - 2 * w), dn = Math.max(0, t - X.turn - .22), y = 1.62 + .62 - 1.05 * e - 1.5 * Math.pow(dn, 1.25); cam.position.set(from.x + .02, y, 5.75 - .5 * e); a.set(from.x + .85, cam.position.y + mix(.34 * 1, 0, e) * 1, -20); M.lookAt(cam.position, a, U3.set(0, 1, 0)); qb.setFromRotationMatrix(M); cam.quaternion.copy(qb); cam.rotateZ(Math.PI * sm(0, 1, w)); L.copy(U.uMoon.value); L.y += 1.25; L.normalize(); a.copy(cam.position).add(L); M.lookAt(cam.position, a, U3.set(0, -1, 0)); qb.setFromRotationMatrix(M); La.set(1, 0, 0).applyQuaternion(qb); Lb.set(0, 1, 0).applyQuaternion(qb); cam.quaternion.slerp(qb, sm(X.turn + .24, X.gather - .10, t)); cam.fov = (tall ? 54 : 47) + 16 * Math.sin(Math.PI * w) * .8; }
    cam.updateProjectionMatrix(); }
  function world(t) { stars.visible = t < .5; U.uCalm.value = sm(0, .5, t); }
  function paint(rt, to, t) { const h = Math.tan(cam.fov * Math.PI / 360); cam.updateMatrixWorld(); cam.matrixWorld.extractBasis(R3, U3, F3); F3.negate(); R3.multiplyScalar(h * cam.aspect); U3.multiplyScalar(h); P.uC.value.copy(cam.position); P.t.value = rt.texture; P.uT.value = t; P.uAs.value = cam.aspect; P.uPx.value.set(1 / rt.width, 1 / rt.height); P.uH.value = level(t); P.uK.value = mix(1, .10, sm(X.still - .70, X.drop - .05, t)) + .5 * sm(X.turn, X.under, t);
    P.uDrop.value.set(cam.position.x + (t < X.turn ? .15 : .15), 5.75 - 2.5, t < X.drop ? -1 : t - X.drop, 1); P.uDeep.value = Math.max(0, level(t) - cam.position.y); fish(t, rt.width, rt.height); P.uSw.value = 1 - .80 * sm(X.gather + .1, X.gather + 1.1, t); P.uBub.value = t < X.turn + .28 ? 0 : 1 - sm(X.turn + .34, X.turn + .95, t); P.uMo.value = 1 - .9 * sm(X.gather + .75, X.gather + 1.45, t); P.uGone.value = sm(X.gather + 1.0, X.gather + 1.75, t); renderer.setRenderTarget(to); pass.render(renderer); }
  function overlay(W, H, t) { if (t < X.under - .12) { seated = false; return; } seats(); const k = clamp((t - X.gather) / (X.arrive - .06 - X.gather)), k0 = sm(X.under + .1, X.gather + .1, t);
    birth.arrive(renderer, W, H, { way: 2, b: Math.max(.0001, k), back: sm(X.gather + 1.05, X.gather + 1.8, t), t, a: k0 * mix(.55, 1, sm(.25, .8, k)), glow: sm(.55, .97, k), spin: -.9 * Math.pow(1 - k, 2), near: 2.4 * Math.pow(1 - k, 2), tint: LUM }); }
  const reset = () => { U.uCalm.value = 0; stars.visible = true; seated = false; };
  return { X, solo: t => t >= X.under + .10, camera, world, paint, over: overlay, reset, tests: [.6, 1.6, 2.4, 2.9, 3.5, 4.4, 5.6] };
}
