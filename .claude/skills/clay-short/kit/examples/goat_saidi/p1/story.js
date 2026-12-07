// The Runaway Goat, Part 1/2 (claymation v2, 12 fps). window.draw(k) renders clay frame k (t = k / 12 s).
import { THREE, rng, ease, lerp, lerp3, clay, mesh, roundedBox, blob, capsule, person, look, browDown, lidsDown, mouthShape, blink, talkMouth, paper, palm, plant, swaying, lights, backdrop, boil } from './clay_lib.js';

const W = 1080, H = 1920, FPS = 12;
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H); renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
document.body.appendChild(renderer.domElement);
const cam = new THREE.PerspectiveCamera(32, W / H, 0.05, 120);

// ---------- helpers ----------
function ground(s, col, bump = 0.6) { return mesh(roundedBox(60, 0.4, 60, 0.15), clay(col, { bump }), 0, -0.335, 0, s); }
function texMat(draw, w = 512, h = 512, opts = {}) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; if (opts.repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...opts.repeat); }
  const m = new THREE.MeshStandardMaterial({ map: t, roughness: opts.rough ?? 0.85, bumpMap: clay(0xffffff).bumpMap, bumpScale: 2, emissive: opts.glow ?? 0x000000, emissiveIntensity: opts.glowI ?? 0, emissiveMap: opts.glow ? t : null }); return m; }
const shakeOf = (k, a) => { const r = rng(k * 97 + 3); return [(r() - 0.5) * a, (r() - 0.5) * a, 0]; };
function poseReset(p) { p.g.rotation.set(0, 0, 0); p.head.rotation.set(0, 0, 0); p.arms.forEach((a) => a.rotation.set(0, 0, 0)); p.legs.forEach((l) => l.rotation.set(0, 0, 0)); look(p, 0, 0); browDown(p, 0); lidsDown(p, 0); mouthShape(p, 1.1, 0.6); p.g.scale.setScalar(p.baseScale || 1); if (p.hem) p.hem.rotation.set(0, 0, 0); }
function run(p, t, sp = 12, amp = 0.7) { const s = Math.sin(t * sp); p.legs[0].rotation.x = s * amp; p.legs[1].rotation.x = -s * amp; p.arms[0].rotation.x = -s * amp * 0.9; p.arms[1].rotation.x = s * amp * 0.9; p.g.position.y = Math.abs(Math.cos(t * sp)) * 0.05; if (p.hem) p.hem.rotation.x = Math.sin(t * sp * 2) * 0.06 - 0.08; }
function walk(p, t, sp = 7) { run(p, t, sp, 0.4); p.g.position.y = Math.abs(Math.cos(t * sp)) * 0.02; }
function sit(p) { p.legs.forEach((l) => l.rotation.set(-1.45, 0, 0)); if (p.hem) p.hem.rotation.x = -0.6; }
const AHMED = { shirt: 0x4f6f96, pants: 0x3f5676, robe: 0x4f6f96, sash: 0x2f3e55, skin: 0xc08a5a, hat: 'turban', hatColor: 0xf2ede2, hair: 0x1a120c, mustache: true };
const BRO1 = { shirt: 0x7a5a3a, pants: 0x5a4028, robe: 0x7a5a3a, skin: 0xb98250, hat: 'turban', hatColor: 0xe6dcc8, hair: 0x1a120c, beard: true, beardColor: 0x2a1e14 };
const BRO2 = { shirt: 0x7d8a6a, pants: 0x5e6a4e, robe: 0x7d8a6a, skin: 0xc48c5c, hat: 'turban', hatColor: 0xf4efe4, hair: 0x1a120c, mustache: true };

