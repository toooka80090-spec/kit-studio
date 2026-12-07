// Onoda Part 1/3 in claymation (12 fps). window.draw(k) renders clay frame k (t = k / 12 s).
import { THREE, rng, ease, lerp, lerp3, clay, mesh, roundedBox, blob, capsule, person, look, browDown, lidsDown, mouthShape, rifle, paper, palm, plant, swaying, lights, backdrop, boil } from './clay_lib.js';

const W = 1080, H = 1920, FPS = 12;
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H); renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
document.body.appendChild(renderer.domElement);
const cam = new THREE.PerspectiveCamera(32, W / H, 0.05, 80);
const greens = [[0x3f7a2e, 0x5a9a3a], [0x2f6a3a, 0x4f8f45], [0x6aa03a, 0x4c7f2a]];
const ONODA = { shirt: 0xa89a68, pants: 0x9c8e5e, skin: 0xd9a271, hat: 'field', hatColor: 0xa29364, hair: 0x15100c };

function ground(s, col) { mesh(roundedBox(40, 0.4, 40, 0.15), clay(col, { bump: 0.5 }), 0, -0.2, 0, s); }
function pebbles(s, n, cols, seed, spread = 7) { for (let i = 0; i < n; i++) { const r = rng(i + seed); blob(0.12 + r() * 0.12, clay(cols[i % cols.length]), (r() - 0.5) * spread, 0.01, -r() * spread + 2, s, 1.5, 0.3, 1.3); } }
function jungleDressing(s, seed) {
  pebbles(s, 90, [0x4c6b2e, 0x6b8f3a, 0x3f5a28, 0x7a5a36], seed);
  for (let i = 0; i < 26; i++) { const r = rng(i + seed + 900); plant(s, (r() - 0.5) * 6.5, -1 - r() * 6.5, 1.0 + r() * 1.3, 7, greens[i % 3], 1, i + seed); }
  [[-2.6, -4.5], [2.4, -3.8], [-1.6, -6], [1.8, -5.5], [-3.2, -2.2], [3.1, -2.6], [-1.2, -2.8], [1.3, -2.4]].forEach(([x, z]) => palm(s, x, z));
}

// =============== STREET (1945 celebration) ===============
const street = new THREE.Scene();
lights(street, { sky: 0xcfe3ff, ground: 0x8a6a4a, key: 0xffd9a0, keyI: 3.2, pos: [3.5, 6, 5], fill: 1.0 });
backdrop(street, '#4f8fd6', '#cfe2f2', -10);
ground(street, 0x8f7a62); pebbles(street, 70, [0xa8927a, 0xc2ad92, 0x9d8770], 5, 6);
const houseCols = [[0xe9c46a, 0xb5523b], [0xf2e2c4, 0x7d4e3a], [0x9cc5a1, 0xa24b3b], [0xe7b6a0, 0x5d4a66], [0xd6d0a6, 0x8a3b2e]];
for (let i = 0; i < 6; i++) for (const side of [-1, 1]) {
  const [wc, rc] = houseCols[(i * 2 + (side > 0 ? 1 : 0)) % 5]; const z = 1.2 - i * 1.45, h = 1.9 + ((i * 7 + (side > 0 ? 3 : 0)) % 4) * 0.25;
  const hg = new THREE.Group(); hg.position.set(side * 1.75, 0, z); street.add(hg);
  mesh(roundedBox(1.2, h, 1.3, 0.1), clay(wc, { bump: 0.35 }), 0, h / 2, 0, hg);
  const roof = mesh(new THREE.ConeGeometry(1.15, 0.7, 4), clay(rc), 0, h + 0.33, 0, hg); roof.rotation.y = Math.PI / 4; roof.scale.set(1, 1, 0.85);
  for (const wy of [h * 0.35, h * 0.7]) for (const wz of [0.2, -0.3]) mesh(roundedBox(0.32, 0.38, 0.06, 0.03), clay(0x3b5b7a, { rough: 0.35 }), -side * 0.61, wy, wz, hg).rotation.y = Math.PI / 2;
}
const bunting = [];
for (let row = 0; row < 3; row++) { const z = 0.2 - row * 2.3, y0 = 2.55 + row * 0.1;
  for (let k = 0; k <= 14; k++) { const x = -1.2 + k * (2.4 / 14), y = y0 - Math.sin((k / 14) * Math.PI) * 0.35;
    const f = mesh(new THREE.ConeGeometry(0.09, 0.2, 3), clay([0xd94a3a, 0xf2c14e, 0x3d8fd1, 0xf7f3e8][k % 4]), x, y - 0.12, z, street); f.rotation.z = Math.PI; f.scale.z = 0.3; bunting.push(f); } }
