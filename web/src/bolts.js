// Lightning the way it is drawn for film: angular, forked, thick where it matters, and drawn again every couple of frames.
// Bolts are made of short capsules laid into a buffer of their own, each pixel keeping only the brightest, so the joints are clean.
import * as THREE from 'three';
import { seeded } from './film.js';
const MAX = 2600;
export function createBolts() {
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
  const A = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4), B = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4); A.setUsage(THREE.DynamicDrawUsage); B.setUsage(THREE.DynamicDrawUsage); g.setAttribute('a', A); g.setAttribute('b', B);
  const U = { uAs: { value: 1 } }, mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
    vertexShader: `attribute vec4 a,b; uniform float uAs; varying vec2 vP; varying vec4 vA,vB; void main(){ vA=a; vB=b; float w=max(b.x,b.y)*13.+.02; vec2 d=a.zw-a.xy; float l=max(length(d),1e-5); d/=l; vP=mix(a.xy,a.zw,position.x*.5+.5)+d*position.x*w+vec2(-d.y,d.x)*position.y*w; gl_Position=vec4(vP.x/uAs,vP.y,0.,1.); }`,
    fragmentShader: `varying vec2 vP; varying vec4 vA,vB; void main(){ vec2 d=vA.zw-vA.xy,q=vP-vA.xy; float k=clamp(dot(q,d)/max(dot(d,d),1e-9),0.,1.),r=length(q-d*k),w=mix(vB.x,vB.y,k); float x=r/max(w,1e-5); gl_FragColor=vec4(smoothstep(1.,.72,x)*vB.z,exp(-x*.62)*vB.z,exp(-x*.23)*vB.z*smoothstep(13.,8.,x),1.); }` }));   // r the white core, g the hot skin, b the light round it
  mesh.frustumCulled = false; const scene = new THREE.Scene(); scene.add(mesh); const cam = new THREE.Camera(), rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false }); let n = 0; const cc = new THREE.Color();
  const seg = (x0, y0, x1, y1, w0, w1, p) => { if (n >= MAX) return; A.array.set([x0, y0, x1, y1], n * 4); B.array.set([w0, w1, p, 0], n * 4); n++; };
  // a run of points [x, y, width]: straight capsules between them
  function path(P, p = 1) { for (let i = 0; i < P.length - 1; i++) seg(P[i][0], P[i][1], P[i + 1][0], P[i + 1][1], P[i][2], P[i + 1][2], p); }
  // From a to b, broken into sharp corners. `keep` tapers the far end; forks leave it at the corners and die in the air.
  function bolt(a, b, { w = .006, p = 1, rough = .17, seed = 1, forks = 5, deep = 2, keep = 1, steps = 5, upto = 1 } = {}) {
    const r = seeded((seed * 7919 + 13) % 2147483646 + 1); r(); r(); let P = [a, b], L = Math.hypot(b[0] - a[0], b[1] - a[1]), k = rough;
    for (let i = 0; i < steps; i++) { const Q = [P[0]]; for (let j = 0; j < P.length - 1; j++) { const [x0, y0] = P[j], [x1, y1] = P[j + 1], l = Math.hypot(x1 - x0, y1 - y0) || 1e-6, m = .35 + r() * .3, o = (r() * 2 - 1) * k * L; Q.push([x0 + (x1 - x0) * m - (y1 - y0) / l * o, y0 + (y1 - y0) * m + (x1 - x0) / l * o], P[j + 1]); } P = Q; k *= .52; }
    const N = Math.max(2, Math.ceil(P.length * upto)); path(P.slice(0, N).map(([x, y], i) => [x, y, w * (1 - (1 - keep) * i / (P.length - 1)) * (.75 + .5 * r())]), p);
    if (deep > 0) for (let i = 0; i < forks; i++) { const at = 2 + (r() * (P.length - 5) | 0); if (at >= N) continue; const [x, y] = P[at], dir = Math.atan2(b[1] - a[1], b[0] - a[0]) + (r() < .5 ? -1 : 1) * (.35 + r() * .75), l = L * (.10 + .30 * r() * r()) * (deep > 1 ? 1 : .8); bolt([x, y], [x + Math.cos(dir) * l, y + Math.sin(dir) * l], { w: w * (.30 + .28 * r()), p: p * .8, rough: rough * 1.15, seed: seed * 31 + i * 17 + deep, forks: 3, deep: deep - 1, keep: 0, steps: steps - 1 }); }
  }
  function begin() { n = 0; }
  function render(renderer, W, H) { const q = renderer.getPixelRatio(), pw = Math.round(W * q), ph = Math.round(H * q); if (rt.width !== pw || rt.height !== ph) rt.setSize(pw, ph); U.uAs.value = W / H; g.instanceCount = n; A.needsUpdate = B.needsUpdate = true; const auto = renderer.autoClear, ca = renderer.getClearAlpha(); renderer.getClearColor(cc); renderer.setClearColor(0, 0); renderer.setRenderTarget(rt); renderer.clear(); renderer.autoClear = false; if (n) renderer.render(scene, cam); renderer.autoClear = auto; renderer.setClearColor(cc, ca); return rt.texture; }
  return { begin, bolt, path, seg, render, tex: rt.texture, get n() { return n; } };
}
// how the buffer becomes light: `c` the colour of the air round it
export const GLOW = 'vec3 bolt(vec3 b,vec3 c){ return vec3(1.,.985,1.)*b.r*3.2+mix(c,vec3(1.),.45)*b.g*1.5+c*b.b*.55; }';