// ---------- goat ----------
function makeGoat() {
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
function goatHop(G, t, sp = 14, on = true) {
  const s = Math.sin(t * sp), c = Math.cos(t * sp);
  G.legs[0].rotation.x = on ? s * 0.8 : 0; G.legs[1].rotation.x = on ? s * 0.8 : 0; G.legs[2].rotation.x = on ? -s * 0.8 : 0; G.legs[3].rotation.x = on ? -s * 0.8 : 0;
  const air = on ? Math.max(0, c) : 0; G.body.position.y = 0.34 + air * 0.12;
  G.body.scale.set(1 - air * 0.06, 1 + air * 0.12 - (on && c < -0.7 ? 0.1 : 0), 1 + air * 0.05); // squash & stretch
  G.ears.forEach((e, i) => { e.rotation.z = (i ? -1 : 1) * (0.3 + Math.sin(t * sp + 1) * 0.35); }); G.tail.rotation.x = Math.sin(t * 20) * 0.6;
}

// ---------- coffin ----------
const coffinMats = [0, 1, 2, 3].map((v) => texMat((g, w, h) => {
  const base = ['#d8a62e', '#c9952a', '#2f4f8f', '#b8862a'][v]; g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 26) { g.fillStyle = y % 52 ? '#2a4f9a' : '#f0d27a'; g.fillRect(0, y, w, 10); }
  g.fillStyle = '#e8b58a'; g.beginPath(); g.ellipse(w * 0.25, h * 0.86, w * 0.09, h * 0.1, 0, 0, 7); g.fill(); g.ellipse(w * 0.75, h * 0.86, w * 0.09, h * 0.1, 0, 0, 7); g.fill();
  g.fillStyle = '#1a1410'; for (const x of [0.22, 0.28, 0.72, 0.78]) { g.beginPath(); g.ellipse(w * x, h * 0.88, 9, 5, 0, 0, 7); g.fill(); }
}, 512, 512, { rough: 0.55 }));
function coffin(parent, x, y, z, rx, rz, v = 0, sc = 1) {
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
const luxor = new THREE.Scene();
const LL = lights(luxor, { sky: 0xffe8c8, ground: 0xb07040, key: 0xffd49a, keyI: 3.4, pos: [4, 6, 6], fill: 1.0 });
const luxBack = backdrop(luxor, '#5fa4e0', '#f6d6a0', -16, 90, 40); luxor.fog = new THREE.Fog(0xf0d0a0, 9, 30);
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
const shaft = new THREE.Group(); luxor.add(shaft);
mesh(roundedBox(0.62, 0.02, 0.62, 0.006), new THREE.MeshBasicMaterial({ color: 0x0c0806 }), 0, 0.005, 0, shaft).castShadow = false;
const glowP = mesh(new THREE.PlaneGeometry(0.3, 0.3), new THREE.MeshBasicMaterial({ color: 0xffb84a, transparent: true, opacity: 0.0 }), 0, 0.02, 0, shaft); glowP.rotation.x = -Math.PI / 2; glowP.castShadow = false;
for (const [x, z, sx, sz] of [[0, 0.36, 0.86, 0.12], [0, -0.36, 0.86, 0.12], [0.36, 0, 0.12, 0.62], [-0.36, 0, 0.12, 0.62]]) mesh(roundedBox(sx, 0.1, sz, 0.03), clay(0xb98a56, { bump: 1 }), x, 0.04, z, shaft);
// Nile + palms in the foreground
mesh(roundedBox(60, 0.05, 3.2, 0.02), clay(0x3f8fb8, { rough: 0.35, bump: 0.3 }), 0, 0.0, 6.6, luxor);
for (let i = 0; i < 9; i++) { const r = rng(i + 400); const px = -6 + i * 1.5 + r() * 0.6; if (Math.abs(px) < 1.8) continue; palm(luxor, px, 4.6 + r() * 0.6, 3.2 + r(), 0.8, false); }
for (let i = 0; i < 10; i++) { const r = rng(i + 500); plant(luxor, -6 + i * 1.3, 4.3 + r() * 0.5, 0.8, 6, [[0x5a8a3a, 0x7aa84a]][0], 0.8, i + 500); }
const sunDisc = blob(1.2, new THREE.MeshBasicMaterial({ color: 0xfff0c0, fog: false }), 6, 9, -15, luxor); sunDisc.castShadow = false;
const moon = blob(0.7, new THREE.MeshBasicMaterial({ color: 0xf6f2e0, fog: false }), -4, 8.5, -15, luxor); moon.castShadow = false; moon.visible = false;
const goat = makeGoat(); luxor.add(goat.g);
const ahmed = person(AHMED); luxor.add(ahmed.g);
const nb1 = person(BRO1), nb2 = person(BRO2); luxor.add(nb1.g); luxor.add(nb2.g);
const sacks = [ahmed, nb1, nb2].map((p) => { const s = blob(0.17, clay(0xb89a6a), 0, 0.85, -0.22, p.g, 1, 1.15, 0.9); s.visible = false; return s; });
const skyDay = new THREE.Color('#ffffff'), skyNight = new THREE.Color('#1c2850');
function luxorNight(n) { LL.key.intensity = lerp(3.4, 0.9, n); LL.key.color.setRGB(lerp(1, 0.55, n), lerp(0.83, 0.65, n), lerp(0.6, 1, n)); LL.hemi.intensity = lerp(1.0, 0.35, n);
  luxBack.material.color.copy(skyDay).lerp(skyNight, n); luxor.fog.color.setRGB(lerp(0.94, 0.1, n), lerp(0.82, 0.13, n), lerp(0.63, 0.25, n)); sunDisc.visible = n < 0.5; moon.visible = n >= 0.5; }

// =============== SHAFT (descent) ===============
const shaftS = new THREE.Scene();
lights(shaftS, { sky: 0xffe0b0, ground: 0x302018, key: 0xfff0d0, keyI: 1.6, pos: [0.3, 12, 0.3], fill: 0.25 });
for (let y = 0; y < 8; y += 1) for (const [x, z, ry] of [[0, -0.6, 0], [0, 0.6, Math.PI], [0.6, 0, -Math.PI / 2], [-0.6, 0, Math.PI / 2]]) { const w = mesh(roundedBox(1.25, 1.02, 0.25, 0.08), clay([0x8a6440, 0x7a5636, 0x94704a][(y + Math.round(x * 3)) % 3], { bump: 1.2 }), x, y + 0.5, z, shaftS); w.rotation.y = ry; }
const rope = mesh(new THREE.CylinderGeometry(0.015, 0.015, 8, 8), clay(0xc8a878, { bump: 2 }), 0.25, 4, 0.2, shaftS);
const bottomGlow = new THREE.PointLight(0xffb040, 6, 4, 1.4); bottomGlow.position.set(0, 0.3, 0); shaftS.add(bottomGlow);
mesh(roundedBox(1.2, 0.1, 1.2, 0.03), clay(0x6a4a2a), 0, -0.05, 0, shaftS);
coffin(shaftS, -0.15, 0.2, 0.05, -Math.PI / 2, 0.3, 0, 0.7); coffin(shaftS, 0.2, 0.25, -0.1, -Math.PI / 2, -0.2, 1, 0.7);
const dustS = []; { const r = rng(9); for (let i = 0; i < 40; i++) { const m = blob(0.008, new THREE.MeshBasicMaterial({ color: 0xffe6b0, transparent: true, opacity: 0.8 }), 0, 0, 0, shaftS); m.castShadow = false; dustS.push({ m, x: (r() - 0.5) * 0.9, y: r() * 7, z: (r() - 0.5) * 0.9, ph: r() * 6 }); } }

// =============== TOMB (coffins, lantern) ===============
const tomb = new THREE.Scene();
lights(tomb, { sky: 0xffcf90, ground: 0x2a1a10, key: 0xffd8a0, keyI: 0.4, pos: [2, 6, 4], fill: 0.18 });
tomb.fog = new THREE.Fog(0x140c06, 3, 9);
mesh(roundedBox(10, 0.4, 10, 0.15), clay(0x6a4a2e, { bump: 0.8 }), 0, -0.335, 0, tomb);
for (let i = -4; i <= 4; i++) for (let j = 0; j < 3; j++) mesh(roundedBox(1.0, 0.9, 0.3, 0.1), clay([0x8a6440, 0x7a5636, 0x94704a][(i + j + 9) % 3], { bump: 1.2 }), i * 1.02, 0.45 + j * 0.92, -2.2, tomb);
for (const sx of [-1, 1]) for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) { const w = mesh(roundedBox(1.0, 0.9, 0.3, 0.1), clay([0x8a6440, 0x7a5636][(i + j) % 2], { bump: 1.2 }), sx * 2.2, 0.45 + j * 0.92, -1.7 + i * 1.02, tomb); w.rotation.y = Math.PI / 2; }
const standing = []; for (let i = 0; i < 7; i++) standing.push(coffin(tomb, -1.5 + i * 0.5, 0.62, -1.75 + Math.abs(i - 3) * 0.04, -0.08, 0, i, 0.95));
for (let i = 0; i < 6; i++) { const r = rng(i + 60); coffin(tomb, -1.4 + i * 0.55, 0.14, -0.9 + r() * 0.3, -Math.PI / 2, (r() - 0.5) * 0.4, i + 2, 0.85); }
for (let i = 0; i < 4; i++) { const r = rng(i + 80); coffin(tomb, -1.0 + i * 0.65, 0.38, -1.05 + r() * 0.2, -Math.PI / 2, (r() - 0.5) * 0.5, i + 1, 0.8); }
for (let i = 0; i < 14; i++) { const r = rng(i + 90); const j = blob(0.06 + r() * 0.05, clay([0xd8a62e, 0x2a6f8a, 0xe9e2d0][i % 3], { rough: 0.5 }), -1.6 + r() * 3.2, 0.05, -0.2 + r() * 0.6, tomb, 1, 1.6, 1); }
const lamp = new THREE.Group(); tomb.add(lamp);
mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.04, 16), clay(0x3a2a1a), 0, 0, 0, lamp); mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.16, 16, 1, true), clay(0xfff0c0, { opacity: 0.4, bump: 0.1 }), 0, 0.1, 0, lamp).castShadow = false;
const lampFlame = blob(0.035, clay(0xffd070, { glow: 0xffa030, glowI: 3, bump: 0.1 }), 0, 0.1, 0, lamp, 1, 1.7, 1); lampFlame.castShadow = false;
const revealLight = new THREE.PointLight(0xffc070, 5, 4, 1.3); revealLight.position.set(0.2, 1.3, -0.9); tomb.add(revealLight);
const lampLight = new THREE.PointLight(0xffaa50, 7, 6, 1.4); lampLight.castShadow = true; lampLight.shadow.mapSize.set(1024, 1024); tomb.add(lampLight);
const ahmedT = person(AHMED); tomb.add(ahmedT.g); const goatT = makeGoat(); tomb.add(goatT.g);
const motes = []; { const r = rng(12); for (let i = 0; i < 70; i++) { const m = blob(0.007, new THREE.MeshBasicMaterial({ color: 0xffe6b0, transparent: true, opacity: 0.85 }), 0, 0, 0, tomb); m.castShadow = false; motes.push({ m, x: (r() - 0.5) * 3, y: r() * 2, z: -1.6 + r() * 2.4, ph: r() * 6 }); } }
const beam = mesh(new THREE.ConeGeometry(0.7, 3.2, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xffd89a, transparent: true, opacity: 0.07, depthWrite: false, side: THREE.DoubleSide }), 0.3, 1.9, -0.6, tomb); beam.castShadow = false;