const crowd = []; const shirts = [0x6b7d4a, 0xc94f3d, 0x3f6fa8, 0xe2b04a, 0x7a5a8c, 0x5f8f7a, 0xd9825b];
[[-0.55, 0.9], [0.45, 1.0], [0.0, 0.2], [-0.9, -0.4], [0.95, -0.3], [-0.35, -1.3], [0.55, -1.5], [-1.1, 1.6], [1.15, 1.5], [0.1, -2.6], [-0.7, -3.2], [0.8, -3.6]].forEach(([x, z], i) => {
  const soldier = i % 3 === 0;
  const p = person({ shirt: soldier ? 0x6f7a4c : shirts[i % shirts.length], pants: soldier ? 0x5c6640 : [0x3e3a48, 0x4a5568, 0x6b4f3a][i % 3], hat: soldier ? 'kepi' : null, hatColor: 0x5f6a40, hair: [0x2a1d16, 0x6b4423, 0xc9a35b][i % 3], scale: 0.95 + (i % 3) * 0.06 });
  p.g.position.set(x, 0, z); p.g.rotation.y = (i % 2 ? -0.25 : 0.25) + (x > 0 ? -0.2 : 0.2); street.add(p.g); crowd.push(p);
});
const flyingCaps = crowd.filter((p) => p.hatG).map((p) => p.hatG);
const confetti = []; { const r = rng(77); const geo = new THREE.CylinderGeometry(0.035, 0.035, 0.008, 10);
  for (let i = 0; i < 220; i++) { const m = mesh(geo, clay([0xe85d4a, 0xf4c542, 0x4aa3df, 0x6cc26c, 0xf7f3e8, 0xd36bd6][i % 6], { bump: 0.2 }), 0, 0, 0, street); m.castShadow = false;
    confetti.push({ m, x: (r() - 0.5) * 3.6, z: 1.6 - r() * 5.5, y0: 2.8 + r() * 3.0, sp: 0.35 + r() * 0.35, ph: r() * 6.28, rx: r() * 6, rz: r() * 6 }); } }
function drawStreet(t, k, t0) {
  const s = t - t0;
  crowd.forEach((p, i) => {
    const ph = i * 1.3, jump = Math.max(0, Math.sin(t * 7.5 + ph)); p.g.position.y = jump * 0.22;
    const up = 0.6 + 0.5 * Math.max(0, Math.sin(t * 7.5 + ph + 0.6));
    p.arms[0].rotation.set(0, 0, -(2.2 + 0.7 * up)); p.arms[1].rotation.set(0, 0, 2.2 + 0.7 * up);
    p.head.rotation.z = Math.sin(t * 5 + ph) * 0.12; mouthShape(p, 1.2, 1.8 + 1.2 * jump); look(p, 0, 0.5);
    boil(p.g, k, 0.006, i);
  });
  flyingCaps.forEach((h, i) => { const q = s - 0.5 - i * 0.22; if (q > 0) { h.position.y = Math.max(0.15, 0.15 + 3.2 * q - 2.4 * q * q); h.rotation.x = q * 4; h.rotation.y = q * 3; } else { h.position.y = 0.15; h.rotation.set(0, 0, 0); } });
  confetti.forEach((c) => { const y = c.y0 - c.sp * s * 1.6; c.m.position.set(c.x + Math.sin(t * 2 + c.ph) * 0.15, y < -0.1 ? -1 : y, c.z); c.m.rotation.set(c.rx + t * 3, 0, c.rz + t * 2); });
  bunting.forEach((f, i) => { f.rotation.x = Math.sin(t * 4 + i) * 0.25; });
}

