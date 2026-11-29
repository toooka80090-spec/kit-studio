// مانسا موسى — الحلقة 1/3 (31.76 ث، 953 إطاراً)
import { M, clamp, lerp, lerp3, ramp, blinkAt, q, R, FX, dist, smooth, LIGHTS, mkShots, mkShotAt, interp, finishCam, breathe, pop, RNG, tintFor, camel } from './common.js';
export const FPS = 30, TOTAL = 953, DECK = 0;
export { LIGHTS };
export const SHOTS = mkShots([['hook', 0, 179, 'day'], ['name', 180, 242, 'day'], ['mali', 243, 316, 'day'], ['gold', 317, 436, 'golden'], ['mecca', 437, 502, 'day'],
  ['light', 503, 557, 'day'], ['caravan', 558, 701, 'golden'], ['cairo', 702, 771, 'day'], ['problem', 772, 884, 'night'], ['cta', 885, 952, 'day']]);
export const shotAt = mkShotAt(SHOTS);
export const lightFor = (S) => ({ ...LIGHTS[S.light] });
const walkX = (f, x0, v = 0.9) => x0 - v * f / 30;
const CAMS = {
  hook: [{ f: 0, pos: [-0.45, 1.65, 1.5], look: [-0.5, 1.5, 0], fov: 26 }, { f: 40, pos: [-0.85, 1.65, 1.6], look: [-0.9, 1.5, 0], fov: 26 }, { f: 150, pos: [3.5, 2.3, 9.5], look: [-1.5, 1.6, 0], fov: 40 }, { f: 179, pos: [3.4, 2.3, 9.2], look: [-1.8, 1.6, 0], fov: 39 }],
  name: [{ f: 180, pos: [-4.6, 1.85, 3.0], look: [-5.0, 1.75, 0.6], fov: 34 }, { f: 242, pos: [-4.7, 1.85, 2.6], look: [-5.1, 1.75, 0.6], fov: 32 }],
  mali: [{ f: 243, pos: [-100, 3.2, 16], look: [-100, 4, -8], fov: 44 }, { f: 316, pos: [-100, 2.6, 13], look: [-100, 3.6, -8], fov: 42 }],
  gold: [{ f: 317, pos: [-100.4, 0.9, -9.6], look: [-100.9, 0.55, -12.6], fov: 40 }, { f: 436, pos: [-100.6, 1.2, -9.2], look: [-101.0, 0.9, -12.4], fov: 42 }],
  mecca: [{ f: 437, pos: [-100.3, 1.9, -6.4], look: [-100.6, 1.65, -10.4], fov: 36 }, { f: 502, pos: [-100.3, 1.9, -6.9], look: [-100.6, 1.65, -10.4], fov: 34 }],
  light: [{ f: 503, pos: [-6, 1.6, 3.2], look: [-6.6, 1.3, 0], fov: 32 }, { f: 557, pos: [-1, 4, 14], look: [-8, 1.4, 0], fov: 42 }],
  caravan: [{ f: 558, pos: [6, 6, 22], look: [-10, 1.2, 0], fov: 40 }, { f: 701, pos: [2, 4.5, 18], look: [-14, 1.2, 0], fov: 38 }],
  cairo: [{ f: 702, pos: [117, 2.2, 3.5], look: [100, 4, -2], fov: 46 }, { f: 771, pos: [116, 2.0, 3.0], look: [100, 4.2, -2], fov: 44 }],
  problem: [{ f: 772, pos: [101.6, 1.7, 1.4], look: [100.4, 1.55, -1.6], fov: 34 }, { f: 884, pos: [101.0, 1.65, 0.3], look: [100.4, 1.5, -1.6], fov: 30, roll: 4 }],
  cta: [{ f: 885, pos: [-4.6, 1.85, 2.6], look: [-5.0, 1.65, 0.6], fov: 34 }, { f: 952, pos: [-4.6, 1.85, 2.3], look: [-5.0, 1.65, 0.6], fov: 32 }],
};
export const camAt = (f) => { const S = shotAt(f), K = CAMS[S.id]; return finishCam(interp(K, f), f, S, K[0], [{ f: 150, a: 0.02 }, { f: 790, a: 0.02 }], [702]); };
export const dofAt = (f) => { const S = shotAt(f), C = camAt(f), d = (p, c) => ({ focus: dist(C.pos, p), cinf: c });
  switch (S.id) { case 'hook': return d(f < 60 ? [-0.6, 1.9, 0] : [-1.5, 1.6, 0], f < 60 ? 12 : 4); case 'name': case 'cta': return d([-5.0, 1.75, 0.6], 11); case 'mali': case 'caravan': case 'light': return { focus: 18, cinf: 0 };
    case 'gold': return d([-100.3, 0.15, -12.4], 12); case 'mecca': return d([-100.6, 1.7, -10.4], 9); case 'cairo': return { focus: 16, cinf: 0 }; case 'problem': return d([100.4, 1.55, -1.6], 12); }
  return { focus: 10, cinf: 0 }; };
