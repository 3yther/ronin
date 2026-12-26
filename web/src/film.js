// What every way in shares: the clock, the noise, a full-screen painter, and a stand-in for each film's own shots.
// A film is { X, camera, world, paint, over, impact, solo, reset, tests }; solo says when the field is out of sight and needn't be drawn. Its times are in seconds, and seek() can hold any of them still.
import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sm = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); }, mix = (a, b, k) => a + (b - a) * k;
export const span = (a, b, v) => clamp((v - a) / (b - a)), out = (k, p = 3) => 1 - Math.pow(1 - clamp(k), p), kick = (t, k) => t < 0 ? 0 : Math.exp(-t * k);
// Drawn on twos: the hand holds each drawing for two frames of film while the camera runs on.
export const drawn = (t, n = 12) => Math.floor(t * n + 1e-4) / n;
export const seeded = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
export const NOISE = `float hh(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  float nn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y); }
  float ff(vec2 p){ return .5*nn(p)+.25*nn(p*2.03+7.)+.125*nn(p*4.1+13.)+.0625*nn(p*8.3+29.); }`;
const VS = 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }';
export const painter = (uniforms, fragmentShader, more = {}) => new FullScreenQuad(new THREE.ShaderMaterial({ uniforms, depthTest: false, depthWrite: false, vertexShader: VS, fragmentShader: `varying vec2 v; ${NOISE} ${fragmentShader}`, ...more }));
export const over = { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor };   // colour is added, alpha is how much of what's beneath goes

export function createFilm(f, renderer) {
  let t = -1, done = null, told = false, freeze = false, shown = 0; const laps = [];
  const at = () => { f.world?.(t); };
  return {
    X: f.X, get t() { return t; }, get active() { return t >= 0; }, get solo() { return t >= 0 && !!f.solo?.(t); }, get rest() { return !freeze && told && t >= f.X.arrive && shown > 1; }, free() { freeze = false; },
    camera() { if (t >= 0) f.camera(t); },
    tick(dt) { if (t < 0) return; if (!freeze && t < f.X.arrive) laps.push(performance.now()); if (!freeze) t = Math.min(f.X.arrive, t + dt); at(); if (t >= f.X.arrive && !told) { told = true; done?.(); } },
    render(rt, to) { f.paint(rt, to, t); },
    top(W, H) { shown = t >= f.X.arrive ? shown + 1 : 0; f.over(W, H, t); },
    impact: () => f.impact?.(t) ?? 0,
    play(g) { done = g; told = false; freeze = false; laps.length = 0; t = 0; },
    seek(v) { freeze = true; if (t < 0) told = true; t = v; at(); },
    clear() { t = -1; f.reset?.(); },
    // one frame of every shot, out of sight, so nothing is built for the first time on the way in
    prepare(step, draw) { if (t >= 0) return; for (const v of f.tests) { this.seek(v); step(0); draw(); } this.clear(); freeze = false; step(0); draw(); },
    pace() { const g = laps.slice(1).map((v, i) => [v - laps[i], (laps[i] - laps[0]) / 1000]), d = g.map(x => x[0]).sort((a, b) => a - b); return d.length ? `${d.length} frames, middle ${d[d.length >> 1].toFixed(1)}ms, slowest ${g.sort((a, b) => b[0] - a[0]).slice(0, 5).map(([v, t]) => `${v.toFixed(0)}ms at ${t.toFixed(2)}s`).join(', ')}` : 'none'; },
  };
}