// =============== JUNGLE (day) ===============
const jungle = new THREE.Scene();
lights(jungle, { sky: 0xbfe6c8, ground: 0x6a8a52, key: 0xffe6a8, keyI: 3.0, pos: [-3, 7, 4], fill: 1.0 });
backdrop(jungle, '#6a9eb0', '#9fc98a', -9); jungle.fog = new THREE.Fog(0x4f7a4a, 6, 14);
ground(jungle, 0x5e4a30); jungleDressing(jungle, 400);
const fgLeaves = [plant(jungle, -0.75, 1.15, 1.05, 6, greens[0], 1, 51), plant(jungle, 0.85, 1.3, 1.0, 6, greens[2], 1, 52), plant(jungle, 0.1, 1.55, 0.75, 5, greens[1], 1, 53)];
const on = person(ONODA); jungle.add(on.g);
const onRifle = rifle(on.g);
const sword = mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.62, 10), clay(0x2a1f18), -0.2, 0.36, -0.06, on.g); sword.rotation.set(0.9, 0, 0.35);
const motes = []; { const r = rng(5); for (let i = 0; i < 40; i++) { const m = mesh(new THREE.SphereGeometry(0.012, 6, 6), new THREE.MeshBasicMaterial({ color: 0xfff6c8, transparent: true, opacity: 0.7 }), 0, 0, 0, jungle); m.castShadow = false; motes.push({ m, x: (r() - 0.5) * 3, y: 0.4 + r() * 2.2, z: 0.4 - r() * 2.5, ph: r() * 6.28 }); } }
// plane + falling leaflets
const plane = new THREE.Group(); jungle.add(plane);
{ const body = capsule(0.22, 1.5, clay(0xb8c0b8), plane); body.rotation.z = Math.PI / 2;
  mesh(roundedBox(0.5, 0.06, 2.6, 0.03), clay(0x7d877d), 0.1, 0, 0, plane);
  mesh(roundedBox(0.3, 0.05, 0.9, 0.02), clay(0x7d877d), -0.85, 0.05, 0, plane);
  mesh(roundedBox(0.28, 0.42, 0.05, 0.02), clay(0x7d877d), -0.85, 0.25, 0, plane);
  blob(0.13, clay(0x3a5a7a, { rough: 0.3 }), 0.35, 0.18, 0, plane, 1.5, 0.8, 1);
  const prop = new THREE.Group(); prop.position.set(1.02, 0, 0); plane.add(prop); plane.userData.prop = prop;
  for (let i = 0; i < 3; i++) { const b = mesh(roundedBox(0.04, 0.5, 0.06, 0.015), clay(0x2a2a2a), 0, 0, 0, prop); b.rotation.x = (i / 3) * Math.PI * 2; } }
const leaflets = []; { const r = rng(31); for (let i = 0; i < 28; i++) { const p = paper(0.24, 0.32, i + 2); jungle.add(p); leaflets.push({ p, t0: r() * 1.6, x0: -4 + r() * 8, dz: (r() - 0.5) * 2.5, sp: 0.9 + r() * 0.6, ph: r() * 6.28 }); } }
const heroLeaf = paper(0.3, 0.4, 99); jungle.add(heroLeaf);
const ball = blob(0.07, clay(0xf3ead2, { bump: 2 }), 0, -5, 0, jungle, 1, 0.9, 1);

function poseReset(p) {
  p.g.position.set(0, 0, 0); p.g.rotation.set(0, 0, 0); p.head.rotation.set(0, 0, 0);
  p.arms.forEach((a) => a.rotation.set(0, 0, 0)); p.legs.forEach((l) => l.rotation.set(0, 0, 0));
  look(p, 0, 0); browDown(p, 0); lidsDown(p, 0); mouthShape(p, 1.1, 0.6);
}
function rifleInHands(p, r) { r.position.set(0.0, 0.64, 0.3); r.rotation.set(-0.1, -0.35, 0.05); p.arms[0].rotation.set(-1.2, 0, 0.3); p.arms[1].rotation.set(-1.05, 0, -0.35); }
function rifleSlung(p, r) { r.position.set(0.02, 0.62, -0.2); r.rotation.set(-1.05, 0, 0.5); }
function rifleUpright(p, r) { r.position.set(0.3, 0.42, 0.1); r.rotation.set(-Math.PI / 2 + 0.05, 0, 0); p.arms[1].rotation.set(-0.25, 0, 0.12); p.arms[0].rotation.set(0.2, 0, -0.55); }
function hideLeaflets() { leaflets.forEach((l) => l.p.position.set(0, -5, 0)); heroLeaf.position.set(0, -5, 0); ball.position.set(0, -5, 0); plane.position.set(0, -20, 0); }