// =============== COURTYARD (night) ===============
const yard = new THREE.Scene();
lights(yard, { sky: 0x4a5a9a, ground: 0x2a1a10, key: 0x8aa0e0, keyI: 0.6, pos: [-3, 6, 2], fill: 0.3 });
const yardBack = backdrop(yard, '#0e1430', '#2a2f5a', -6, 30, 20);
{ const r = rng(3); for (let i = 0; i < 60; i++) { const st = blob(0.02, new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false }), (r() - 0.5) * 8, 2.5 + r() * 5, -5.8, yard); st.castShadow = false; } }
mesh(roundedBox(20, 0.4, 20, 0.15), clay(0x7a5a3c, { bump: 0.7 }), 0, -0.335, 0, yard);
for (let i = -3; i <= 3; i++) mesh(roundedBox(1.0, 1.8 + (i % 2) * 0.3, 0.35, 0.12), clay([0xa87a50, 0x9a6e46][(i + 9) % 2], { bump: 1 }), i * 1.0, 0.9, -1.6, yard);
mesh(roundedBox(0.6, 1.0, 0.1, 0.08), clay(0x4a3020), 0.6, 0.6, -1.41, yard);
const yLamp = new THREE.Group(); yLamp.position.set(0, 0, 0.8); yard.add(yLamp);
mesh(new THREE.CylinderGeometry(0.06, 0.04, 0.05, 16), clay(0x8a5a32), 0, 0.03, 0, yLamp); const yFlame = blob(0.03, clay(0xffd070, { glow: 0xffa030, glowI: 3, bump: 0.1 }), 0.03, 0.09, 0, yLamp, 1, 1.8, 1); yFlame.castShadow = false;
const yLight = new THREE.PointLight(0xffa050, 6, 4, 1.4); yLight.position.set(0, 0.4, 0.85); yLight.castShadow = true; yard.add(yLight);
const yA = person(AHMED), yB1 = person(BRO1), yB2 = person(BRO2); [yA, yB1, yB2].forEach((p) => yard.add(p.g));
const sweat = blob(0.018, clay(0xbfe6ff, { rough: 0.2, bump: 0.1 }), 0.16, 1.12, 0.15, yA.g, 0.8, 1.3, 0.8);

