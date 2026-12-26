// Every way from the desktop into ASFA that is shot inside the live scene, behind one door: whichever is playing is the one main.js sees.
import { createExpand } from './expand.js';
import { createFilm } from './film.js';
import { createBolts } from './bolts.js';
import { createStorm } from './storm.js';
import { createMoonfall } from './moonfall.js';
import { createWater } from './water.js';
import { createEye } from './eye.js';
export function createWays(ctx) {
  const expand = createExpand(ctx), { birth, mind } = expand, bolts = createBolts(), more = { ...ctx, birth, mind, bolts, expand };
  const films = { expand, storm: createFilm(createStorm(more)), moon: createFilm(createMoonfall(more)), water: createFilm(createWater(more)), eye: createFilm(createEye(more)) }; let on = expand;
  return { films, mind, names: Object.keys(films), pick(n) { on = films[n] || expand; return this; }, get film() { return on; }, get name() { return Object.keys(films).find(k => films[k] === on); }, get X() { return on.X; },
    camera() { on.camera(); }, tick(dt) { on.tick(dt); }, render(rt, to) { on.render(rt, to); }, top(W, H) { on.top(W, H); }, impact: () => on.impact(), play(f) { on.play(f); }, seek(t) { on.seek(t); }, clear() { on.clear(); }, prepare(step, draw) { on.prepare(step, draw); }, pace: () => on.pace(), free() { on.free(); },
    get t() { return on.t; }, get active() { return on.active; }, get solo() { return !!on.solo; }, get rest() { return on.rest; } };
}