// =============== ISLAND (Lubang) ===============
const island = new THREE.Scene();
lights(island, { sky: 0xd6ecff, ground: 0x2f6a8a, key: 0xfff0d0, keyI: 3.0, pos: [3, 8, 7], fill: 1.1 });
backdrop(island, '#5aa0e0', '#cfe8f5', -14, 80, 40);
mesh(roundedBox(60, 0.4, 60, 0.15), clay(0x2f86b8, { bump: 0.6 }), 0, -0.25, 0, island);
const waves = []; { const r = rng(8); for (let i = 0; i < 160; i++) { const w = blob(0.25, clay(0x4aa3d4), (r() - 0.5) * 14, -0.06, (r() - 0.5) * 12 - 1, island, 1.6, 0.18, 0.5); w.castShadow = false; waves.push({ w, ph: r() * 6.28 }); } }
blob(1.95, clay(0x7fd0dc, { rough: 0.6 }), 0, -0.05, 0, island, 1, 0.08, 1); // shallow water ring
blob(1.85, clay(0xe8d39a), 0, 0.0, 0, island, 1, 0.12, 1); // sand
blob(1.6, clay(0x4f8f3a), 0, 0.05, 0, island, 1, 0.25, 1); // grass
blob(0.9, clay(0x3f7a2e), -0.3, 0.2, -0.3, island, 1, 0.55, 1); // hill
for (let i = 0; i < 9; i++) { const r = rng(i + 300); const a = Math.PI + r() * Math.PI * 0.9, d = 0.5 + r() * 0.9; palm(island, Math.cos(a) * d, Math.sin(a) * d, 3.2, 0.32, false); }
for (let i = 0; i < 20; i++) { const r = rng(i + 600); const a = r() * 6.28, d = r() * 1.3; plant(island, Math.cos(a) * d, Math.sin(a) * d, 0.8, 5, greens[i % 3], 0.35, i + 600); }
const boat = new THREE.Group(); island.add(boat);
mesh(roundedBox(0.36, 0.12, 0.7, 0.05), clay(0x6b6f70), 0, 0.04, 0, boat);
mesh(roundedBox(0.3, 0.05, 0.6, 0.02), clay(0x8a6a44), 0, 0.1, 0, boat);
const mini = person(ONODA); mini.g.scale.setScalar(0.22); mini.g.position.set(0, 0.1, 0.05); boat.add(mini.g);
for (let i = 0; i < 2; i++) { const sm = person({ shirt: 0x8a8a60, pants: 0x7a7a50, hat: 'field', hatColor: 0x8f8a5c }); sm.g.scale.setScalar(0.2); sm.g.position.set(i ? 0.09 : -0.09, 0.1, -0.18); boat.add(sm.g); }
const wake = []; for (let i = 0; i < 8; i++) { const b = blob(0.05, clay(0xffffff, { rough: 0.5 }), 0, 0.02, 0, island, 1.6, 0.3, 1); b.castShadow = false; wake.push(b); }

// =============== TENT (the orders) ===============
const tent = new THREE.Scene();
lights(tent, { sky: 0xffe2b0, ground: 0x5a4030, key: 0xffd090, keyI: 1.4, pos: [2, 5, 4], fill: 0.55 });
ground(tent, 0x7a6448);
mesh(roundedBox(6, 3, 0.15, 0.06), clay(0xb59f74, { bump: 0.4 }), 0, 1.4, -1.2, tent);
for (const sx of [-1, 1]) mesh(roundedBox(0.15, 3, 4, 0.06), clay(0xa8926a, { bump: 0.4 }), sx * 2.2, 1.4, 0.6, tent);
mesh(roundedBox(1.5, 0.08, 0.75, 0.03), clay(0x6a4a2e), 0, 0.72, -0.25, tent);
for (const [x, z] of [[-0.65, -0.55], [0.65, -0.55], [-0.65, 0.05], [0.65, 0.05]]) mesh(roundedBox(0.07, 0.7, 0.07, 0.02), clay(0x5a3a22), x, 0.36, z, tent);
const map = paper(0.7, 0.45, 7); map.rotation.x = -Math.PI / 2; map.position.set(-0.15, 0.77, -0.3); tent.add(map);
const lantern = new THREE.Group(); lantern.position.set(0.5, 0.76, -0.45); tent.add(lantern);
mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.05, 16), clay(0x3a3a3a), 0, 0.02, 0, lantern);
const flameT = blob(0.05, clay(0xffb040, { glow: 0xff9a30, glowI: 2.5, bump: 0.1 }), 0, 0.14, 0, lantern, 1, 1.6, 1); flameT.castShadow = false;
mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.2, 16, 1, true), clay(0xfff2d0, { opacity: 0.35, rough: 0.2, bump: 0.1 }), 0, 0.13, 0, lantern).castShadow = false;
const tentLight = new THREE.PointLight(0xffa040, 6, 6, 1.6); tentLight.position.set(0.5, 1.0, -0.4); tentLight.castShadow = true; tent.add(tentLight);
const cmd = person({ shirt: 0x8f8456, pants: 0x857a4e, skin: 0xd49a68, hat: 'field', hatColor: 0x8f8456, hair: 0x8a8a8a, glasses: true, mustache: true });
cmd.g.position.set(-0.35, 0, -0.75); cmd.g.rotation.y = 0.45; tent.add(cmd.g);
const onT = person(ONODA); onT.g.position.set(0.55, 0, 0.45); onT.g.rotation.y = -2.5; tent.add(onT.g);
const order = paper(0.2, 0.28, 3); tent.add(order);

