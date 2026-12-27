// The sound of every way in, made on the spot: nothing is loaded. Steel, wind, water, glass, one deep blow and the light opening.
// `play(ac, out, way, at)` writes the whole thing onto any audio clock, so it can be mixed offline as well as played.
import { X } from './expand.js';
import { T, PASSES } from './gate.js';
import { X as S } from './storm.js';
import { X as M, CRACKS } from './moonfall.js';
import { X as D } from './water.js';
import { X as E } from './eye.js';
let ac, out; const LOUD = .5;

export function play(ac, dest, way, n) {
  const sr = ac.sampleRate, dry = ac.createGain(), wet = ac.createGain(), hall = ac.createConvolver(); dry.connect(dest); wet.gain.value = .34; dry.connect(wet); wet.connect(hall); hall.connect(dest);
  { const k = sr * 2.2 | 0, b = ac.createBuffer(2, k, sr); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let l = 0; for (let i = 0; i < k; i++) { const e = Math.exp(-i / sr * 2.9), w = Math.max(.12, .75 * Math.exp(-i / sr * 2.2)); l += w * (Math.random() * 2 - 1 - l); d[i] = l * e; } } hall.buffer = b; }
  const noise = ac.createBuffer(1, sr * 3 | 0, sr); { const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  // pts: [seconds after `at`, level]
  const amp = (at, pts, pan = 0, to = dry) => { const g = ac.createGain(), p = ac.createStereoPanner(); p.pan.value = pan; g.gain.setValueAtTime(.0001, at); for (const [t, v] of pts) g.gain.exponentialRampToValueAtTime(Math.max(v, .0001), at + t); g.connect(p); p.connect(to); return g; };
  const air = (at, len, f0, f1, q, pts, { pan = 0, type = 'bandpass', bend = 1 } = {}) => { const s = ac.createBufferSource(), f = ac.createBiquadFilter(); s.buffer = noise; s.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, at); f.frequency.exponentialRampToValueAtTime(f1, at + len * bend); s.connect(f); f.connect(amp(at, pts, pan)); s.start(at, Math.random() * 2); s.stop(at + len + .05); };
  const tone = (at, len, f0, f1, pts, { pan = 0, type = 'sine', bend = .6 } = {}) => { const o = ac.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, at); o.frequency.exponentialRampToValueAtTime(f1, at + len * bend); o.connect(amp(at, pts, pan)); o.start(at); o.stop(at + len + .02); };
  // steel through air: a hiss that climbs, and the blade's own ring after it
  const cut = (at, g, pan, ring = 1) => { g *= 1.9; air(at - .035, .15, 1400, 7800, 1.1, [[.03, g * .9], [.06, g * .5], [.14, .0001]], { pan, bend: .5 }); air(at, .2, 5200, 2400, 3, [[.006, g * .45], [.19, .0001]], { pan: -pan }); for (const [f, k, l] of [[2637, .09, .7], [3951, .06, .55], [5870, .045, .4], [7912, .03, .28]]) tone(at, l * ring, f * (1 + pan * .02), f * (1 + pan * .02) * .996, [[.004, k * g], [l * ring, .0001]], { pan: pan * .6 }); };
  // a blow you feel more than hear: no drum in it, only weight
  const blow = (at, g, f0 = 92, f1 = 27, len = 1.5) => { g *= .82; tone(at, len, f0, f1, [[.008, g], [.25, g * .7], [len, .0001]], { bend: .35 }); tone(at, len * .7, f0 * 1.5, f1 * 1.5, [[.006, g * .35], [len * .6, .0001]], { bend: .25 }); air(at, .5, 900, 90, .5, [[.006, g * .5], [.45, .0001]], { type: 'lowpass', bend: .4 }); };
  const glass = (at, g) => { air(at, .34, 6400, 3000, .7, [[.004, g], [.09, g * .4], [.32, .0001]]); for (let i = 0; i < 46; i++) { const t = at + Math.pow(Math.random(), 2.1) * .95, f = 2300 + Math.random() * 6200, l = .05 + Math.random() * .22; tone(t, l, f, f * .995, [[.002, g * (.02 + .07 * Math.random()) * (1 - (t - at) * .7)], [l, .0001]], { pan: Math.random() * 1.6 - .8 }); } };
  // everything drawn in to a point, then let go
  const draw = (a, b, g) => { const l = b - a; air(a, l, 260, 5200, 1.4, [[l * .55, g * .22], [l * .96, g * .95], [l, .0001]]); for (const [f, k] of [[110, 1], [164.8, .7], [220, .5]]) tone(a, l, f, f * 4, [[l * .5, g * .035 * k], [l * .96, g * .15 * k], [l, .0001]], { type: 'triangle', bend: 1 }); tone(a, l, 38, 74, [[l * .9, g * .5], [l, .0001]], { bend: 1 }); };
  const open = at => { blow(at, 1.15, 118, 30, 2.3); air(at, 1.4, 7000, 420, .5, [[.006, .75], [.2, .30], [1.3, .0001]], { bend: .7 });
    for (const [f, k, d] of [[220, .10, 0], [329.6, .085, .02], [440, .07, .04], [554.4, .055, .07], [659.3, .05, .1], [987.8, .03, .14]]) for (const u of [-1, 1]) tone(at + d, 2.6, f * (1 + u * .0022), f * (1 + u * .0022), [[.05, k], [.7, k * .55], [2.5, .0001]], { pan: u * .5, type: f < 400 ? 'triangle' : 'sine' });
    for (let i = 0; i < 34; i++) { const t = at + .06 + Math.pow(Math.random(), 1.4) * .95, f = [1318.5, 1760, 2217.5, 2637, 3520, 4435][Math.random() * 6 | 0]; tone(t, .3, f, f, [[.004, .022 * (1.1 - (t - at) * .8)], [.28, .0001]], { pan: Math.random() * 1.8 - .9 }); } };

  if (way === 'gate') {
    T.cuts.forEach((c, i) => { const last = i === T.cuts.length - 1; cut(n + c + .02, i === 0 ? 1 : .5 + i * .06, i % 2 ? .55 : -.55, i === 0 ? 1.5 : .8); tone(n + c + .02, .16, i ? 150 : 110, 48, [[.004, i ? .32 : .75], [.15, .0001]]); if (last) tone(n + T.ink, .12, 1200, 900, [[.002, .10], [.1, .0001]], { type: 'triangle' }); });
    blow(n + T.fall, 1.1, 96, 29, 1.2); glass(n + T.fall, .62);
    air(n + T.fall + .1, T.out - T.fall - .1, 180, 1500, .7, [[.5, .16], [1.2, .34], [T.out - T.fall - .12, .85], [T.out - T.fall - .1, .0001]], { bend: 1 });
    PASSES.forEach((p, i) => { if (p < T.fall + .1) return; const near = (PASSES[i + 1] || T.out) - p, l = Math.min(.34, Math.max(.07, near * 1.5)), s = i % 2 ? 1 : -1, g = .55 + .75 * i / PASSES.length; air(n + p - l * .55, l * 1.3, 420 + i * 34, 210 + i * 12, 1.1, [[l * .5, g], [l * 1.25, .0001]], { pan: s * .5, bend: 1 }); tone(n + p - .01, Math.max(.07, l * .7), 84 + i * 2, 44, [[.01, g * .55], [Math.max(.06, l * .65), .0001]]); });
    draw(n + T.draw, n + T.form + .02, .85); open(n + T.burst);
  } else if (way === 'storm') {
    air(n, S.hush, 180, 620, .6, [[S.hush * .7, .55], [S.hush - .02, .8], [S.hush, .0001]], { bend: 1 }); air(n, S.hush, 6200, 7400, .5, [[.2, .10], [S.hush - .02, .17], [S.hush, .0001]]); tone(n + .05, S.hush, 46, 34, [[.3, .5], [S.hush, .0001]]);   // rain and wind, and then none of it
    const w = S.strike - S.hush; for (const [f, g] of [[2093, .022], [3136, .018], [4699, .013]]) tone(n + S.hush + .1, w - .1, f, f * 1.5, [[w * .6, g * .5], [w - .13, g * 1.7], [w - .1, .0001]], { bend: 1 }); tone(n + S.hush, w, 58, 61, [[w * .5, .05], [w - .02, .22], [w, .0001]], { type: 'sawtooth' });
    for (let i = 0; i < 46; i++) { const k = Math.pow(Math.random(), .45), t = n + S.hush + .12 + k * (w - .14); air(t, .012, 5200 + Math.random() * 3600, 3000, 1.5, [[.001, .04 + .26 * k * Math.random()], [.011, .0001]], { pan: Math.random() * 1.2 - .6 }); }
    const s = n + S.strike; air(s, .10, 9000, 3200, .4, [[.0015, 1.5], [.03, .8], [.095, .0001]]); [.0, .05, .115, .20, .27].forEach((d, i) => air(s + d, .16, 5200 - i * 600, 500, .5, [[.002, 1.05 - i * .14], [.03, .4], [.15, .0001]], { pan: i % 2 ? .5 : -.4 })); blow(s, 1.35, 122, 23, 1.9); cut(s + .01, .7, 0, 1.8);
    for (let i = 0; i < 9; i++) air(s + .16 + i * .13 + Math.random() * .05, .5, 260 - i * 14, 70, .7, [[.05, .62 * Math.exp(-i * .22) * (.6 + Math.random() * .7)], [.48, .0001]], { type: 'lowpass', pan: Math.random() * 1.4 - .7 });   // it rolls away over the hills
    air(n + S.climb, S.ride - S.climb + .1, 240, 2600, .7, [[.4, .20], [S.ride - S.climb - .05, .62], [S.ride - S.climb + .1, .0001]], { bend: 1 }); draw(n + S.climb + .2, n + S.core + .02, .72); tone(n + S.ride, S.core - S.ride, 60, 240, [[.4, .06], [S.core - S.ride - .04, .20], [S.core - S.ride, .0001]], { type: 'sawtooth', bend: 1 }); open(n + S.core);
  } else if (way === 'moon') {
    air(n, M.lift + .1, 420, 150, .7, [[.05, .3], [M.lift + .08, .0001]], { bend: 1 }); for (let i = 0; i < 16; i++) { const t = n + .15 + Math.pow(i / 16, .8) * (M.lift - .15); air(t, .03, 900 + i * 60, 500, 2, [[.002, .05 + .012 * i], [.028, .0001]], { pan: .3 }); }   // it shivers in the ground
    const up = M.aim - M.lift; air(n + M.lift, up, 1500, 6400, 5, [[.10, .16], [up * .55, .20], [up - .02, .0001]], { bend: .9 }); tone(n + M.lift, up, 62, 92, [[up * .6, .30], [up, .0001]], { bend: 1 }); for (const [f, g] of [[2489, .05], [3729, .036], [6271, .02]]) tone(n + M.lift + .34, .9, f, f * 1.004, [[.03, g], [.86, .0001]]);   // steel leaving the ground, slowly
    air(n + M.turn + .10, .46, 800, 380, 1.2, [[.22, .26], [.45, .0001]], { pan: .4 }); tone(n + M.aim, .07, 1800, 1500, [[.002, .10], [.06, .0001]], { type: 'triangle' });
    const l = n + M.loose, r = M.hit - M.loose; blow(l, 1.25, 116, 27, 1.1); cut(l + .02, 1.1, .1, 1.3); air(l + .03, r, 420, 2700, .7, [[.05, .55], [r * .6, .5], [r - .05, .95], [r - .02, .0001]], { bend: 1 });
    [[.72, .6], [.90, -.6]].forEach(([d, p]) => { air(l + d - .05, .24, 1500, 380, 1, [[.05, .9], [.23, .0001]], { pan: p }); tone(l + d - .02, .18, 96, 44, [[.01, .5], [.17, .0001]]); });   // past him, then past the gate
    const h = n + M.hit; for (const [f, g] of [[1864.7, .16], [2793.8, .10], [4186, .07], [6644, .04]]) tone(h, 1.3, f, f * .999, [[.002, g], [1.25, .0001]]); tone(h, .3, 70, 38, [[.004, .7], [.28, .0001]]);   // one clear note, a very long way off
    const stone = (t, g, p = 0) => { air(t, .07, 2600, 420, .8, [[.0015, g], [.025, g * .4], [.065, .0001]], { pan: p }); air(t + .005, .34, 420, 90, .7, [[.01, g * .9], [.32, .0001]], { type: 'lowpass', pan: p }); tone(t, .22, 96, 42, [[.003, g * .9], [.21, .0001]]); };
    CRACKS.forEach((c, i) => { stone(n + c, .42 + i * .15, i % 2 ? .35 : -.35); for (let j = 0; j < 3 + i * 3; j++) air(n + c + .02 + Math.random() * .12, .02, 1500 + Math.random() * 2200, 700, 2, [[.001, .10 + .05 * i], [.018, .0001]], { pan: Math.random() * 1.4 - .7 }); });
    const b = n + M.burst; blow(b, 1.3, 104, 22, 2.4); for (let i = 0; i < 16; i++) stone(b + Math.pow(Math.random(), 1.6) * 1.25, .16 + .42 * Math.random() * (1 - i / 22), Math.random() * 1.6 - .8); air(b, 1.9, 300, 70, .6, [[.03, .8], [.7, .42], [1.85, .0001]], { type: 'lowpass' }); open(b + .06);
    air(b + .85, .8, 500, 1700, 1, [[.42, .34], [.78, .0001]], { pan: -.3 }); air(b + 1.0, .7, 620, 1500, 1, [[.36, .30], [.68, .0001]], { pan: .5 });   // the last pieces going by
  } else if (way === 'water') {
    const f0 = D.still - D.flood; air(n + D.flood, f0 + .1, 200, 460, .5, [[f0 * .4, .30], [f0 * .75, .40], [f0, .10], [f0 + .08, .0001]], { type: 'lowpass', bend: 1 }); air(n + .3, f0 - .2, 900, 1500, 1.2, [[f0 * .5, .05], [f0 - .25, .0001]]); for (let i = 0; i < 26; i++) { const t = n + .4 + Math.random() * (f0 - .6), f = 240 + Math.random() * 420; tone(t, .09, f, f * 1.7, [[.01, .045], [.085, .0001]], { pan: Math.random() * 1.2 - .6 }); }   // it rises without a splash
    const d = n + D.drop; tone(d, .10, 720, 1680, [[.003, .55], [.09, .0001]], { bend: .8 }); tone(d + .012, .5, 1244.5, 1240, [[.004, .12], [.48, .0001]]); tone(d + .16, .07, 980, 1900, [[.003, .20], [.065, .0001]], { bend: .8, pan: .2 }); for (const [f, g] of [[622.3, .07], [932.3, .05], [1864.7, .025]]) tone(d + .02, 1.6, f, f, [[.03, g], [1.5, .0001]]);
    const u = n + D.turn + .36; air(n + D.turn, .38, 200, 900, .8, [[.30, .34], [.37, .0001]], { bend: 1 }); air(u, 1.1, 1700, 120, .6, [[.02, .95], [.22, .42], [1.05, .0001]], { type: 'lowpass', bend: .3 }); tone(u, 1.3, 78, 34, [[.02, .85], [1.25, .0001]]);   // under
    const len = D.arrive - D.turn - .36; tone(u, len, 55, 55, [[.5, .20], [len * .7, .26], [len, .0001]]); air(u, len, 170, 240, .8, [[.4, .34], [len * .6, .22], [len, .0001]], { type: 'lowpass' }); for (let i = 0; i < 46; i++) { const t = u + .05 + Math.pow(Math.random(), 1.4) * 2.6, f = 240 + Math.random() * 620, k = .04 + Math.random() * .05; tone(t, k, f, f * 1.8, [[.006, .10 * (1 - (t - u) * .28)], [k, .0001]], { pan: Math.random() * 1.4 - .7 }); }
    const p = n + D.pass + .55; air(p, 1.3, 150, 330, .9, [[.55, .62], [1.25, .0001]], { type: 'lowpass', pan: -.4 }); air(p + .45, 1.1, 260, 170, 1, [[.35, .45], [1.05, .0001]], { type: 'lowpass', pan: .5 }); tone(p + .1, 1.4, 92, 61, [[.5, .26], [1.35, .0001]]);   // the weight of him going past
    const c = n + D.gather - .75, cl = D.arrive - D.gather + 1.85; for (const [f, g, w] of [[110, .13, 0], [164.8, .11, .25], [220, .10, .6], [277.2, .07, 1.0], [329.6, .07, 1.4], [493.9, .045, 1.8], [659.3, .035, 2.1]]) for (const q of [-1, 1]) tone(c + w, cl - w, f * (1 + q * .0025), f * (1 + q * .0025), [[.7, g * .5], [(cl - w) * .62, g], [cl - w, .0001]], { pan: q * .55, type: f < 300 ? 'triangle' : 'sine' });
    for (let i = 0; i < 46; i++) { const k = Math.pow(Math.random(), .6), t = c + .4 + k * 2.1, f = [1318.5, 1760, 2217.5, 2637, 3520][Math.random() * 5 | 0]; tone(t, .34, f, f, [[.01, .008 + .018 * k], [.32, .0001]], { pan: Math.random() * 1.8 - .9 }); } tone(n + D.gather + 1.60, 1.4, 88, 55, [[.05, .42], [1.3, .0001]]);
  } else if (way === 'eye') {
    air(n, E.cut, 320, 4200, .8, [[E.cut * .5, .22], [E.cut - .02, 1.15], [E.cut, .0001]], { bend: 1 }); tone(n, E.cut, 44, 130, [[E.cut - .03, .7], [E.cut, .0001]], { bend: 1 });   // and then nothing at all
    air(n + E.cut + .08, E.dive - E.cut, 340, 480, 1.4, [[.5, .055], [1.2, .045], [E.dive - E.cut, .0001]]); tone(n + E.open, .04, 420, 300, [[.003, .05], [.036, .0001]]); tone(n + E.open + .083, .05, 380, 250, [[.003, .08], [.045, .0001]]);
    const o = n + E.open + .166; tone(o, 1.1, 74, 33, [[.006, .95], [1.05, .0001]]); cut(o, .75, 0, 1.6); air(o, .5, 900, 260, .6, [[.01, .5], [.48, .0001]], { type: 'lowpass' }); for (const [f, g] of [[1760, .045], [2637, .035], [3951, .02]]) tone(n + E.glint, .8, f, f * 1.002, [[.10, g], [.78, .0001]], { pan: .2 });
    const s = n + E.snap, w = E.lock - E.snap; air(s - .10, .10, 700, 6200, 1.2, [[.09, .55], [.1, .0001]], { bend: 1 }); air(s, .14, 7600, 1500, .7, [[.002, 1.0], [.13, .0001]]); blow(s, .95, 128, 30, 1.0); for (const [f, g] of [[3322, .06], [4978, .045]]) tone(s, .9, f, f * 1.01, [[.004, g], [.85, .0001]]);
    for (const [f, g] of [[55, .30], [82.4, .20], [110, .14], [164.8, .08]]) for (const q of [-1, 1]) tone(s + .12, w - .12, f * (1 + q * .004), f * 1.12 * (1 + q * .004), [[.3, g * .45], [w - .2, g], [w - .12, .0001]], { pan: q * .5, type: 'sawtooth', bend: 1 });   // it opens, and it burns
    air(s + .15, w - .15, 500, 2300, .9, [[.35, .20], [w - .22, .55], [w - .15, .0001]], { bend: 1 }); for (let i = 0; i < 30; i++) air(s + .2 + Math.random() * (w - .3), .05, 900 + Math.random() * 1900, 600, 1.6, [[.004, .05 + .10 * Math.random()], [.046, .0001]], { pan: Math.random() * 1.2 - .1 }); for (let i = 0; i < 6; i++) tone(s + .22 + i * .11, .5, [659.3, 740, 880, 987.8, 1108.7, 1318.5][i], [659.3, 740, 880, 987.8, 1108.7, 1318.5][i], [[.02, .05], [.48, .0001]], { pan: i % 2 ? .4 : -.4 });
    const k = n + E.lock; cut(k, 1.0, 0, 1.9); blow(k, 1.0, 112, 27, 1.1); tone(k, .05, 1500, 900, [[.002, .30], [.045, .0001]], { type: 'square' });
    draw(n + E.dive, n + E.inside + .36, .95); open(n + E.inside + .34);
  } else {
    air(n, X.still + .06, 260, 1900, .8, [[X.still - .04, .42], [X.still + .05, .0001]], { bend: 1 }); tone(n + X.still, .5, 64, 36, [[.006, .6], [.45, .0001]]);
    air(n + X.still, 1.24, 130, 520, .8, [[.7, .34], [X.blade - X.still - .06, .6], [X.blade - X.still - .02, .0001]], { bend: 1 }); tone(n + X.still, X.blade - X.still, 33, 58, [[.9, .42], [X.blade - X.still - .02, .0001]], { bend: 1 });
    air(n + X.close + .03, .26, 2200, 6400, 6, [[.03, .16], [.22, .22], [.26, .0001]], { bend: 1 }); for (const [f, g] of [[2140, .05], [3420, .035], [5230, .02]]) tone(n + X.close + .05, .5, f, f * 1.01, [[.02, g], [.36, .0001]]);
    cut(n + X.blade + .02, 1.25, .2, 1.9); tone(n + X.blade, .3, 130, 44, [[.004, .7], [.28, .0001]]);                 // the strike, and then he holds it
    blow(n + X.wide, 1.2, 104, 25, 1.7); air(n + X.wide, .72, 2600, 240, .5, [[.01, .8], [.25, .42], [.7, .0001]], { bend: .8 });   // what it does
    air(n + X.wide + .1, 1.1, 480, 1500, .6, [[.3, .30], [.8, .16], [1.05, .0001]]); for (let i = 0; i < 40; i++) { const t = n + X.wide + .1 + Math.random() * 1.1; air(t, .03, 2600 + Math.random() * 3000, 1600, 2, [[.002, .05 + .14 * Math.random()], [.028, .0001]], { pan: Math.random() * 1.6 - .8 }); }   // the sky burning
    draw(n + X.rise, n + X.form + .02, .85); open(n + X.burst);
  }
}
export function score(way) {
  try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } catch { return; }
  hush(); const press = ac.createDynamicsCompressor(); press.threshold.value = -14; press.ratio.value = 5; press.attack.value = .003; press.release.value = .18; out = ac.createGain(); out.gain.value = LOUD; press.connect(out); out.connect(ac.destination); play(ac, press, way, ac.currentTime + .02);
}
export function hush(quick) { if (out) { const o = out; out = null; o.gain.setTargetAtTime(0, ac.currentTime, quick ? .06 : .01); setTimeout(() => o.disconnect(), 500); } }
