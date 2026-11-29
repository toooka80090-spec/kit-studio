// مشترك لسلسلة مانسا موسى: الإضاءة (الضوء = بنية الفصول)، الكاميرا، مساعدات البطاقات.
import { M, clamp, lerp, lerp3, ramp, blinkAt, q, R, FX, dist } from './motion.js';
export { M, clamp, lerp, lerp3, ramp, blinkAt, q, R, FX, dist };
export const smooth = M.smooth;
const base = { sat: 1.12, waterDeep: '#2c6c8c', waterShal: '#5aaec4', glint: '#effaff', fogNear: 90, fogFar: 950, vig: 0.2, shadowExt: 12 };
export const LIGHTS = {
  day: { ...base, az: 140, el: 55, sky: '#d8e4f0', ground: '#c8a878', hemi: 1.2, sun: '#fff0d8', sunI: 2.6, fog: '#f0e0c4', skyTop: '#3f86d4', skyHor: '#f2dcb4' },
  golden: { ...base, az: 250, el: 16, sky: '#9a90c8', ground: '#7a5440', hemi: 1.0, sun: '#ffb46c', sunI: 2.9, fog: '#f0b88c', skyTop: '#6f6eb0', skyHor: '#ffc27e', gain: '#fff2e2', vig: 0.26, sunDisc: '#fff0c8', sunSize: 0.004 },
  night: { ...base, az: 120, el: 40, sky: '#5a6ab8', ground: '#2a2a4a', hemi: 1.0, sun: '#9ab0ff', sunI: 1.4, fog: '#3a4478', fogNear: 40, fogFar: 500, skyTop: '#141a44', skyHor: '#3a4a8a', sat: 1.05, vig: 0.34, gain: '#e6ecff' },
  interior: { ...base, az: 200, el: 50, sky: '#e0c8a0', ground: '#6a4a30', hemi: 1.1, sun: '#ffd8a0', sunI: 2.3, fog: '#d8b080', skyTop: '#6a5a7a', skyHor: '#d8b080', gain: '#fff0dc', vig: 0.3 },
  sunset: { ...base, az: 280, el: 8, sky: '#c890a8', ground: '#6a4040', hemi: 1.0, sun: '#ff9a5a', sunI: 3.0, fog: '#f0a070', skyTop: '#5a4a90', skyHor: '#ffa868', gain: '#fff0e0', vig: 0.28, sunDisc: '#ffe0b0', sunSize: 0.005 },
};
export const mkShots = (rows) => rows.map(([id, a, b, light]) => ({ id, a, b, light }));
export const mkShotAt = (SHOTS) => (f) => SHOTS.find((s) => f >= s.a && f <= s.b) || SHOTS[SHOTS.length - 1];
export const interp = (K, f) => {
  if (f <= K[0].f) return { ...K[0] }; if (f >= K[K.length - 1].f) return { ...K[K.length - 1] };
  for (let i = 0; i < K.length - 1; i++) if (f >= K[i].f && f <= K[i + 1].f) { const t = smooth((f - K[i].f) / (K[i + 1].f - K[i].f)), a = K[i], b = K[i + 1]; return { pos: lerp3(a.pos, b.pos, t), look: lerp3(a.look, b.look, t), fov: lerp(a.fov, b.fov, t), roll: lerp(a.roll || 0, b.roll || 0, t) }; }
};
// كاميرا لا تتوقف: إيقاع ~0.9 ث (نفَس دفع خفيف) + اهتزازات خفيفة + ظل ثابت لكل لقطة
export const finishCam = (c, f, S, K0, kicks = [], flashes = []) => {
  const beat = 27, ph = ((f - S.a) % beat) / beat, push = Math.floor((f - S.a) / beat) % 3 === 2 ? -1 : 1;
  c.fov = c.fov * (1 - 0.012 * push * smooth(ph));
  for (const k of kicks) { const d = f - k.f; if (d >= 0 && d < 6) { const s = (d % 2 ? -1 : 1) * k.a * (1 - d / 6); c.look = [c.look[0], c.look[1] + s * 2, c.look[2] + s]; c.roll = (c.roll || 0) + s * 12; } }
  c.flash = 0; for (const a of flashes) if (f >= a && f < a + 6) c.flash = Math.max(c.flash, (1 - (f - a) / 6) * 0.8);
  c.shadowAt = [Math.round(K0.look[0]), 0, Math.round(K0.look[2])];
  return c;
};
export const breathe = (f, seed) => q(Math.sin(f * 0.11 + seed) * 0.006, 3);
export const pop = (f, t0, d = 8) => (f < t0 ? 0 : clamp(M.back(ramp(f, t0, t0 + d))));
export const RNG = (s) => () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
export const tintFor = (S) => ({ golden: '#ffe2c8', night: '#c8d0ff', interior: '#ffe8d0', sunset: '#ffd8c0' }[S.light] || '#ffffff');
export const camel = (T, f, o, pos, ex = {}) => { const op = { blink: blinkAt(f, (o.seed || 1) + 2), ...o }; return { key: 'camel' + JSON.stringify(op), draw: (p) => T.camelCard(p, op), x: pos[0], y: pos[1], z: pos[2], s: 1.25, ...ex }; };