// =============== CAMP (years pass) ===============
const camp = new THREE.Scene();
const campL = lights(camp, { sky: 0xbfe6c8, ground: 0x2f4a22, key: 0xffe6a8, keyI: 2.8, pos: [-3, 7, 4], fill: 0.8 });
const campBack = backdrop(camp, '#2f5e3a', '#8fbf7a', -9); camp.fog = new THREE.Fog(0x4f7a4a, 6, 14);
ground(camp, 0x5e4a30); jungleDressing(camp, 1400);
const tree = new THREE.Group(); tree.position.set(-0.75, 0, -0.2); camp.add(tree);
mesh(new THREE.CylinderGeometry(0.28, 0.4, 3.2, 24), clay(0x6e5236), 0, 1.6, 0, tree);
for (let i = 0; i < 5; i++) { const rt = blob(0.16, clay(0x6e5236), Math.cos(i * 1.3) * 0.38, 0.05, Math.sin(i * 1.3) * 0.38, tree, 1.6, 0.6, 0.8); rt.rotation.y = -i * 1.3; }
const tallies = []; // carved marks: groups of 4 + a slash
for (let g = 0; g < 10; g++) for (let j = 0; j < 5; j++) {
  const row = Math.floor(g / 2), col = g % 2, ang = 0.75 + (col ? 0.34 : 0) + (j < 4 ? j * 0.055 : 0.08);
  const y = 1.75 - row * 0.2, rr = 0.34 - (y - 1.6) * 0.04;
  const m = mesh(roundedBox(0.026, 0.16, 0.03, 0.008), clay(0xe2bf86, { bump: 0.2 }), Math.sin(ang) * rr, y, Math.cos(ang) * rr, tree);
  m.rotation.y = ang; if (j === 4) m.rotation.z = 1.0; m.visible = false; tallies.push(m);
}
const fire = new THREE.Group(); fire.position.set(0.45, 0, 0.75); camp.add(fire);
for (let i = 0; i < 4; i++) { const lg = capsule(0.05, 0.35, clay(0x4a3020), fire); lg.rotation.set(Math.PI / 2, i * 0.8, 0); lg.position.y = 0.05; }
for (let i = 0; i < 6; i++) blob(0.06, clay(0x7a7a72), Math.cos(i) * 0.26, 0.03, Math.sin(i) * 0.26, fire, 1.2, 0.7, 1);
const flames = []; for (let i = 0; i < 4; i++) { const f = blob(0.08 - i * 0.012, clay([0xffd060, 0xffa030, 0xff7a20, 0xffe090][i], { glow: [0xffb040, 0xff8a20, 0xff6010, 0xffd070][i], glowI: 2.2, bump: 0.1 }), (i - 1.5) * 0.03, 0.14 + i * 0.03, 0, fire, 1, 1.9, 1); f.castShadow = false; flames.push(f); }
const fireLight = new THREE.PointLight(0xff9a40, 4, 5, 1.5); fireLight.position.set(0.45, 0.45, 0.75); fireLight.castShadow = true; camp.add(fireLight);
const sitLog = capsule(0.09, 0.5, clay(0x5a3e28), camp); sitLog.rotation.z = Math.PI / 2; sitLog.position.set(-0.05, 0.09, 0.3);
const onC = person({ ...ONODA, shirt: 0x9c8e5c, pants: 0x8e8052 }); camp.add(onC.g);
const patch = blob(0.06, clay(0x7a6a44), 0.08, 0.6, 0.15, onC.g, 1, 1, 0.3);
const onCRifle = rifle(camp); onCRifle.position.set(-0.45, 0.45, 0.2); onCRifle.rotation.set(-1.25, 0.2, 0.1);
const skyDay = new THREE.Color('#ffffff'), skyNight = new THREE.Color('#2a3a6a');
function campTime(day) { // day: 1 = noon, 0 = night
  campL.key.intensity = 0.25 + 2.6 * day; campL.key.color.setRGB(lerp(0.5, 1, day), lerp(0.6, 0.9, day), lerp(1, 0.66, day));
  campL.hemi.intensity = 0.25 + 0.6 * day; campBack.material.color.copy(skyNight).lerp(skyDay, day);
  camp.fog.color.setRGB(lerp(0.08, 0.31, day), lerp(0.12, 0.48, day), lerp(0.22, 0.29, day));
  fireLight.intensity = lerp(9, 2.5, day);
}