// =============== MARKET (dusk, selling) ===============
const market = new THREE.Scene();
lights(market, { sky: 0xffb880, ground: 0x4a3020, key: 0xffa060, keyI: 1.8, pos: [4, 3, 3], fill: 0.6 });
backdrop(market, '#3a2a5a', '#e88a5a', -6, 30, 20);
mesh(roundedBox(20, 0.4, 20, 0.15), clay(0x8a6a48, { bump: 0.7 }), 0, -0.335, 0, market);
for (const sx of [-1, 1]) { mesh(roundedBox(0.3, 2.4, 6, 0.1), clay(0xb08458, { bump: 1 }), sx * 1.5, 1.2, -1.5, market); const aw = mesh(roundedBox(1.0, 0.04, 1.4, 0.02), clay(sx > 0 ? 0xc0392b : 0x2a7a6a, { bump: 0.4 }), sx * 1.05, 1.9, -0.6, market); aw.rotation.z = -sx * 0.35; }
mesh(roundedBox(1.0, 0.06, 0.55, 0.02), clay(0x6a4a2e), 0, 0.68, -0.1, market); for (const [x, z] of [[-0.42, -0.3], [0.42, -0.3], [-0.42, 0.1], [0.42, 0.1]]) mesh(roundedBox(0.05, 0.68, 0.05, 0.015), clay(0x5a3a22), x, 0.34, z, market);
const coins = []; { const r = rng(21); for (let i = 0; i < 40; i++) { const c = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.01, 14), clay(0xe0b84a, { rough: 0.35, bump: 0.2 }), 0.15 + (r() - 0.5) * 0.18, 0.72 + Math.floor(i / 8) * 0.012, -0.12 + (r() - 0.5) * 0.14, market); c.rotation.set((r() - 0.5) * 0.3, r() * 3, 0); c.visible = false; coins.push(c); } }
const statue = new THREE.Group(); market.add(statue); blob(0.045, clay(0x2a8a8a, { rough: 0.5 }), 0, 0.12, 0, statue, 1, 1.0, 0.8); capsule(0.04, 0.12, clay(0x2a8a8a, { rough: 0.5 }), statue).position.y = 0.04;
const mA = person(AHMED); const buyer = person({ shirt: 0x2a2a35, pants: 0x22222a, skin: 0xf0c8a8, hat: 'tophat', hair: 0x6a4a2a, mustache: true }); market.add(mA.g); market.add(buyer.g);
const mkLamp = new THREE.PointLight(0xffb060, 3, 4, 1.4); mkLamp.position.set(0, 1.5, 0.4); market.add(mkLamp);

