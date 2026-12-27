// The moon breaks. His sword draws itself out of the ground, turns until it points at the moon, and goes, and the camera goes with it.
// There is no sound when it lands: only cracks, black at first and then lit from inside. The moon opens, plate by plate, with no weight
// in it, and you go in between the pieces to what it was built round: ASFA's hive mind.
import * as THREE from 'three';
import { U, terrain } from './common.js';
import { painter, clamp, sm, mix, span, out, kick, drawn, seeded } from './film.js';
import { createMoonrock } from './moonrock.js';
export const X = { lift: .62, turn: 1.12, aim: 1.72, loose: 2.06, chase: 2.16, hit: 3.14, burst: 3.98, arrive: 6.00 };
export const CRACKS = [3.22, 3.42, 3.60, 3.75, 3.87];
const ICE = new THREE.Vector3(.45, .80, 1);

// the face of the moon, the same on the disc in the sky and on the ball it turns into
const TONE = `vec3 bone(vec2 m){ float cr=ff(m*2.1+4.)*.55+ff(m*5.3+9.)*.3+ff(m*13.)*.15,lm=length(m),mare=smoothstep(.40,.62,ff(m*1.35+vec2(7.3,2.1))); return mix(vec3(.90,.84,.71),vec3(.30,.30,.31),mare*.85)*(.45+.95*cr)*(1.-.30*pow(min(lm,1.),6.))*(.40+.10*smoothstep(1.,.2,lm)); }`;