// =============== SHOTS ===============
const SH = [
  { t: [0.0, 3.11], scene: street, cam: [[0.15, 1.9, 7.6], [0, 1.6, 6.4]], look: [[0, 1.05, -1.2], [0, 1.05, -1.2]], fov: 32 },
  { t: [3.11, 6.97], scene: jungle, cam: [[0.35, 1.0, 4.4], [0.12, 0.92, 2.5]], look: [[0.05, 0.78, 0.4], [0.05, 0.78, 0.4]], fov: 30, pose: 'hide' },
  { t: [6.97, 9.27], scene: island, cam: [[3.6, 3.4, 7.4], [2.9, 2.4, 5.7]], look: [[1.0, 0.3, 1.6], [0.8, 0.3, 1.3]], fov: 34, boat: 'approach' },
  { t: [9.27, 11.54], scene: island, cam: [[2.7, 0.7, 3.5], [2.35, 0.62, 3.05]], look: [[0.8, 0.45, 1.4], [0.9, 0.45, 1.6]], fov: 30, boat: 'land' },
  { t: [11.54, 13.11], scene: tent, cam: [[2.1, 1.35, 1.2], [1.8, 1.3, 1.0]], look: [[0.0, 1.0, -0.25], [0.05, 1.0, -0.2]], fov: 32 },
  { t: [13.11, 14.43], scene: jungle, cam: [[0.6, 1.15, 4.0], [0.3, 1.1, 3.6]], look: [[-0.3, 0.8, 0.2], [0.2, 0.8, 0.2]], fov: 32, pose: 'walk' },
  { t: [14.43, 15.65], scene: jungle, cam: [[0.05, 1.08, 1.95], [0.03, 1.05, 1.7]], look: [[0, 1.0, 0.4], [0, 1.0, 0.4]], fov: 28, pose: 'no' },
  { t: [15.65, 17.33], scene: jungle, cam: [[0.45, 0.32, 2.5], [0.25, 0.3, 2.1]], look: [[0, 1.05, 0.4], [0, 1.05, 0.4]], fov: 34, pose: 'firm' },
  { t: [17.33, 19.08], scene: street, cam: [[0, 3.4, 8.8], [0, 3.0, 7.8]], look: [[0, 0.9, -1.4], [0, 0.9, -1.4]], fov: 32 },
  { t: [19.08, 21.31], scene: jungle, cam: [[0.3, 1.5, 3.4], [0.3, 1.6, 3.2]], look: [[0.2, 3.6, -1.5], [0.2, 3.5, -1.5]], fov: 44, pose: 'away', planes: true },
  { t: [21.31, 24.18], scene: jungle, cam: [[0.3, 0.95, 1.85], [0.22, 0.8, 1.55]], look: [[0, 0.1, 0.9], [0, 0.06, 0.92]], fov: 32, pose: 'feet', leaf: 'land' },
  { t: [24.18, 26.08], scene: jungle, cam: [[0.25, 1.08, 2.05], [0.15, 1.02, 1.8]], look: [[0, 0.95, 0.4], [0, 0.95, 0.4]], fov: 30, pose: 'read' },
  { t: [26.08, 28.43], scene: jungle, cam: [[-0.25, 1.05, 1.85], [-0.12, 1.02, 1.6]], look: [[0, 0.97, 0.4], [0, 0.97, 0.4]], fov: 30, pose: 'crumple' },
  { t: [28.43, 32.16], scene: camp, cam: [[0.75, 1.25, 2.9], [0.55, 1.15, 2.45]], look: [[-0.3, 1.0, 0.05], [-0.3, 0.98, 0.05]], fov: 34, years: true },
  { t: [32.16, 36.17], scene: camp, cam: [[0.45, 0.95, 2.4], [0.12, 0.88, 1.45]], look: [[0.0, 0.8, 0.35], [-0.02, 0.84, 0.3]], fov: 30, night: true },
];
const FADE = (k) => 0;