// =============== OFFICE (museum) + SHOP SHELF ===============
const office = new THREE.Scene();
lights(office, { sky: 0xfff0d8, ground: 0x6a5040, key: 0xffe2b8, keyI: 1.9, pos: [2, 5, 4], fill: 0.75 });
mesh(roundedBox(10, 0.4, 10, 0.15), clay(0x6a4a30, { bump: 0.4 }), 0, -0.335, 0, office);
mesh(roundedBox(8, 4, 0.15, 0.06), clay(0xd8c8a0, { bump: 0.3 }), 0, 1.6, -1.2, office);
for (let i = 0; i < 3; i++) { const fr = mesh(roundedBox(0.5, 0.36, 0.04, 0.015), clay(0x5a3a22), -0.9 + i * 0.9, 1.7, -1.1, office); mesh(roundedBox(0.42, 0.28, 0.02, 0.01), clay([0xc8b07a, 0x9ab0a0, 0xd0a080][i], { bump: 0.4 }), -0.9 + i * 0.9, 1.7, -1.08, office); }
mesh(roundedBox(1.5, 0.08, 0.7, 0.03), clay(0x5a3a22), 0, 0.72, -0.2, office); mesh(roundedBox(1.4, 0.68, 0.6, 0.04), clay(0x6a4a2e), 0, 0.34, -0.25, office);
const offPaper = paper(0.26, 0.34, 5); offPaper.rotation.x = -Math.PI / 2 + 0.1; offPaper.position.set(0.05, 0.77, 0.0); office.add(offPaper);
const offScarab = blob(0.05, clay(0x2a6f9a, { rough: 0.35 }), -0.35, 0.79, 0.0, office, 1, 0.6, 1.3);
const official = person({ shirt: 0x34343f, pants: 0x2a2a33, skin: 0xe8b890, hat: 'fez', hair: 0x2a1e14, mustache: true, glasses: true }); official.g.position.set(0, 0.15, -0.65); office.add(official.g);
const magnifier = new THREE.Group(); office.add(magnifier); mesh(new THREE.TorusGeometry(0.07, 0.012, 10, 28), clay(0xb8962e, { rough: 0.4 }), 0, 0, 0, magnifier); mesh(new THREE.CircleGeometry(0.068, 24), new THREE.MeshStandardMaterial({ color: 0xcfe8ff, transparent: true, opacity: 0.35, roughness: 0.1 }), 0, 0, 0, magnifier); const hd = capsule(0.014, 0.12, clay(0x3a2a1a), magnifier); hd.position.set(0.05, -0.11, 0); hd.rotation.z = 0.45;
const shelf = new THREE.Group(); shelf.position.set(0, 0, -0.8); office.add(shelf); shelf.visible = false;
mesh(roundedBox(2.4, 0.06, 0.4, 0.02), clay(0x5a3a22), 0, 0.95, 0, shelf); mesh(roundedBox(2.4, 0.06, 0.4, 0.02), clay(0x5a3a22), 0, 1.45, 0, shelf);
const mask = new THREE.Group(); mask.position.set(0, 1.12, 0.02); shelf.add(mask); blob(0.11, clay(0xe0b040, { rough: 0.3 }), 0, 0, 0, mask, 0.9, 1.1, 0.6); for (let i = 0; i < 4; i++) mesh(roundedBox(0.26, 0.022, 0.06, 0.008), clay(i % 2 ? 0x1f3f8a : 0xe0b040, { rough: 0.3 }), 0, 0.08 - i * 0.04, -0.04, mask);
for (const sx of [-1, 1]) { blob(0.018, clay(0x111111), sx * 0.035, 0.03, 0.07, mask); }
for (let i = 0; i < 5; i++) { const sh = new THREE.Group(); sh.position.set(-1.0 + i * 0.18 + (i > 2 ? 1.1 : 0), 1.02, 0.02); shelf.add(sh); capsule(0.028, 0.08, clay(0x2a8a8a, { rough: 0.5 }), sh).position.y = 0.06; blob(0.03, clay(0x2a8a8a, { rough: 0.5 }), 0, 0.14, 0, sh); }
const tags = []; for (let i = 0; i < 4; i++) { const tg = mesh(roundedBox(0.1, 0.06, 0.005, 0.01), clay(0xf6efe0, { bump: 0.2 }), -0.7 + i * 0.5, 0.88, 0.21, shelf); tg.rotation.z = (i - 1.5) * 0.12; tags.push(tg); }
blob(0.06, clay(0x2a6f9a, { rough: 0.35 }), 0.6, 1.53, 0.02, shelf, 1, 0.6, 1.3);

