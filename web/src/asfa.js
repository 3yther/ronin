// ASFA's front door. From the Great Wave the print goes back to ink. From the samurai field there are four ways in: the cuts and torii gates (gate.js) and three shot inside the live scene (ways.js).
// Which one you get is dealt like cards, so all four come round before any comes back. Every one ends on the exact picture
// Command opens with, and then the real ASFA takes over, full screen. Everything else is one click away in ASFA's own top bar.
import { createGate, T } from './gate.js';
import { score, hush, play } from './score.js';
const CSS = `
.leaving .ui,.leaving #song,.leaving #star,.expanding #tone{opacity:0!important;transition:opacity .16s!important}
#gate{position:fixed;inset:0;width:100%;height:100%;z-index:50;display:none;background:#05080d}#gate.on{display:block}`;
export const WAYS = ['gate', 'expand', 'storm', 'water'], KEY = 'ronin.ways';

export function createAsfa({ send, snap, still, wave, expand: film, warm: rehearse }) {
  const st = document.createElement('style'); st.textContent = CSS; document.head.append(st);
  const gate = createGate(film), home = '/'; let path = home, leaving = false, sent = false, next = '', ready = '', last = '';
  let deck = []; try { deck = JSON.parse(localStorage.getItem(KEY) || '[]').filter(w => WAYS.includes(w)); } catch { /* a fresh deck will do */ }
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(deck)); } catch { /* it only means the deck starts again */ } };
  function deal() { if (!deck.length) { deck = [...WAYS]; for (let i = deck.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [deck[i], deck[j]] = [deck[j], deck[i]]; } if (deck[0] === last) deck.push(deck.shift()); } return deck[0]; }
  const arrive = () => { if (!sent) { sent = true; send({ type: 'asfaOpen', path }); } };
  // The next way is chosen ahead of time and rehearsed out of sight, so its first shot doesn't stutter.
  function warm(want) { if (still || leaving || wave.on) return; next = WAYS.includes(want) ? want : next || deal(); if (ready === next) return; if (!ready) gate.prepare(); ready = next; if (next !== 'gate') { film.pick(next); rehearse(); } }
  // Only Command has the hive mind they all end on, so other pages get the gates, ending in the dark.
  function enter(to = home, want) {
    if (leaving) return; path = to;
    if (wave.on && !still) { leaving = true; sent = false; document.body.classList.add('leaving'); send({ type: 'asfaLoad', path }); wave.leave(arrive); return; }   // the print has its own way out
    if (path === home) warm(want); else if (!ready) warm(); leaving = true; sent = false; const way = still || path !== home ? 'gate' : next, img = way === 'gate' && !still ? snap() : null; document.body.classList.add('leaving'); document.body.classList.toggle('expanding', way !== 'gate');
    send({ type: 'asfaLoad', path: path === home && !still ? '/?in=expand' : path });   // the page loads behind the passage, so it is ready on arrival
    if (path === home) { last = way; if (deck[0] === way) deck.shift(); else deck = deck.filter(w => w !== way); keep(); next = ''; }
    if (still) arrive(); else { score(way); way === 'gate' ? gate.play(img, arrive, path === home) : film.pick(way).play(arrive); }
  }
  addEventListener('pointerdown', () => { if (leaving && !sent) { hush(true); arrive(); } }, true);   // a click skips the rest of the way
  // The app calls this once ASFA covers the screen (or could not open), so the desktop is whole again underneath, and the next way is made ready.
  function back() { leaving = false; gate.clear(); film.clear(); document.body.classList.remove('leaving', 'expanding'); if (wave.on) wave.print(true); else setTimeout(() => warm(), 1200); }
  return { enter, back, sound: play, warm, gate, film, T, get way() { return last; }, get next() { return next; } };
}
