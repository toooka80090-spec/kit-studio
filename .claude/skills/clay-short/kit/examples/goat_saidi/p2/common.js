import { THREE, rng, ease, lerp, lerp3, clay, mesh, roundedBox, blob, capsule, person, look, browDown, lidsDown, mouthShape, blink, talkMouth, paper, palm, plant, swaying, lights, backdrop, boil } from './clay_lib.js';
export const W = 1080, H = 1920, FPS = 12;
export const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H); renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
document.body.appendChild(renderer.domElement);
// ---------- helpers ----------
export function ground(s, col, bump = 0.6) { return mesh(roundedBox(60, 0.4, 60, 0.15), clay(col, { bump }), 0, -0.335, 0, s); }
export function texMat(draw, w = 512, h = 512, opts = {}) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; if (opts.repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...opts.repeat); }
  const m = new THREE.MeshStandardMaterial({ map: t, roughness: opts.rough ?? 0.85, bumpMap: clay(0xffffff).bumpMap, bumpScale: 2, emissive: opts.glow ?? 0x000000, emissiveIntensity: opts.glowI ?? 0, emissiveMap: opts.glow ? t : null }); return m; }
export const shakeOf = (k, a) => { const r = rng(k * 97 + 3); return [(r() - 0.5) * a, (r() - 0.5) * a, 0]; };
export function poseReset(p) { p.g.rotation.set(0, 0, 0); p.head.rotation.set(0, 0, 0); p.arms.forEach((a) => a.rotation.set(0, 0, 0)); p.legs.forEach((l) => l.rotation.set(0, 0, 0)); look(p, 0, 0); browDown(p, 0); lidsDown(p, 0); mouthShape(p, 1.1, 0.6); p.g.scale.setScalar(p.baseScale || 1); if (p.hem) p.hem.rotation.set(0, 0, 0); }
export function run(p, t, sp = 12, amp = 0.7) { const s = Math.sin(t * sp); p.legs[0].rotation.x = s * amp; p.legs[1].rotation.x = -s * amp; p.arms[0].rotation.x = -s * amp * 0.9; p.arms[1].rotation.x = s * amp * 0.9; p.g.position.y = Math.abs(Math.cos(t * sp)) * 0.05; if (p.hem) p.hem.rotation.x = Math.sin(t * sp * 2) * 0.06 - 0.08; }
export function walk(p, t, sp = 7) { run(p, t, sp, 0.4); p.g.position.y = Math.abs(Math.cos(t * sp)) * 0.02; }
export function sit(p) { p.legs.forEach((l) => l.rotation.set(-1.45, 0, 0)); if (p.hem) p.hem.rotation.x = -0.6; }
export const AHMED = { shirt: 0x4f6f96, pants: 0x3f5676, robe: 0x4f6f96, sash: 0x2f3e55, skin: 0xc08a5a, hat: 'turban', hatColor: 0xf2ede2, hair: 0x1a120c, mustache: true };
export const BRO1 = { shirt: 0x7a5a3a, pants: 0x5a4028, robe: 0x7a5a3a, skin: 0xb98250, hat: 'turban', hatColor: 0xe6dcc8, hair: 0x1a120c, beard: true, beardColor: 0x2a1e14 };
export const BRO2 = { shirt: 0x7d8a6a, pants: 0x5e6a4e, robe: 0x7d8a6a, skin: 0xc48c5c, hat: 'turban', hatColor: 0xf4efe4, hair: 0x1a120c, mustache: true };