// =============== SHOTS ===============
const SH = [
  { t: [0.0, 3.53], sc: luxor, id: 'hook', cam: [[1.3, 0.6, 2.5], [0.35, 1.6, 0.95]], look: [[-0.75, 0.35, 0.4], [0.0, -0.3, 0.0]], fov: 34 },
  { t: [3.53, 5.18], sc: luxor, id: 'wide', cam: [[0.6, 3.7, 8.6], [0.3, 3.4, 7.7]], look: [[0, 1.2, -3], [0, 1.15, -3]], fov: 36 },
  { t: [5.18, 9.72], sc: luxor, id: 'chase', fov: 34 },
  { t: [9.72, 11.84], sc: luxor, id: 'slip', cam: [[1.1, 1.2, 2.2], [0.85, 1.3, 1.85]], look: [[0.05, 0.35, 0.2], [0.05, 0.2, 0.1]], fov: 34 },
  { t: [11.84, 12.98], sc: shaftS, id: 'descend', cam: [[0.05, 6.5, 0.05], [0.05, 2.0, 0.05]], look: [[0, 0, 0], [0, -1, 0]], fov: 60 },
  { t: [12.98, 13.97], sc: tomb, id: 'reveal', cam: [[0.05, 0.98, 0.25], [0.04, 0.96, -0.25]], look: [[-0.0, 1.0, -1.8], [0.0, 1.0, -1.8]], fov: 30, punch: 0.25 },
  { t: [13.97, 15.38], sc: tomb, id: 'dozens', cam: [[0.0, 2.1, 3.2], [0.0, 1.9, 2.8]], look: [[0, 0.5, -1.0], [0, 0.5, -1.0]], fov: 38 },
  { t: [15.38, 16.78], sc: tomb, id: 'kings', cam: [[-1.1, 1.0, -0.6], [0.9, 1.0, -0.6]], look: [[-1.1, 1.0, -1.8], [0.9, 1.0, -1.8]], fov: 32 },
  { t: [16.78, 19.59], sc: tomb, id: 'awe', cam: [[0.45, 1.15, 2.1], [0.25, 1.1, 1.7]], look: [[0, 0.98, 0.35], [0, 0.98, 0.35]], fov: 32 },
  { t: [19.59, 22.11], sc: yard, id: 'secret', cam: [[0.0, 1.25, 2.6], [0.0, 1.15, 2.15]], look: [[0, 0.75, 0], [0, 0.75, 0]], fov: 34 },
  { t: [22.11, 26.26], sc: market, id: 'sell', cam: [[0.08, 1.35, 3.1], [0.03, 1.25, 2.7]], look: [[0.02, 0.85, -0.1], [0.02, 0.85, -0.1]], fov: 38 },
  { t: [26.26, 28.04], sc: office, id: 'noticed', cam: [[0.15, 1.2, 1.5], [0.08, 1.2, 1.05]], look: [[0, 1.12, -0.55], [0, 1.15, -0.6]], fov: 32, punch: 0.18 },
  { t: [28.04, 30.49], sc: office, id: 'shelf', cam: [[-0.9, 1.2, 0.6], [0.35, 1.2, 0.6]], look: [[-0.9, 1.15, -0.8], [0.35, 1.15, -0.8]], fov: 32 },
  { t: [30.49, 34.08], sc: luxor, id: 'night', fov: 34 },
  { t: [34.08, 37.69], sc: yard, id: 'crack', cam: [[0.0, 1.08, 2.6], [0.05, 1.0, 1.95]], look: [[0, 0.8, 0], [0.05, 0.8, 0.1]], fov: 34 },
];