export const worldAt = (f) => ({});
const CAR = (() => { const r = RNG(4), a = []; for (let i = 0; i < 30; i++) a.push({ k: i % 3 === 0 ? 'p' : 'c', x: -4 + i * 1.9 + r() * 0.6, z: (i % 2 ? -1.2 : 1.0) + r() * 0.4, ph: r() }); return a; })();
export const actorsAt = (f, T) => {
  const S = shotAt(f), out = [], tint = tintFor(S);
  const A = (who, o, pos, ex = {}) => out.push(R(T, who, { seed: o.seed || 3, blink: blinkAt(f, o.seed || 3), bob: breathe(f, o.seed || 3), ...o }, pos, { tint, ...ex }));
  const caravan = (x0, v, n = 30) => CAR.slice(0, n).forEach((e, i) => { const x = e.x + x0 - v * (f - S.a) / 30, st = q((f / 20 + e.ph) % 1, 1);
    if (e.k === 'c') out.push(camel(T, f, { step: st, seed: i }, [x, 0, e.z], { tint })); else A(i % 2 ? 'attend' : 'attend2', { seed: 30 + i, expr: 'neutral', R: i % 2 ? 'spear' : 'hang', step: st }, [x, 0, e.z + 0.4]); });
  switch (S.id) {
    case 'hook': { out.push(camel(T, f, { step: q((f / 20) % 1, 1), seed: 1 }, [-0.4 - f * 0.01, 0, 0], { tint })); A('musa', { seed: 5, expr: 'grin', L: 'hip', R: 'lift', look: 0.4, step: q((f / 22) % 1, 1) }, [1.2 - f * 0.01, 0, 1.2]); A('attend', { seed: 31, expr: 'neutral', R: 'spear' }, [3.2 - f * 0.01, 0, 0.4]); break; }
    case 'name': case 'cta': { const cta = S.id === 'cta'; A('musa', { seed: 5, expr: cta ? (f > 905 ? 'grin' : 'smile') : 'grin', L: cta ? 'wave' : 'hip', wv: q(f * 0.5 % 6.283, 1), R: 'lift', look: 0, blink: cta && f > 930 && f < 938 ? 0.8 : blinkAt(f, 5) }, [-5.0, 0, 0.6]); out.push(camel(T, f, { seed: 1 }, [-6.6, 0, -0.6], { tint })); break; }
    case 'mali': { A('musa', { seed: 5, expr: 'grin', L: 'hip', R: 'point', look: -0.3 }, [-100, 0, 2.5]); A('attend', { seed: 31, expr: 'neutral', R: 'spear' }, [-102, 0, 1.5]); A('attend2', { seed: 32, expr: 'smile' }, [-98, 0, 1.4]); break; }
    case 'gold': { A('attend2', { seed: 32, expr: f > 380 ? 'grin' : 'shock', L: 'lift', R: 'hang', look: -0.4 }, [-100.75, 0, -12.2], { s: 1 }); break; }
    case 'mecca': { A('musa', { seed: 5, expr: 'stern', L: 'hip', R: 'point', look: 0.6, facing: 1 }, [-100.6, 0, -10.4]); break; }
    case 'light': { A('musa', { seed: 5, expr: 'smile', L: 'hip', R: 'hang' }, [-6.6, 0, 0.6]); caravan(-2, 0.4); break; }
    case 'caravan': caravan(-40, 0.9); break;
    case 'cairo': { A('merchant', { seed: 41, expr: 'shock', L: 'cheek', R: 'point', look: 0.5, facing: 1 }, [104, 0, -1.6]); A('merchant2', { seed: 42, expr: 'shock', L: 'up', R: 'hang', look: 0.5 }, [101, 0, 1.0]); A('laborer', { seed: 43, expr: 'grin', L: 'hang', R: 'up' }, [107, 0, 0.5]); break; }
    case 'problem': A('merchant', { seed: 41, expr: f > 830 ? 'nervous' : 'squint', L: 'lift', R: 'hang', look: 0.3 }, [100.4, 0, -1.6]); break;
  }
  return out;
};
export const fxAt = (f, T) => {
  const S = shotAt(f), out = [];
  if (S.id === 'hook') for (let i = 0; i < 6; i++) { const t = ((f * 0.03) + i / 6) % 1; out.push(FX('gc' + (i % 3), (p) => T.goldFx(p), [-0.4 - f * 0.01 + Math.sin(i) * 0.15, 1.55 - t * 1.5, 0.25 + i * 0.03], 0.07, { roll: q(t * 6 + i, 1) })); }
  if (S.id === 'gold') { const k = smooth(ramp(f, 360, 400)); out.push(FX('gh', (p) => T.goldFx(p), [-100.4, 1.75, -12.1], 0.16 * (0.3 + 0.7 * k))); }
  if (S.id === 'cta' || S.id === 'name') out.push(FX('gm', (p) => T.goldFx(p), [-4.68, 1.95, 0.7], 0.13));
  if (S.id === 'problem') { const t = 0.75 + 0.25 * Math.sin(f * 0.2); out.push(FX('pc', (p) => { p.ell(300, 500, 260, 260, '#ffd62844', 0); T.goldFx(p); }, [100.62, 1.45, -1.4], 0.15 * t)); }
  if (S.id === 'cairo') for (let i = 0; i < 4; i++) { const t = ((f - 702) * 0.03 + i / 4) % 1; out.push(FX('cc', (p) => T.goldFx(p), [101 + i * 2, 3.2 - t * 3, -0.5 + i * 0.3], 0.12, { roll: q(t * 5, 1) })); }
  return out;
};