// ---------- goat ----------
export function makeGoat() {
  const g = new THREE.Group(); const Wt = clay(0xf1ece2), Br = clay(0x8a5a32), Dk = clay(0x2a1e18), Pk = clay(0xe0a090);
  const body = new THREE.Group(); body.position.y = 0.34; g.add(body);
  const torso = capsule(0.13, 0.26, Wt, body); torso.rotation.x = Math.PI / 2; blob(0.09, Br, 0.05, 0.08, -0.05, body, 1.2, 0.6, 1.4);
  const neck = new THREE.Group(); neck.position.set(0, 0.06, 0.2); body.add(neck);
  capsule(0.06, 0.1, Wt, neck).rotation.x = -0.6;
  const head = new THREE.Group(); head.position.set(0, 0.12, 0.08); neck.add(head);
  blob(0.09, Wt, 0, 0, 0, head, 0.9, 0.95, 1.2); blob(0.06, Wt, 0, -0.04, 0.09, head, 0.9, 0.8, 1); blob(0.025, Pk, 0, -0.04, 0.15, head, 1.3, 0.8, 0.6);
  const ears = []; for (const sx of [-1, 1]) { const e = new THREE.Group(); e.position.set(sx * 0.08, 0.02, -0.01); head.add(e); blob(0.05, Br, sx * 0.04, 0, 0, e, 1.2, 0.35, 0.6); ears.push(e);
    const hn = mesh(new THREE.ConeGeometry(0.022, 0.13, 10), clay(0x9a8a70), sx * 0.035, 0.1, -0.03, head); hn.rotation.set(-0.6, 0, -sx * 0.2);
    blob(0.026, clay(0xfff8e8, { rough: 0.4, bump: 0.2 }), sx * 0.05, 0.03, 0.06, head, 1, 1, 0.6); const pu = mesh(roundedBox(0.026, 0.012, 0.01, 0.004), Dk, sx * 0.052, 0.03, 0.078, head); }
  blob(0.025, Wt, 0, -0.09, 0.07, head, 0.7, 1.4, 0.7); // beard
  const legs = []; [[-0.07, 0.15], [0.07, 0.15], [-0.07, -0.15], [0.07, -0.15]].forEach(([x, z]) => { const piv = new THREE.Group(); piv.position.set(x, -0.06, z); body.add(piv); capsule(0.03, 0.18, Wt, piv).position.y = -0.13; blob(0.032, Dk, 0, -0.25, 0.01, piv, 1, 0.7, 1.1); legs.push(piv); });
  const tail = blob(0.035, Br, 0, 0.08, -0.22, body, 0.8, 1.4, 0.8);
  return { g, body, head, neck, ears, legs, tail };
}
export function goatHop(G, t, sp = 14, on = true) {
  const s = Math.sin(t * sp), c = Math.cos(t * sp);
  G.legs[0].rotation.x = on ? s * 0.8 : 0; G.legs[1].rotation.x = on ? s * 0.8 : 0; G.legs[2].rotation.x = on ? -s * 0.8 : 0; G.legs[3].rotation.x = on ? -s * 0.8 : 0;
  const air = on ? Math.max(0, c) : 0; G.body.position.y = 0.34 + air * 0.12;
  G.body.scale.set(1 - air * 0.06, 1 + air * 0.12 - (on && c < -0.7 ? 0.1 : 0), 1 + air * 0.05); // squash & stretch
  G.ears.forEach((e, i) => { e.rotation.z = (i ? -1 : 1) * (0.3 + Math.sin(t * sp + 1) * 0.35); }); G.tail.rotation.x = Math.sin(t * 20) * 0.6;
}

// ---------- coffin ----------
export const coffinMats = [0, 1, 2, 3].map((v) => texMat((g, w, h) => {
  const base = ['#d8a62e', '#c9952a', '#2f4f8f', '#b8862a'][v]; g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 26) { g.fillStyle = y % 52 ? '#2a4f9a' : '#f0d27a'; g.fillRect(0, y, w, 10); }
  g.fillStyle = '#e8b58a'; g.beginPath(); g.ellipse(w * 0.25, h * 0.86, w * 0.09, h * 0.1, 0, 0, 7); g.fill(); g.ellipse(w * 0.75, h * 0.86, w * 0.09, h * 0.1, 0, 0, 7); g.fill();
  g.fillStyle = '#1a1410'; for (const x of [0.22, 0.28, 0.72, 0.78]) { g.beginPath(); g.ellipse(w * x, h * 0.88, 9, 5, 0, 0, 7); g.fill(); }
}, 512, 512, { rough: 0.55 }));
export function coffin(parent, x, y, z, rx, rz, v = 0, sc = 1) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.set(rx, 0, rz); g.scale.setScalar(sc); parent.add(g);
  const b = mesh(new THREE.CapsuleGeometry(0.17, 0.75, 10, 24), coffinMats[v % 4], 0, 0, 0, g); b.scale.set(1, 1, 0.65);
  const face = new THREE.Group(); face.position.set(0, 0.42, 0.1); g.add(face);
  blob(0.12, clay([0xe0b080, 0xd8a070, 0xc89060][v % 3], { rough: 0.5 }), 0, 0, 0, face, 0.9, 1.05, 0.55);
  for (const sx of [-1, 1]) { blob(0.022, clay(0xf6f0e0, { rough: 0.4 }), sx * 0.04, 0.02, 0.06, face, 1.4, 0.8, 0.5); blob(0.012, clay(0x111111), sx * 0.04, 0.02, 0.07, face); const ln = mesh(roundedBox(0.06, 0.008, 0.01, 0.003), clay(0x111111), sx * 0.055, 0.045, 0.06, face); }
  blob(0.13, clay([0x2a4f9a, 0xd8a62e, 0x1f3f7a][v % 3], { rough: 0.5 }), 0, 0.06, -0.02, face, 1.05, 1.0, 0.7); // headdress
  for (const sx of [-1, 1]) { const lap = blob(0.06, clay(0x2a4f9a), sx * 0.11, -0.08, 0.0, face, 0.7, 1.8, 0.5); }
  const arms = blob(0.12, clay(0xd8a62e, { rough: 0.5 }), 0, 0.1, 0.1, g, 1.2, 0.3, 0.4); arms.rotation.z = 0.3;
  return g;
}