export function createMoonfall({ cam, renderer, kat, stars, birth }) {
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c3 = new THREE.Vector3(), R3 = new THREE.Vector3(), U3 = new THREE.Vector3(), F3 = new THREE.Vector3(), q = new THREE.Quaternion(), q2 = new THREE.Quaternion(), M = new THREE.Matrix4(), DOWN = new THREE.Vector3(0, -1, 0);
  const rest = { p: new THREE.Vector3(), q: new THREE.Quaternion(), on: false };
  const P = { t: { value: null }, tb: { value: null }, uT: { value: 0 }, uAs: { value: 1 }, uPx: { value: new THREE.Vector2() }, uF: { value: F3 }, uR: { value: R3 }, uU: { value: U3 }, uM: U.uMoon, uDr: { value: 0 }, uZ: { value: new THREE.Vector3(.5, .5, 0) }, uRing: { value: new THREE.Vector4() }, uSp: { value: 0 }, uSh: { value: new THREE.Vector3() }, uHit: { value: new THREE.Vector4() }, uOff: { value: 0 }, uRay: { value: 0 }, uInk: { value: 0 }, uC: { value: new THREE.Vector2(.5, .5) } };
  const field = painter(P, `uniform sampler2D t,tb; uniform float uT,uAs,uDr,uSp,uOff,uRay,uInk; uniform vec2 uPx,uC; uniform vec3 uF,uR,uU,uM,uZ,uSh; uniform vec4 uRing,uHit; ${TONE}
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
      gl_FragColor=vec4(c,s.a); }`);

  // ---- the moon as a thing with an inside, made the first time it is needed ----
  let rock = null; const rcam = new THREE.PerspectiveCamera(25, 1, .02, 60), rrt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 }), B0 = new THREE.Matrix4(), bx = new THREE.Vector3(), by = new THREE.Vector3(), bz = new THREE.Vector3(), cc = new THREE.Color(), FAR = 1 / Math.sin(.1465), NEAR = 2.5;
  const ease = k => k * k * k * (k * (k * 6 - 15) + 10), depth = t => mix(FAR, NEAR, ease(span(X.burst + .10, X.burst + 1.62, t)));
  function ball(t, W, H) { rock ||= createMoonrock(TONE); const u = rock.U, n = stage(t), since = n ? t - CRACKS[n - 1] : 9, c = t - X.burst, reach = [0, .32, .62, 1.02, 1.7, 3.4], z = depth(t); if (rrt.width !== W || rrt.height !== H) rrt.setSize(W, H);
    u.uF.value = n ? mix(reach[n - 1], reach[n], out(since / .09, 2)) : 0; u.uGap.value = n ? mix(.020, .085, span(CRACKS[0], X.burst, t)) + .012 * kick(since, 18) : 0; u.uB.value = Math.max(0, c); u.uH.value = 1; u.uT.value = t; u.uA.value = 1 - sm(1.35, 1.80, c);
    u.uCore.value = c < 0 ? .75 * Math.pow(span(CRACKS[1], X.burst, t), 2) + (n > 2 ? .22 * kick(since, 16) : 0) : (.95 + 1.5 * kick(c, 5.5)) * (1 - .80 * sm(.55, 1.25, c));
    bz.copy(U.uMoon.value).negate(); bx.crossVectors(U.uMoon.value, b.set(0, 1, 0)).normalize(); by.crossVectors(bx, U.uMoon.value); q.setFromRotationMatrix(B0.makeBasis(bx, by, bz)).invert(); rcam.quaternion.copy(q).multiply(cam.quaternion); rcam.position.set(0, 0, z); rcam.fov = cam.fov; rcam.aspect = cam.aspect; rcam.updateProjectionMatrix(); rcam.updateMatrixWorld();
    const ca = renderer.getClearAlpha(); renderer.getClearColor(cc); renderer.setClearColor(0, 0); renderer.setRenderTarget(rrt); renderer.clear(); renderer.render(rock.scene, rcam); renderer.setClearColor(cc, ca); P.tb.value = rrt.texture; P.uOff.value = 1; P.uRay.value = c < 0 ? 1.5 * span(CRACKS[2] - .02, X.burst, t) : (1.5 + 1.2 * kick(c, 4)) * (1 - sm(.7, 1.5, c)); }

  // ---- the shots ----
  const aim = new THREE.Quaternion(), start = new THREE.Quaternion(), dir = new THREE.Vector3(), home = new THREE.Vector3();
  const put = (p, qq) => { kat.position.copy(p); kat.quaternion.copy(qq); kat.updateMatrixWorld(true); };
  function camera(t) { const tall = cam.aspect < 1, f0 = cam.fov; if (!rest.on) { rest.p.copy(kat.position); rest.q.copy(kat.quaternion); rest.on = true; } home.copy(rest.p); dir.copy(U.uMoon.value);
    aim.setFromUnitVectors(DOWN, dir); q2.setFromAxisAngle(dir, .5); aim.premultiply(q2); cam.up.set(0, 1, 0);
    c3.copy(home); c3.y = Math.max(home.y, terrain(home.x, home.z) + 1.25) + .66;
    if (t < X.chase) { // it draws itself up out of the ground, and by the time it has turned to the moon you are behind it, sighting down the blade
      const w = ease(span(.06, X.aim - .06, t)), up = ease(span(X.lift, X.aim - .16, t)), hold = span(X.aim, X.loose, t), tr = t < X.lift ? .011 * Math.pow(span(.10, X.lift, t), 1.6) : .011 * kick(t - X.lift, 9), f = drawn(t, 30), go = t > X.loose ? Math.pow((t - X.loose) / (X.chase - X.loose), 2) * .9 : 0;
      const p = b.copy(home).lerp(c3, up); p.addScaledVector(dir, go - .11 * sm(0, .8, hold)); p.x += Math.sin(f * 190) * tr; p.y += Math.abs(Math.sin(f * 143)) * tr * 1.2; q.copy(rest.q).slerp(aim, ease(span(X.turn, X.aim, t))); if (hold > 0 && t < X.loose) { const k = .0022 * hold; p.x += Math.sin(f * 211) * k; p.y += Math.cos(f * 173) * k; } put(p, q);
      sight(tall); cam.position.lerp(S.p, w); cam.position.y += .22 * Math.sin(Math.PI * w); cam.quaternion.slerp(S.q, w); cam.fov = mix(f0, S.f, w) - 5 * sm(0, 1, hold) + 15 * (t > X.loose ? 1 : 0) * span(X.loose, X.chase, t); U.uZoom.value = sm(0, .34, t); }
    else if (t < X.hit) { // and then with it: over the lilies, past him on the hill, and up
      const u = span(X.chase, X.hit, t), e = Math.pow(u, 1.75), z = mix(home.z - 1, -46, e), x = mix(home.x, 4.2, sm(0, 1, u)), y = mix(home.y + .55, 9.6, Math.pow(u, 1.35)), j = ease(span(0, .34, u)); sight(tall); a.set(x - .35, Math.max(y, terrain(x, z) + 2.1), z + 1.7); cam.position.lerpVectors(S.p, a, j); a.copy(cam.position).addScaledVector(dir, 30); a.y -= mix(1.6, 0, e); cam.lookAt(a); q2.copy(cam.quaternion); cam.quaternion.copy(S.q).slerp(q2, j); cam.rotateZ(.15 * Math.sin(u * 5.2) * (1 - u) * j); cam.fov = mix(mix(S.f + 10, tall ? 74 : 60, j), tall ? 34 : 25, Math.pow(u, 2.3)); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
      const far = mix(1.45, 24, Math.pow(u, 3.8)); p3(far, u); c3.addScaledVector(dir, .8 + 5 * u); b.lerpVectors(c3, b, j); q2.setFromAxisAngle(dir, 26 * (t - X.chase) * span(0, .3, u)); q.copy(aim).premultiply(q2); put(b, q); U.uZoom.value = 1; }
    else { cam.position.set(3.85, 9.6, -44.3); const k = 1 - .05 * span(X.hit, X.burst, t); a.copy(cam.position).addScaledVector(dir, 30); cam.lookAt(a); cam.fov = (tall ? 34 : 25) * k; put(b.copy(cam.position).addScaledVector(dir, 60), aim); U.uZoom.value = 1; }
    cam.updateProjectionMatrix(); }
  const S = { p: new THREE.Vector3(), q: new THREE.Quaternion(), f: 42 };
  function sight(tall) { S.p.copy(c3).addScaledVector(dir, -1.55); S.p.x -= .78; S.p.y += .34; a.copy(c3).addScaledVector(dir, 5); a.x -= .42; a.y += .1; M.lookAt(S.p, a, U3.set(0, 1, 0)); S.q.setFromRotationMatrix(M); S.f = tall ? 60 : 42; }
  function p3(far, u) { b.set(mix(.20, 0, sm(.3, 1, u)), mix(-.24, 0, sm(.2, .95, u)), -1).normalize().multiplyScalar(far).applyQuaternion(cam.quaternion).add(cam.position); }

  let cord = null; const cords = v => { if (!cord) { cord = []; kat.traverse(o => { if (o.userData.cord) cord.push(...o.userData.cord); }); } for (const c of cord) c.visible = v; };
  function world(t) { stars.visible = t < .3; cords(t < X.loose); U.uCalm.value = t < X.lift ? sm(0, .25, t) : t < X.loose ? 1 : -1.2; const bl = U.uBlast.value[0]; if (t >= X.loose && t < X.hit) { U.uBlastOn.value = 1; bl.set(home.x, home.z, U.uTime.value - (t - X.loose), 2.0); } else if (t >= X.lift && t < X.loose) { U.uBlastOn.value = 1; bl.set(home.x, home.z, U.uTime.value - (t - X.lift) * .7, .9); } else { bl.w = 0; U.uBlastOn.value = 0; } }
  const scr = v => { a.copy(v).project(cam); return [a.x, a.y]; };
  const stage = t => { let n = 0; CRACKS.forEach(k => { if (t >= k) n++; }); return n; };
  function paint(rt, to, t) { const h = Math.tan(cam.fov * Math.PI / 360); cam.updateMatrixWorld(); cam.matrixWorld.extractBasis(R3, U3, F3); F3.negate(); R3.multiplyScalar(h * cam.aspect); U3.multiplyScalar(h); P.t.value = rt.texture; P.uT.value = t; P.uAs.value = cam.aspect; P.uPx.value.set(1 / rt.width, 1 / rt.height).multiplyScalar(rt.height / 1080);
    b.copy(U.uMoon.value).multiplyScalar(300).add(cam.position); const [mx, my] = scr(b); P.uC.value.set(mx * .5 + .5, my * .5 + .5); if (t >= X.hit) ball(t, rt.width, rt.height); else P.uOff.value = 0;
    const l = t - X.loose, h1 = t - X.hit, n = stage(t), sc = n ? t - CRACKS[n - 1] : 9, u = span(X.chase, X.hit, t); P.uDr.value = sm(.05, X.lift + .05, t); P.uZ.value.set(mx * .5 + .5, my * .5 + .5, t < X.lift ? .22 * Math.pow(span(.15, X.lift, t), 3) : l < 0 ? 0 : t < X.hit ? .10 + .26 * Math.sin(Math.PI * clamp(u * .9 + .12)) : 0); P.uSp.value = l < 0 ? 0 : t < X.hit ? 1.1 * sm(0, .12, u) * (1 - sm(.72, .98, u)) + .8 * kick(l, 10) : 0;
    const [kx, ky] = (kat.updateMatrixWorld(), scr(b.copy(kat.position))); P.uRing.value.set(kx * .5 + .5, ky * .5 + .5, l < 0 ? 0 : 3 * l, l < .08 || t > X.hit ? 0 : .06 * kick(l, 7)); P.uInk.value = l >= 0 && l < .042 ? 1 : l >= .042 && l < .080 ? 2 : 0; P.uHit.value.set(P.uC.value.x + .045 / cam.aspect * .5, P.uC.value.y - .015, h1 < 0 ? 0 : 1.5 * kick(h1, 16) + (n ? .5 * kick(sc, 14) : 0), h1 < 0 ? .45 * sm(.6, 1, u) : 1); 
    const f = drawn(t, 24), sh = l >= 0 && t < X.hit ? .010 * kick(l, 5) + .0032 * Math.sin(Math.PI * u) : n ? .0075 * kick(sc, 13) * (.4 + .2 * n) : 0; P.uSh.value.set(Math.sin(f * 311) * sh, Math.cos(f * 257) * sh, Math.sin(f * 190) * sh * .5); renderer.setRenderTarget(to); field.render(renderer); }
  function overlay(W, H, t) { const c = t - X.burst; if (c < .34) return; const k = clamp((c - .34) / (X.arrive - .06 - X.burst - .34)), s = c > 1.62 ? 1 : NEAR / depth(t);
    birth.arrive(renderer, W, H, { way: 1, b: Math.min(1, .40 + .60 * sm(0, .72, k)), back: sm(1.12, 1.74, c), t, a: sm(.36, 1.0, c), glow: sm(.1, .9, k), spin: -1.5 * Math.pow(1 - k, 2.2), near: 0, at: s === 1 ? null : { x: 0, y: 0, k: s }, split: .010 * Math.pow(1 - k, 2), tint: ICE }); }
  const reset = () => { if (rest.on) { put(rest.p, rest.q); rest.on = false; } U.uCalm.value = 0; U.uBlast.value[0].w = 0; U.uBlastOn.value = 0; stars.visible = true; cords(true); };
  return { X, solo: t => t >= X.hit + .05, camera, world, paint, over: overlay, reset, tests: [.3, .9, 1.5, 2.1, 2.7, 3.3, 4.2, 5.2] };
}