window.draw = (k) => {
  const t = k / FPS; const S = SH.find((s) => t >= s.t[0] && t < s.t[1]) || SH[SH.length - 1];
  const u = ease((t - S.t[0]) / (S.t[1] - S.t[0])), s = t - S.t[0];
  swaying.forEach((l) => { l.lean.rotation.x = l.base + Math.sin(t * 1.6 + l.ph) * l.amp; });

  if (S.scene === street) drawStreet(t, k, S.t[0]);

  if (S.scene === jungle) {
    poseReset(on); hideLeaflets(); fgLeaves.forEach((f) => (f.visible = S.pose === 'hide'));
    motes.forEach((m) => m.m.position.set(m.x + Math.sin(t * 0.7 + m.ph) * 0.1, m.y + Math.sin(t * 0.5 + m.ph) * 0.08, m.z));
    if (S.pose === 'hide') {
      on.g.position.set(0.05, -0.18, 0.55); on.g.rotation.y = -0.18; rifleInHands(on, onRifle);
      const lk = s < 1.2 ? -1 : s < 2.4 ? 1 : 0; look(on, lk, 0); on.head.rotation.y = lk * 0.18; browDown(on, 0.5); mouthShape(on, 1.1, 0.5);
    } else if (S.pose === 'walk') {
      const x = lerp(-1.0, 0.35, (t - S.t[0]) / (S.t[1] - S.t[0])); on.g.position.set(x, Math.abs(Math.sin(t * 9)) * 0.03, 0.2); on.g.rotation.y = 1.35;
      on.legs[0].rotation.x = Math.sin(t * 9) * 0.5; on.legs[1].rotation.x = -Math.sin(t * 9) * 0.5; rifleInHands(on, onRifle); look(on, 0, 0); browDown(on, 0.4);
    } else if (S.pose === 'no') {
      on.g.position.set(0, 0, 0.4); rifleSlung(on, onRifle); on.head.rotation.y = Math.sin(s * 9) * 0.28 * Math.min(1, s * 2); browDown(on, 0.8); mouthShape(on, 1.3, 0.45); look(on, 0, 0);
      on.arms[0].rotation.set(0, 0, 0.1); on.arms[1].rotation.set(0, 0, -0.1);
    } else if (S.pose === 'firm') {
      on.g.position.set(0, 0, 0.4); rifleUpright(on, onRifle); browDown(on, 0.7); mouthShape(on, 1.2, 0.4); look(on, -0.3, 0.2); on.head.rotation.x = -0.08;
    } else if (S.pose === 'away') {
      on.g.position.set(3, 0, -3);
      plane.position.set(lerp(-4.5, 4.5, (t - S.t[0]) / (S.t[1] - S.t[0])), 4.3, -1.6); plane.rotation.set(0.05, 0, 0.04); plane.userData.prop.rotation.x = t * 40;
      leaflets.forEach((l) => { const q = s - l.t0; if (q < 0) return; const x = lerp(-4.5, 4.5, l.t0 / 2.23) + Math.sin(q * 3 + l.ph) * 0.3, y = 4.1 - q * l.sp * 1.2;
        l.p.position.set(x, y, -1.4 + l.dz * 0.6); l.p.rotation.set(Math.sin(q * 4 + l.ph) * 0.9, q * 2 + l.ph, Math.cos(q * 3 + l.ph) * 0.6); });
    } else if (S.pose === 'feet') {
      on.g.position.set(0.05, 0, 0.25); rifleSlung(on, onRifle);
      const q = Math.min(1, s / 1.6); heroLeaf.position.set(lerp(0.3, 0.02, q) + Math.sin(s * 5) * 0.08 * (1 - q), lerp(0.85, 0.17, ease(q)), 0.95);
      heroLeaf.rotation.set(lerp(-0.4, -Math.PI / 2, ease(q)) + Math.sin(s * 6) * 0.5 * (1 - q), lerp(1.5, 0.3, q), Math.sin(s * 5) * 0.4 * (1 - q));
      if (s > 1.9) { on.arms[1].rotation.set(-0.9 * ease((s - 1.9) / 0.8), 0, 0); on.g.rotation.x = 0.25 * ease((s - 1.9) / 0.8); }
    } else if (S.pose === 'read' || S.pose === 'crumple') {
      on.g.position.set(0, 0, 0.4); rifleSlung(on, onRifle);
      on.arms[0].rotation.set(-1.1, 0, 0.45); on.arms[1].rotation.set(-1.1, 0, -0.45);
      if (S.pose === 'read') {
        heroLeaf.position.set(0, 0.68, 0.74); heroLeaf.rotation.set(-0.55, 0, Math.sin(t * 2) * 0.03);
        look(on, Math.sin(s * 5) * 0.8, -0.9); browDown(on, 0.35); lidsDown(on, 0.25); mouthShape(on, 1.0, 0.5); on.head.rotation.x = 0.18;
      } else {
        const c = ease((s - 0.25) / 0.6);
        if (c < 1) { heroLeaf.position.set(0, 0.68, 0.74); heroLeaf.rotation.set(-0.55, 0, 0); heroLeaf.scale.set(1 - 0.75 * c, 1 - 0.75 * c, 1); }
        else { heroLeaf.position.set(0, -5, 0); const q = s - 0.85; ball.position.set(0 + q * 1.6, 0.86 + q * 1.8 - q * q * 3.2, 0.72 + q * 0.4); if (ball.position.y < 0.05) ball.position.y = 0.05; }
        browDown(on, 1); lidsDown(on, 0.45); mouthShape(on, 1.4, 0.35); look(on, 0, 0); on.head.rotation.y = s > 1.3 ? Math.sin((s - 1.3) * 10) * 0.2 : 0;
        if (c >= 1) on.arms[1].rotation.set(-1.8 + Math.min(1, (s - 0.85) * 3) * 0.9, 0, -0.3);
      }
    }
    if (S.pose !== 'crumple') heroLeaf.scale.set(1, 1, 1);
    boil(on.g, k, 0.005, 99);
  }

  if (S.scene === island) {
    waves.forEach((w) => { w.w.position.y = -0.06 + Math.sin(t * 2 + w.ph) * 0.02; });
    let bp;
    if (S.boat === 'approach') bp = lerp3([2.6, 0, 4.2], [1.55, 0, 2.6], (t - S.t[0]) / (S.t[1] - S.t[0]));
    else bp = lerp3([1.4, 0, 2.35], [1.02, 0, 1.78], ease((t - S.t[0]) / 1.6));
    boat.position.set(bp[0], Math.sin(t * 3) * 0.01, bp[2]); boat.rotation.y = Math.atan2(-(bp[0] - 0) , -(bp[2] - 0)) + Math.PI; boat.rotation.z = Math.sin(t * 2.5) * 0.04;
    wake.forEach((b, i) => { const d = 0.35 + i * 0.12; b.position.set(bp[0] + (bp[0] / Math.hypot(bp[0], bp[2])) * d, 0.0, bp[2] + (bp[2] / Math.hypot(bp[0], bp[2])) * d); b.scale.setScalar(0.05 + i * 0.008); });
    mini.arms[1].rotation.set(0, 0, S.boat === 'land' && s > 1.2 ? 2.6 : 0.1); boil(boat, k, 0.004, 5);
  }

  if (S.scene === tent) {
    poseReset(onT); poseReset(cmd); onT.g.position.set(0.55, 0, 0.45); onT.g.rotation.y = -2.5; cmd.g.position.set(-0.35, 0, -0.75); cmd.g.rotation.y = 0.45;
    flameT.scale.set(0.05, 0.08 + rng(k * 7)() * 0.02, 0.05); tentLight.intensity = 5.5 + rng(k * 3)() * 1.5;
    const hand = Math.min(1, s / 0.6);
    cmd.arms[1].rotation.set(-1.25 * ease(hand), 0, 0.1); browDown(cmd, 0.55); mouthShape(cmd, 1.0, s > 0.3 && s < 1.2 ? 1.2 : 0.5); look(cmd, 0.6, 0);
    order.position.set(-0.05 + 0.25 * ease(hand), 0.86, -0.45 + 0.55 * ease(hand)); order.rotation.set(-1.2, 0.45, 0);
    onT.arms[1].rotation.set(-0.35, 0, s > 0.7 ? 2.35 : 0.1); browDown(onT, 0.6); look(onT, -0.4, 0.2); mouthShape(onT, 1.1, 0.4);
    boil(cmd.g, k, 0.004, 1); boil(onT.g, k, 0.004, 2);
  }

  if (S.scene === camp) {
    poseReset(onC); onC.g.position.set(-0.05, -0.2, 0.32); onC.g.rotation.y = 0.25;
    onC.legs.forEach((l) => l.rotation.set(-1.45, 0, 0)); onC.arms[0].rotation.set(-0.9, 0, 0.25); onC.arms[1].rotation.set(-0.9, 0, -0.25);
    flames.forEach((f, i) => { const r = rng(k * 17 + i); f.scale.set(0.08 - i * 0.012, (0.14 - i * 0.018) * (0.8 + r() * 0.5), 0.08 - i * 0.012); f.position.x = (i - 1.5) * 0.03 + (r() - 0.5) * 0.02; });
    if (S.years) {
      const cyc = (t - S.t[0]) * 1.1, day = 0.5 + 0.5 * Math.cos(cyc * Math.PI * 2); campTime(day);
      const n = Math.floor(lerp(4, tallies.length, (t - S.t[0]) / (S.t[1] - S.t[0]))); tallies.forEach((m, i) => (m.visible = i < n));
      look(onC, -0.6, 0.1); browDown(onC, 0.4); lidsDown(onC, 0.2); mouthShape(onC, 1, 0.4); onC.head.rotation.y = -0.3;
    } else {
      campTime(0.0); tallies.forEach((m) => (m.visible = true));
      const q = (t - S.t[0]) / (S.t[1] - S.t[0]); look(onC, q < 0.55 ? 0 : -0.2, q < 0.55 ? 0 : -0.6); browDown(onC, 0.55); lidsDown(onC, q < 0.55 ? 0.15 : 0.35); mouthShape(onC, 1, 0.4); onC.head.rotation.y = -0.1;
    }
    boil(onC.g, k, 0.004, 7);
  }

  const c = lerp3(S.cam[0], S.cam[1], u), l = lerp3(S.look[0], S.look[1], u);
  cam.position.set(...c); cam.lookAt(...l); cam.fov = S.fov; cam.updateProjectionMatrix();
  renderer.render(S.scene, cam);
  return true;
};
window.ready = true;