// =============== LUXOR (day / night) ===============
export const luxor = new THREE.Scene();
export const LL = lights(luxor, { sky: 0xffe8c8, ground: 0xb07040, key: 0xffd49a, keyI: 3.4, pos: [4, 6, 6], fill: 1.0 });
export const luxBack = backdrop(luxor, '#5fa4e0', '#f6d6a0', -16, 90, 40); luxor.fog = new THREE.Fog(0xf0d0a0, 9, 30);
ground(luxor, 0xd8b07a);
{ const r = rng(5); for (let i = 0; i < 120; i++) blob(0.08 + r() * 0.2, clay([0xc9a06a, 0xe0bc88, 0xb88e5a][i % 3]), (r() - 0.5) * 12, 0.0, 3 - r() * 12, luxor, 1.6, 0.35 + r() * 0.4, 1.3); }
// terraced cliffs (Deir el-Bahari)
const cliffCols = [0xd9a868, 0xcf9a5c, 0xe2b478, 0xc48e52];
for (let i = 0; i < 14; i++) { const r = rng(i + 30); const x = -9 + i * 1.35, h = 3.5 + r() * 2.5;
  const c = mesh(roundedBox(1.6 + r(), h, 2.2, 0.25), clay(cliffCols[i % 4], { bump: 0.9 }), x, h / 2 - 0.1, -6.5 - r() * 1.5, luxor); c.rotation.y = (r() - 0.5) * 0.3;
  for (let s = 0; s < 3; s++) blob(0.6, clay(cliffCols[(i + s) % 4]), x + (r() - 0.5), 0.3 + s * 1.2, -5.2 - r() * 0.6, luxor, 1.6, 0.5, 1.0); }
for (let t = 0; t < 3; t++) mesh(roundedBox(3.2 - t * 0.7, 0.35, 1.4, 0.08), clay(0xeacb98, { bump: 0.5 }), 0.5, 0.17 + t * 0.35, -4.2 - t * 0.4, luxor); // temple terraces
// slope rocks near the shaft
{ const r = rng(77); for (let i = 0; i < 40; i++) { const a = r() * 6.28, d = 0.9 + r() * 3.5; blob(0.12 + r() * 0.25, clay(cliffCols[i % 4], { bump: 1 }), Math.cos(a) * d, 0.02, Math.sin(a) * d - 1.0, luxor, 1.3, 0.7 + r() * 0.5, 1.1); } }
// the shaft
export const shaft = new THREE.Group(); luxor.add(shaft);
mesh(roundedBox(0.62, 0.02, 0.62, 0.006), new THREE.MeshBasicMaterial({ color: 0x0c0806 }), 0, 0.005, 0, shaft).castShadow = false;
export const glowP = mesh(new THREE.PlaneGeometry(0.3, 0.3), new THREE.MeshBasicMaterial({ color: 0xffb84a, transparent: true, opacity: 0.0 }), 0, 0.02, 0, shaft); glowP.rotation.x = -Math.PI / 2; glowP.castShadow = false;
for (const [x, z, sx, sz] of [[0, 0.36, 0.86, 0.12], [0, -0.36, 0.86, 0.12], [0.36, 0, 0.12, 0.62], [-0.36, 0, 0.12, 0.62]]) mesh(roundedBox(sx, 0.1, sz, 0.03), clay(0xb98a56, { bump: 1 }), x, 0.04, z, shaft);
// Nile + palms in the foreground
mesh(roundedBox(60, 0.05, 3.2, 0.02), clay(0x3f8fb8, { rough: 0.35, bump: 0.3 }), 0, 0.0, 6.6, luxor);
for (let i = 0; i < 9; i++) { const r = rng(i + 400); const px = -6 + i * 1.5 + r() * 0.6; if (Math.abs(px) < 1.8) continue; palm(luxor, px, 4.6 + r() * 0.6, 3.2 + r(), 0.8, false); }
for (let i = 0; i < 10; i++) { const r = rng(i + 500); plant(luxor, -6 + i * 1.3, 4.3 + r() * 0.5, 0.8, 6, [[0x5a8a3a, 0x7aa84a]][0], 0.8, i + 500); }
export const sunDisc = blob(1.2, new THREE.MeshBasicMaterial({ color: 0xfff0c0, fog: false }), 6, 9, -15, luxor); sunDisc.castShadow = false;
export const moon = blob(0.7, new THREE.MeshBasicMaterial({ color: 0xf6f2e0, fog: false }), -4, 8.5, -15, luxor); moon.castShadow = false; moon.visible = false;
export const goat = makeGoat(); luxor.add(goat.g);
export const ahmed = person(AHMED); luxor.add(ahmed.g);


const skyDay = new THREE.Color('#ffffff'), skyNight = new THREE.Color('#1c2850');
export function luxorNight(n) { LL.key.intensity = lerp(3.4, 0.9, n); LL.key.color.setRGB(lerp(1, 0.55, n), lerp(0.83, 0.65, n), lerp(0.6, 1, n)); LL.hemi.intensity = lerp(1.0, 0.35, n);
  luxBack.material.color.copy(skyDay).lerp(skyNight, n); luxor.fog.color.setRGB(lerp(0.94, 0.1, n), lerp(0.82, 0.13, n), lerp(0.63, 0.25, n)); sunDisc.visible = n < 0.5; moon.visible = n >= 0.5; }