const MAP = [["hook", 0, 3.3], ["dozens", 3.3, 4.79], ["wide", 6.1, 8.58], ["chase", 8.58, 19.0], ["slip", 19.0, 22.8], ["descend", 22.8, 24.4], ["reveal", 24.4, 26.3], ["dozens", 26.3, 27.4], ["kings", 27.4, 29.0], ["awe", 29.0, 31.4], ["secret", 31.4, 36.1], ["sell", 36.1, 38.1], ["noticed", 38.1, 39.9], ["shelf", 39.9, 41.3], ["night", 41.3, 42.6]];
const SH2 = MAP.map(([id, a, b]) => ({ ...SH.find((s) => s.id === id), t: [a, b] }));
window.draw = (k) => {
  const t = k / FPS; const S = SH2.find((s) => t >= s.t[0] && t < s.t[1]); if (!S) return true;
  const q = (t - S.t[0]) / (S.t[1] - S.t[0]), u = ease(q), s = t - S.t[0];
  swaying.forEach((l) => { l.lean.rotation.x = l.base + Math.sin(t * 1.6 + l.ph) * l.amp; });
  let C = S.cam ? lerp3(S.cam[0], S.cam[1], u) : null, L = S.look ? lerp3(S.look[0], S.look[1], u) : null, fov = S.fov, shake = 0;

  if (S.sc === luxor) {
    [ahmed, nb1, nb2].forEach(poseReset); sacks.forEach((x) => (x.visible = false)); [nb1, nb2].forEach((p) => p.g.position.set(0, -9, 0));
    goat.g.visible = true; goat.g.scale.setScalar(1); goat.g.rotation.set(0, 0, 0); glowP.material.opacity = 0; luxorNight(S.id === 'night' ? 1 : 0);
    if (S.id === 'hook') {
      ahmed.g.position.set(0, -9, 0);
      const f = Math.min(1, s / 2.1); goat.g.position.set(lerp(-1.6, -0.12, f), 0, lerp(0.75, 0.08, f)); goat.g.rotation.y = Math.atan2(0.67, 1.48) + Math.PI / 2 - 0.4;
      if (s < 2.1) goatHop(goat, t, 15); else { const d = s - 2.1; goatHop(goat, t, 15, false); goat.g.position.y = -d * d * 4.5; goat.g.rotation.x = d * 2.2; goat.body.scale.set(0.92, 1.15, 0.92); if (goat.g.position.y < -0.9) goat.g.visible = false; }
      glowP.material.opacity = ease((s - 2.4) / 0.8) * 0.85; if (s > 2.1 && s < 2.5) shake = 0.02;
    } else if (S.id === 'wide') { ahmed.g.position.set(0, -9, 0); goat.g.position.set(-0.6, 0, 0.4); goatHop(goat, t, 15); goat.g.rotation.y = 1.2; goat.g.scale.setScalar(1.6); }
    else if (S.id === 'chase') {
      const gx = lerp(-2.4, 0.9, q); goat.g.position.set(gx, 0, 1.1); goat.g.rotation.y = Math.PI / 2; goatHop(goat, t, 15);
      ahmed.g.position.set(gx - 0.85 + Math.sin(t * 3) * 0.05, 0, 1.15); ahmed.g.rotation.y = Math.PI / 2; run(ahmed, t, 13, 0.75);
      ahmed.arms[0].rotation.set(-0.3, 0, -1.9 + Math.sin(t * 9) * 0.5); ahmed.arms[1].rotation.set(-0.5, 0, 2.2 + Math.sin(t * 8) * 0.4); talkMouth(ahmed, t, true, 1.3); browDown(ahmed, 0.3); look(ahmed, 1, 0);
      C = [gx - 0.42, 1.05, 4.9]; L = [gx - 0.42, 0.55, 1.1]; fov = 40;
    } else if (S.id === 'slip') {
      const sl = ease((s - 0.3) / 0.5); goat.g.position.set(0.02, 0, lerp(0.42, 0.05, sl)); goat.g.rotation.y = Math.PI; goatHop(goat, t, 15, s < 0.3);
      if (s > 0.55) { const d = s - 0.55; goat.g.position.y = -d * d * 5; goat.g.rotation.x = -d * 3; goat.legs.forEach((l, i) => (l.rotation.x = Math.sin(t * 30 + i) * 0.9)); if (goat.g.position.y < -0.9) goat.g.visible = false; }
      const ar = ease((s - 0.6) / 0.7); ahmed.g.position.set(lerp(-1.3, -0.38, ar), 0, lerp(1.4, 0.62, ar)); ahmed.g.rotation.y = 2.4; if (ar < 1) run(ahmed, t, 13, 0.6);
      if (s > 1.3) { ahmed.g.rotation.x = 0.35; ahmed.arms[0].rotation.set(-1.9, 0, 0.6); ahmed.arms[1].rotation.set(-1.9, 0, -0.6); look(ahmed, 0, -1); mouthShape(ahmed, 1.0, 2.2); lidsDown(ahmed, -0.3); }
      if (s > 0.55 && s < 0.9) shake = 0.015;
    } else if (S.id === 'night') {
      goat.g.visible = false; const x0 = lerp(-2.2, 1.0, q);
      [ahmed, nb1, nb2].forEach((p, i) => { p.g.position.set(x0 - i * 0.6, 0, 1.0 - i * 0.05); p.g.rotation.y = Math.PI / 2; walk(p, t + i, 7); sacks[i].visible = true; look(p, 0.5, 0); browDown(p, 0.5); p.arms[0].rotation.set(-2.6, 0, 0); p.arms[1].rotation.set(-2.6, 0, 0); });
      C = [x0 - 0.5, 1.4, 4.9]; L = [x0 - 0.6, 0.95, 1.0]; fov = 38;
    }
    [ahmed, nb1, nb2].forEach((p, i) => blink(p, k, i + 1)); boil(goat.g, k, 0.004, 1);
  }

  if (S.sc === shaftS) { dustS.forEach((d) => d.m.position.set(d.x + Math.sin(t + d.ph) * 0.03, (d.y - t * 0.3 + 70) % 7, d.z)); bottomGlow.intensity = 5 + Math.sin(t * 9) * 0.6; }

  if (S.sc === tomb) {
    poseReset(ahmedT); lampFlame.scale.set(0.035, 0.06 * (0.85 + rng(k * 5)() * 0.3), 0.035); lampLight.intensity = 6.5 + rng(k * 3)() * 1.2;
    motes.forEach((m) => m.m.position.set(m.x + Math.sin(t * 0.6 + m.ph) * 0.08, 0.2 + ((m.y + t * 0.05) % 2), m.z));
    goatT.g.position.set(0.55, 0, 0.55); goatT.g.rotation.y = -0.6; goatHop(goatT, t, 0, false); goatT.head.rotation.x = Math.sin(t * 6) * 0.08; goatT.ears.forEach((e, i) => (e.rotation.z = (i ? -1 : 1) * (0.3 + Math.sin(t * 2) * 0.2)));
    ahmedT.g.position.set(-0.1, 0, 0.45); ahmedT.g.rotation.y = 0.2; ahmedT.arms[1].rotation.set(-1.5, 0, -0.25);
    const hw = new THREE.Vector3(); ahmedT.arms[1].userData.hand.getWorldPosition(hw); lamp.position.set(hw.x, hw.y - 0.12, hw.z); lampLight.position.set(hw.x, hw.y + 0.0, hw.z);
    if (S.id === 'awe' || S.id === 'dozens') { lidsDown(ahmedT, -0.4); mouthShape(ahmedT, 1.0, 2.0); look(ahmedT, Math.sin(t * 1.5) * 0.7, 0.4); ahmedT.head.rotation.y = Math.sin(t * 1.2) * 0.3; ahmedT.arms[0].rotation.set(-0.4, 0, 0.4); }
    if (S.id === 'reveal' || S.id === 'kings') { ahmedT.g.position.set(1.4, 0, 0.6); }
    if (S.id === 'dozens') { ahmedT.g.position.set(0.95, 0, 0.75); ahmedT.g.rotation.y = -0.5; }
    revealLight.intensity = (S.id === 'awe') ? 1.5 : 5;
    if (S.id === 'awe') { ahmedT.arms[1].rotation.set(-1.7, 0, -0.75); }
    blink(ahmedT, k, 4); boil(ahmedT.g, k, 0.004, 3);
  }

  if (S.sc === yard) {
    [yA, yB1, yB2].forEach(poseReset); yFlame.scale.set(0.03, 0.054 * (0.85 + rng(k * 7)() * 0.3), 0.03); yLight.intensity = 5.5 + rng(k)() * 1.2;
    const spots = [[0, -0.2, 0.0], [-0.55, -0.1, 0.8], [0.55, -0.1, -0.8]];
    [yA, yB1, yB2].forEach((p, i) => { p.g.position.set(spots[i][0], -0.2, spots[i][1] + 0.35); p.g.rotation.y = spots[i][2]; sit(p); p.arms.forEach((a) => a.rotation.set(-0.9, 0, 0)); });
    sweat.visible = false;
    if (S.id === 'secret') { yA.arms[1].rotation.set(-2.5, 0, -0.35); look(yA, 0, 0); browDown(yA, 0.6); mouthShape(yA, 0.7, 0.5); yB1.g.rotation.x = 0.15; yB2.g.rotation.x = 0.15; look(yB1, 0.7, 0); look(yB2, -0.7, 0); lidsDown(yB1, -0.3); lidsDown(yB2, -0.3); }
    else { const dart = Math.sin(t * 3); look(yA, dart, 0); look(yB1, 0.8 * Math.sign(Math.sin(t * 2.3)), 0); look(yB2, -0.8 * Math.sign(Math.sin(t * 2.7)), 0); [yA, yB1, yB2].forEach((p) => { browDown(p, 0.7); mouthShape(p, 1.2, 0.35); });
      sweat.visible = true; sweat.position.y = 1.12 - ((s * 0.15) % 0.15); yA.head.rotation.y = dart * 0.2; }
    [yA, yB1, yB2].forEach((p, i) => { blink(p, k, i + 7); boil(p.g, k, 0.004, i); });
  }

  if (S.sc === market) {
    poseReset(mA); poseReset(buyer); mA.g.position.set(-0.45, 0, 0.35); mA.g.rotation.y = 0.9; buyer.g.position.set(0.5, 0, -0.55); buyer.g.rotation.y = -0.6;
    const cyc = (s * 0.9) % 1; mA.arms[1].rotation.set(-1.2 - 0.3 * Math.sin(cyc * Math.PI), 0, -0.2); buyer.arms[0].rotation.set(-1.1, 0, 0.3); buyer.arms[1].rotation.set(-0.6, 0, -0.3);
    const hw = new THREE.Vector3(); (cyc < 0.5 ? mA : buyer).arms[cyc < 0.5 ? 1 : 0].userData.hand.getWorldPosition(hw); statue.position.set(hw.x, hw.y - 0.12, hw.z);
    const n = Math.floor(lerp(2, coins.length, q)); coins.forEach((c, i) => (c.visible = i < n));
    look(mA, 0.6, 0); browDown(mA, 0.5); look(buyer, -0.6, -0.3); mouthShape(buyer, 1.5, 0.8); mA.head.rotation.y = Math.sin(t * 2) * 0.3; look(mA, Math.sin(t * 2) > 0 ? 0.8 : -0.8, 0);
    blink(mA, k, 2); blink(buyer, k, 5); boil(mA.g, k, 0.004, 1); boil(buyer.g, k, 0.004, 2);
  }

  if (S.sc === office) {
    poseReset(official); shelf.visible = S.id === 'shelf'; official.g.visible = true;
    if (S.id === 'noticed') { official.g.position.set(0, 0.15, -0.65); const up = ease((s - 0.4) / 0.4); official.head.rotation.x = lerp(0.35, -0.05, up); look(official, 0, lerp(-0.8, 0.2, up)); browDown(official, lerp(0.3, -0.6, up)); lidsDown(official, lerp(0.2, -0.4, up)); mouthShape(official, 1.0, lerp(0.5, 1.8, up));
      official.arms[1].rotation.set(-1.4, 0, -0.3); const hw = new THREE.Vector3(); official.arms[1].userData.hand.getWorldPosition(hw); magnifier.position.set(hw.x - 0.05, hw.y + 0.09, hw.z + 0.05); magnifier.visible = true; }
    else { official.g.position.set(1.05, 0.0, 0.05); official.g.rotation.y = -1.3; official.arms[0].rotation.set(-1.4, 0, 0.2); look(official, 1, 0); browDown(official, 0.6); magnifier.visible = false; mask.rotation.y = Math.sin(t * 1.5) * 0.15; tags.forEach((tg, i) => (tg.rotation.z = (i - 1.5) * 0.12 + Math.sin(t * 3 + i) * 0.1)); }
    blink(official, k, 3); boil(official.g, k, 0.003, 9);
  }

  if (S.punch) { const p = Math.min(1, s / 0.25); fov = lerp(S.fov + 14, S.fov, ease(p)); }
  if (shake) { const o = shakeOf(k, shake); C = [C[0] + o[0], C[1] + o[1], C[2]]; }
  cam.position.set(...C); cam.lookAt(...L); cam.fov = fov; cam.updateProjectionMatrix();
  renderer.render(S.sc, cam);
  return true;
};
window.ready = true;
