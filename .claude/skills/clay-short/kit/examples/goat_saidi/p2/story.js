// The Runaway Goat, Part 2/2 (claymation v2, 12 fps).
import { THREE, rng, ease, lerp, lerp3, clay, mesh, roundedBox, blob, capsule, person, look, browDown, lidsDown, mouthShape, blink, talkMouth, paper, palm, plant, swaying, lights, backdrop, boil } from './clay_lib.js';
import { W, H, FPS, renderer, ground, texMat, shakeOf, poseReset, run, walk, sit, AHMED, BRO1, BRO2, makeGoat, goatHop, coffinMats, coffin, luxor, LL, luxBack, goat, ahmed, sunDisc, moon, shaft, glowP, luxorNight } from './common.js';
const cam = new THREE.PerspectiveCamera(32, W / H, 0.05, 140);
const OFFICIAL = { shirt: 0x34343f, pants: 0x2a2a33, skin: 0xe8b890, hat: 'fez', hair: 0x2a1e14, mustache: true, glasses: true };
const WORKER = (i) => ({ shirt: [0x8a7a5a, 0x6a7a8a, 0x9a6a4a, 0x7a8a6a][i % 4], pants: 0x5a4a3a, robe: [0x8a7a5a, 0x6a7a8a, 0x9a6a4a, 0x7a8a6a][i % 4], skin: [0xb98250, 0xc48c5c, 0xa87444][i % 3], hat: 'turban', hatColor: [0xf2ede2, 0xe6dcc8][i % 2], hair: 0x1a120c, mustache: i % 2 === 0 });
const WOMAN = (i) => ({ shirt: 0x1e1a22, pants: 0x1e1a22, robe: 0x1e1a22, skin: [0xb98250, 0xc48c5c, 0xa87444][i % 3], hat: 'turban', hatColor: 0x1a161e, hair: 0x1a120c, blush: true });

// ---------- Ramesses: golden coffin + mummy ----------
const ramCoffinMat = texMat((g, w, h) => { g.fillStyle = '#d9a52a'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 30) { g.fillStyle = y % 60 ? '#1f3f8a' : '#f2d27a'; g.fillRect(0, y, w, 12); } }, 512, 512, { rough: 0.4 });
function ramCoffin(parent) { const g = new THREE.Group(); parent.add(g);
  const b = mesh(new THREE.CapsuleGeometry(0.2, 0.85, 10, 24), ramCoffinMat, 0, 0, 0, g); b.scale.set(1, 1, 0.65);
  const face = new THREE.Group(); face.position.set(0, 0.48, 0.12); g.add(face);
  blob(0.13, clay(0xe2b07a, { rough: 0.45 }), 0, 0, 0, face, 0.88, 1.05, 0.55);
  for (const sx of [-1, 1]) { blob(0.024, clay(0xf6f0e0, { rough: 0.4 }), sx * 0.045, 0.02, 0.065, face, 1.4, 0.8, 0.5); blob(0.013, clay(0x111111), sx * 0.045, 0.02, 0.075, face); mesh(roundedBox(0.07, 0.01, 0.01, 0.003), clay(0x111111), sx * 0.06, 0.05, 0.065, face); }
  const nemes = blob(0.15, ramCoffinMat, 0, 0.06, -0.03, face, 1.08, 1.0, 0.75); for (const sx of [-1, 1]) blob(0.07, ramCoffinMat, sx * 0.12, -0.11, 0.0, face, 0.75, 1.9, 0.5);
  blob(0.03, clay(0xd9a52a, { rough: 0.3 }), 0, 0.16, 0.07, face, 0.6, 1.2, 0.6); // cobra
  mesh(roundedBox(0.05, 0.14, 0.04, 0.015), clay(0x1f3f8a), 0, -0.15, 0.06, face); // beard
  const arms = new THREE.Group(); arms.position.set(0, 0.12, 0.13); g.add(arms);
  for (const sx of [-1, 1]) { const a = capsule(0.04, 0.22, clay(0xd9a52a, { rough: 0.4 }), arms); a.rotation.z = sx * 0.9; const st = capsule(0.015, 0.26, clay(sx > 0 ? 0x1f3f8a : 0xd9a52a, { rough: 0.35 }), arms); st.position.set(sx * 0.05, 0.08, 0.05); st.rotation.z = -sx * 0.5; }
  return g; }
function mummy(parent) { const g = new THREE.Group(); parent.add(g); const Wr = clay(0xc8b48a, { bump: 2.2 });
  const b = capsule(0.15, 0.8, Wr, g); b.scale.set(1, 1, 0.7);
  for (let i = 0; i < 10; i++) { const r = mesh(new THREE.TorusGeometry(0.145, 0.012, 6, 24), clay(0xb8a47a, { bump: 1.5 }), 0, -0.4 + i * 0.09, 0, g); r.rotation.x = Math.PI / 2 + Math.sin(i) * 0.15; r.scale.set(1, 0.7, 1); }
  const head = new THREE.Group(); head.position.set(0, 0.6, 0.01); g.add(head);
  blob(0.12, clay(0x8a6a4a, { bump: 1.6 }), 0, 0, 0, head, 0.85, 1.05, 0.85); blob(0.04, clay(0x7a5a3c), 0, -0.01, 0.1, head, 0.7, 1.0, 0.9); // hooked nose
  for (const sx of [-1, 1]) blob(0.02, clay(0x3a2a1a), sx * 0.04, 0.03, 0.09, head, 1.3, 0.5, 0.5);
  blob(0.1, clay(0xb06a3a, { bump: 1.6 }), 0, 0.06, -0.03, head, 0.95, 0.6, 0.9); // reddish hair
  for (const sx of [-1, 1]) { const a = capsule(0.04, 0.24, Wr, g); a.position.set(sx * 0.02, 0.28, 0.1); a.rotation.z = sx * 1.1; }
  const fungus = []; { const r = rng(44); for (let i = 0; i < 40; i++) { const f = blob(0.02 + r() * 0.025, clay([0x5a8a3a, 0x7aa04a, 0x3f6a2e][i % 3], { bump: 2 }), (r() - 0.5) * 0.25, -0.4 + r() * 1.05, 0.09 + r() * 0.02, g, 1, 1, 0.5); f.visible = false; fungus.push(f); } }
  return { g, head, fungus }; }

// ---------- soldier (French Republican Guard) ----------
function guard(parent) { const p = person({ shirt: 0x1f2a55, pants: 0x1a1a22, skin: 0xf0c8a8, hair: 0x3a2a1a, mustache: true });
  const h = new THREE.Group(); h.position.set(0, 0.17, -0.02); p.head.add(h); blob(0.2, clay(0xd0d4da, { rough: 0.3 }), 0, 0.05, 0, h, 1, 0.75, 1.05);
  mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.12, 10), clay(0xd9a52a, { rough: 0.3 }), 0, 0.2, 0, h); blob(0.08, clay(0xb3261e), 0, 0.27, -0.04, h, 0.7, 1.6, 0.7); const tail = blob(0.06, clay(0x1a1a1a), 0, 0.0, -0.2, h, 0.6, 2.2, 0.5);
  blob(0.1, clay(0xf2f2f2), 0, 0.58, 0.05, p.g, 1.75, 0.28, 1.4); mesh(roundedBox(0.04, 0.4, 0.02, 0.01), clay(0xf2f2f2), 0.08, 0.62, 0.15, p.g).rotation.z = 0.5;
  parent.add(p.g); return p; }

// =============== AIRPORT (Le Bourget 1976) ===============
const air = new THREE.Scene();
lights(air, { sky: 0xdfe8f2, ground: 0x6a6a6a, key: 0xfff2dc, keyI: 2.6, pos: [3, 7, 5], fill: 1.1 });
backdrop(air, '#8ab4d8', '#e8eef2', -16, 90, 40); air.fog = new THREE.Fog(0xdde6ee, 10, 30);
ground(air, 0x8a8c8e, 0.5);
for (let i = -6; i <= 6; i++) mesh(roundedBox(0.6, 0.01, 0.08, 0.004), clay(0xf2f2e8, { bump: 0.2 }), i * 1.4, 0.005, 2.2, air);
mesh(roundedBox(0.9, 0.02, 6, 0.01), clay(0xb3261e, { bump: 0.5 }), 0, 0.012, -0.5, air); // red carpet
const jet = new THREE.Group(); jet.position.set(0, 0, -4.2); jet.rotation.y = -0.35; air.add(jet);
{ const b = capsule(0.55, 4.2, clay(0x7d877d), jet); b.rotation.z = Math.PI / 2; b.position.y = 1.0;
  mesh(roundedBox(1.0, 0.1, 6.5, 0.05), clay(0x6d776d), 0.3, 1.25, 0, jet); mesh(roundedBox(0.9, 1.2, 0.1, 0.04), clay(0x6d776d), -2.2, 1.9, 0, jet);
  for (const z of [-1.6, 1.6]) { const e = capsule(0.18, 0.5, clay(0x5d675d), jet); e.rotation.z = Math.PI / 2; e.position.set(0.4, 0.95, z); }
  for (let i = 0; i < 3; i++) blob(0.12, clay(0x2a2a2a), -0.8 + i * 1.4, 0.15, 0.25 * (i - 1), jet); }
const tricolor = []; for (const x of [-1.6, 1.6]) { mesh(new THREE.CylinderGeometry(0.02, 0.02, 2.6, 8), clay(0xb8b8b8), x, 1.3, -1.2, air); const fl = new THREE.Group(); fl.position.set(x + 0.32, 2.3, -1.2); air.add(fl);
  [0x1f3f9a, 0xf4f4f4, 0xd0261e].forEach((c, i) => mesh(roundedBox(0.2, 0.42, 0.02, 0.005), clay(c, { bump: 0.3 }), -0.2 + i * 0.2, 0, 0, fl)); tricolor.push(fl); }
const airCoffin = ramCoffin(air); airCoffin.position.set(0, 0.45, 0.35); airCoffin.rotation.set(-Math.PI / 2 + 0.25, 0, 0);
const bier = mesh(roundedBox(0.7, 0.3, 1.4, 0.04), clay(0x2a2a30), 0, 0.15, 0.3, air);
const guards = []; for (let i = 0; i < 8; i++) { const side = i < 4 ? -1 : 1, j = i % 4; const p = guard(air); p.g.position.set(side * 0.9, 0, 1.3 - j * 0.7); p.g.rotation.y = -side * Math.PI / 2; guards.push(p); }

// =============== OFFICE (confession) ===============
const office = new THREE.Scene();
lights(office, { sky: 0xfff0d8, ground: 0x6a5040, key: 0xffe2b8, keyI: 1.9, pos: [2, 5, 4], fill: 0.75 });
mesh(roundedBox(10, 0.4, 10, 0.15), clay(0x6a4a30, { bump: 0.4 }), 0, -0.335, 0, office);
mesh(roundedBox(8, 4, 0.15, 0.06), clay(0xd8c8a0, { bump: 0.3 }), 0, 1.6, -1.2, office);
mesh(roundedBox(1.5, 0.08, 0.7, 0.03), clay(0x5a3a22), 0, 0.72, -0.2, office); mesh(roundedBox(1.4, 0.68, 0.6, 0.04), clay(0x6a4a2e), 0, 0.34, -0.25, office);
const pen = capsule(0.01, 0.12, clay(0x1a1a1a), office); const notes = paper(0.26, 0.34, 6); notes.rotation.x = -Math.PI / 2 + 0.1; notes.position.set(0.15, 0.77, -0.15); office.add(notes);
const off1 = person(OFFICIAL); off1.g.position.set(0.25, 0.15, -0.65); office.add(off1.g);
const bro = person(BRO1); bro.g.position.set(-0.45, 0, 0.35); bro.g.rotation.y = 0.6; office.add(bro.g);
const sweatB = blob(0.018, clay(0xbfe6ff, { rough: 0.2, bump: 0.1 }), -0.16, 1.12, 0.15, bro.g, 0.8, 1.3, 0.8);

// =============== SHAFT (officials descend) ===============
const shaftS = new THREE.Scene();
lights(shaftS, { sky: 0xffe0b0, ground: 0x302018, key: 0xfff0d0, keyI: 1.6, pos: [0.3, 12, 0.3], fill: 0.35 });
for (let y = 0; y < 8; y += 1) for (const [x, z, ry] of [[0, -0.8, 0], [0, 0.8, Math.PI], [0.8, 0, -Math.PI / 2], [-0.8, 0, Math.PI / 2]]) { const w = mesh(roundedBox(1.65, 1.02, 0.25, 0.08), clay([0x8a6440, 0x7a5636, 0x94704a][(y + Math.round(x * 3)) % 3], { bump: 1.2 }), x, y + 0.5, z, shaftS); w.rotation.y = ry; }
mesh(new THREE.CylinderGeometry(0.018, 0.018, 9, 8), clay(0xc8a878, { bump: 2 }), 0.0, 4.5, 0.15, shaftS);
const climber = person(OFFICIAL); shaftS.add(climber.g);
const lampS = new THREE.PointLight(0xffb060, 3, 4, 1.4); shaftS.add(lampS);

// =============== CARRY OUT (Luxor) ===============
const carriers = [0, 1, 2, 3, 4, 5].map((i) => { const p = person(WORKER(i)); luxor.add(p.g); return p; });
const carried = [0, 1, 2].map((i) => { const c = coffin(luxor, 0, -9, 0, 0, Math.PI / 2, i, 0.85); return c; });
const pile = []; for (let i = 0; i < 12; i++) { const c = coffin(luxor, 0, -9, 0, -Math.PI / 2, 0, i, 0.75); pile.push(c); }
const off2 = person(OFFICIAL); luxor.add(off2.g);

// =============== NILE (steamer, villagers) ===============
const nile = new THREE.Scene();
lights(nile, { sky: 0xffe0b8, ground: 0x7a6040, key: 0xffcf98, keyI: 3.0, pos: [5, 4, 4], fill: 0.95 });
backdrop(nile, '#f0a070', '#ffe0b0', -16, 90, 40); nile.fog = new THREE.Fog(0xf0c8a0, 8, 26);
mesh(roundedBox(60, 0.3, 60, 0.1), clay(0x3a7aa8, { rough: 0.35, bump: 0.4 }), 0, -0.25, 0, nile);
for (const sz of [-1, 1]) { mesh(roundedBox(60, 0.5, 4, 0.2), clay(0xc8a46a, { bump: 0.7 }), 0, -0.05, sz * 4.2, nile); for (let i = 0; i < 12; i++) { const r = rng(i * 7 + (sz > 0 ? 3 : 9)); palm(nile, -10 + i * 1.8 + r() * 0.8, sz * (4.6 + r() * 1.2), 3.0 + r(), 0.75, false); } }
const ripples = []; { const r = rng(17); for (let i = 0; i < 80; i++) { const w = blob(0.2, clay(0x5aa0c8, { rough: 0.3 }), (r() - 0.5) * 16, -0.08, (r() - 0.5) * 5, nile, 1.6, 0.12, 0.4); w.castShadow = false; ripples.push({ w, ph: r() * 6 }); } }
const steamer = new THREE.Group(); nile.add(steamer);
{ mesh(roundedBox(3.2, 0.35, 0.9, 0.12), clay(0xf0ece0), 0, 0.12, 0, steamer); mesh(roundedBox(3.0, 0.06, 0.85, 0.02), clay(0x8a6a44), 0, 0.31, 0, steamer);
  mesh(roundedBox(1.0, 0.45, 0.7, 0.06), clay(0xe8e0cc), -0.6, 0.55, 0, steamer); mesh(roundedBox(1.2, 0.04, 0.85, 0.02), clay(0x8a3a2a), -0.6, 0.8, 0, steamer);
  const st = mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.8, 16), clay(0x2a2a2a), -0.5, 1.15, 0, steamer); mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.08, 16), clay(0xb3261e), -0.5, 1.5, 0, steamer);
  const wheel = new THREE.Group(); wheel.position.set(1.5, 0.25, 0); steamer.add(wheel); steamer.userData.wheel = wheel; mesh(new THREE.TorusGeometry(0.32, 0.03, 8, 24), clay(0x8a3a2a), 0, 0, 0, wheel); for (let i = 0; i < 8; i++) { const sp = mesh(roundedBox(0.05, 0.6, 0.3, 0.01), clay(0x6a4a2e), 0, 0, 0, wheel); sp.rotation.z = i * Math.PI / 4; }
  for (let i = 0; i < 4; i++) coffin(steamer, 0.1 + i * 0.32, 0.45, (i % 2 - 0.5) * 0.3, -Math.PI / 2, 0, i, 0.6); }
const smoke = []; for (let i = 0; i < 14; i++) { const m = blob(0.12, clay(0x9a9a9a, { opacity: 0.45, bump: 0.3 }), 0, 0, 0, nile); m.castShadow = false; smoke.push({ m, ph: i / 14 }); }
const mourners = [0, 1, 2, 3, 4, 5, 6].map((i) => { const p = person(i % 2 ? WOMAN(i) : WORKER(i)); nile.add(p.g); return p; });
const dust = []; { for (let i = 0; i < 30; i++) { const m = blob(0.02, clay(0xc8a46a, { opacity: 0.7, bump: 0.2 }), 0, -9, 0, nile); m.castShadow = false; dust.push(m); } }

// =============== MUSEUM CASE (fungus) ===============
const museum = new THREE.Scene();
lights(museum, { sky: 0xe8f0e0, ground: 0x404a40, key: 0xe6f2d8, keyI: 1.5, pos: [1, 5, 3], fill: 0.6 });
mesh(roundedBox(10, 0.4, 10, 0.15), clay(0x5a5a52, { bump: 0.3, rough: 0.5 }), 0, -0.335, 0, museum);
mesh(roundedBox(8, 4, 0.15, 0.06), clay(0x6a7068, { bump: 0.3 }), 0, 1.6, -1.2, museum);
mesh(roundedBox(1.4, 0.5, 0.7, 0.04), clay(0x3a3a3a), 0, 0.25, 0, museum);
const glass = mesh(roundedBox(1.35, 0.5, 0.65, 0.02), new THREE.MeshStandardMaterial({ color: 0xcfe8ff, transparent: true, opacity: 0.16, roughness: 0.05, depthWrite: false }), 0, 0.76, 0, museum); glass.castShadow = false;
const mumWrap = new THREE.Group(); mumWrap.position.set(0, 0.62, 0); mumWrap.rotation.y = Math.PI / 2; museum.add(mumWrap); const mum = mummy(mumWrap); mum.g.rotation.set(-Math.PI / 2, 0, 0);
const museLight = new THREE.PointLight(0xd8f0c0, 3, 3, 1.4); museLight.position.set(0, 1.5, 0.5); museum.add(museLight);

// =============== SKY (flight) ===============
const sky = new THREE.Scene();
lights(sky, { sky: 0xdfeaff, ground: 0xa0b0c8, key: 0xfff4e0, keyI: 2.4, pos: [3, 6, 5], fill: 1.2 });
const skyBd = backdrop(sky, '#4f90d8', '#cfe6f8', -20, 120, 60); skyBd.position.y = 8;
const clouds = []; { const r = rng(5); for (let i = 0; i < 40; i++) { const c = new THREE.Group(); sky.add(c); for (let j = 0; j < 5; j++) blob(0.5 + r() * 0.5, clay(0xffffff, { bump: 0.4 }), (j - 2) * 0.55, r() * 0.3, r() * 0.3, c, 1.2, 0.7, 1); c.position.set((r() - 0.5) * 30, -1.8 + r() * 3.2, -3 - r() * 12); clouds.push({ c, sp: 0.6 + r() * 0.6, x0: c.position.x }); } }
const jet2 = new THREE.Group(); sky.add(jet2);
{ const b = capsule(0.45, 3.4, clay(0x7d877d), jet2); b.rotation.z = Math.PI / 2; mesh(roundedBox(0.8, 0.08, 5.2, 0.04), clay(0x6d776d), 0.3, 0.2, 0, jet2); mesh(roundedBox(0.7, 1.0, 0.08, 0.03), clay(0x6d776d), -1.8, 0.75, 0, jet2);
  for (const z of [-1.3, 1.3]) { const e = capsule(0.15, 0.4, clay(0x5d675d), jet2); e.rotation.z = Math.PI / 2; e.position.set(0.4, -0.05, z); }
  for (let i = 0; i < 8; i++) blob(0.06, clay(0x2a3a5a, { rough: 0.2 }), -1.2 + i * 0.32, 0.18, 0.43, jet2, 1, 0.8, 0.4); }
const eiffel = new THREE.Group(); eiffel.position.set(4, -6, -14); sky.add(eiffel);
{ const M = clay(0x6a5a4a, { bump: 0.8 }); for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const l = mesh(new THREE.CylinderGeometry(0.15, 0.3, 3.2, 8), M, x * 0.9, 1.5, z * 0.9, eiffel); l.rotation.set(-z * 0.3, 0, x * 0.3); }
  mesh(roundedBox(2.4, 0.2, 2.4, 0.05), M, 0, 3.0, 0, eiffel); mesh(new THREE.CylinderGeometry(0.15, 0.55, 3.2, 8), M, 0, 4.6, 0, eiffel); mesh(roundedBox(1.0, 0.15, 1.0, 0.04), M, 0, 6.2, 0, eiffel); mesh(new THREE.CylinderGeometry(0.03, 0.15, 2.4, 8), M, 0, 7.5, 0, eiffel); }

// =============== PASSPORT ===============
const pass = new THREE.Scene();
lights(pass, { sky: 0xfff0d8, ground: 0x5a4030, key: 0xffe8c8, keyI: 2.2, pos: [1, 5, 3], fill: 0.8 });
mesh(roundedBox(10, 0.4, 10, 0.15), clay(0x6a4a2e, { bump: 0.5 }), 0, -0.335, 0, pass);
const book = new THREE.Group(); book.position.set(0, 0.03, 0); pass.add(book);
const cover = new THREE.Group(); book.add(cover); mesh(roundedBox(0.7, 0.03, 1.0, 0.02), clay(0x1f5a3a, { bump: 0.6 }), -0.35, 0, 0, cover);
mesh(new THREE.CircleGeometry(0.12, 24), new THREE.MeshStandardMaterial({ color: 0xd9a52a, roughness: 0.3 }), -0.35, 0.017, -0.05, cover).rotation.x = -Math.PI / 2;
const pageMat = texMat((g, w, h) => { g.fillStyle = '#efe6cf'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(120,150,120,0.25)'; for (let y = 0; y < h; y += 14) { g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(w * 0.3, y + 8, w * 0.7, y - 8, w, y); g.stroke(); }
  g.fillStyle = '#c8b48a'; g.fillRect(30, 60, 150, 190); g.fillStyle = '#8a6a4a'; g.beginPath(); g.ellipse(105, 140, 42, 54, 0, 0, 7); g.fill(); g.fillStyle = '#b06a3a'; g.beginPath(); g.ellipse(105, 100, 42, 22, 0, 0, 7); g.fill();
  g.fillStyle = '#3a3026'; for (const y of [80, 130, 180, 230]) g.fillRect(210, y, 240, 12);
  g.direction = 'rtl'; g.textAlign = 'right'; g.font = 'bold 60px sans-serif'; g.fillText('مَلِك', 470, 335); g.font = 'bold 40px sans-serif'; g.fillText('(الله يرحمه)', 470, 395); }, 512, 512, { rough: 0.8 });
const page = mesh(roundedBox(0.7, 0.012, 1.0, 0.01), clay(0xefe6cf, { bump: 0.2 }), 0.35, 0.0, 0, book); const pageTop = mesh(new THREE.PlaneGeometry(0.66, 0.96), pageMat, 0.35, 0.02, 0, book); pageTop.rotation.x = -Math.PI / 2; pageTop.castShadow = false;
const stamp = new THREE.Group(); pass.add(stamp); mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.08, 20), clay(0x2a2a2a), 0, 0.04, 0, stamp); capsule(0.04, 0.18, clay(0x8a5a2a), stamp).position.y = 0.2; blob(0.06, clay(0x8a5a2a), 0, 0.36, 0, stamp);
const ink = mesh(new THREE.CircleGeometry(0.12, 24), new THREE.MeshStandardMaterial({ color: 0xb3261e, transparent: true, opacity: 0, roughness: 0.6 }), 0.16, 0.025, 0.36, pass); ink.rotation.x = -Math.PI / 2; ink.castShadow = false;

// =============== SHOTS ===============
const SH = [
  { t: [0.0, 2.38], sc: air, id: 'hookc', cam: [[0.35, 1.15, 1.6], [0.25, 1.0, 1.3]], look: [[0, 0.55, 0.45], [0, 0.55, 0.45]], fov: 32 },
  { t: [2.38, 5.60], sc: air, id: 'salute', cam: [[0.0, 1.5, 4.6], [0.0, 1.4, 3.9]], look: [[0, 0.8, -0.2], [0, 0.8, -0.2]], fov: 38 },
  { t: [5.60, 7.00], sc: luxor, id: 'y1881', cam: [[0.6, 3.4, 8.0], [0.3, 3.1, 7.2]], look: [[0, 1.2, -3], [0, 1.15, -3]], fov: 36 },
  { t: [7.00, 9.57], sc: office, id: 'confess', cam: [[-0.1, 1.2, 2.4], [-0.05, 1.15, 2.0]], look: [[-0.1, 0.95, -0.1], [-0.1, 0.95, -0.1]], fov: 34 },
  { t: [9.57, 11.83], sc: shaftS, id: 'climb', cam: [[0.05, 6.8, 0.6], [0.05, 5.5, 0.55]], look: [[0, 3, 0.1], [0, 2.2, 0.1]], fov: 50 },
  { t: [11.83, 15.62], sc: luxor, id: 'carry', cam: [[2.4, 1.8, 4.4], [2.0, 1.7, 3.9]], look: [[-0.8, 0.7, 0.6], [-0.9, 0.7, 0.6]], fov: 38 },
  { t: [15.62, 20.21], sc: nile, id: 'boat', cam: [[-2.8, 1.5, 3.0], [1.2, 1.4, 2.8]], look: [[-2.2, 0.5, -0.6], [1.4, 0.5, -0.6]], fov: 36 },
  { t: [20.21, 22.47], sc: nile, id: 'mourn', cam: [[0.3, 1.3, -0.9], [0.2, 1.25, -1.2]], look: [[0, 1.0, -3.8], [0, 1.0, -3.8]], fov: 40 },
  { t: [22.47, 25.09], sc: museum, id: 'ramses', cam: [[-0.5, 1.25, 0.7], [-0.5, 1.12, 0.5]], look: [[-0.58, 0.68, 0.0], [-0.58, 0.68, 0.0]], fov: 32 },
  { t: [25.09, 28.11], sc: museum, id: 'rot', cam: [[0.9, 1.4, 1.8], [0.7, 1.3, 1.5]], look: [[0, 0.65, 0], [0, 0.65, 0]], fov: 34 },
  { t: [28.11, 29.37], sc: museum, id: 'fungus', cam: [[0.08, 1.0, 0.45], [0.06, 0.95, 0.35]], look: [[0.0, 0.62, 0.0], [0.0, 0.62, 0.0]], fov: 30, punch: 0.2 },
  { t: [29.37, 33.34], sc: sky, id: 'fly', cam: [[5.0, 1.2, 7.5], [-2.0, 1.0, 7.0]], look: [[0, 0, 0], [0, -0.6, -3]], fov: 40 },
  { t: [33.34, 36.27], sc: air, id: 'salute2', cam: [[0.0, 1.1, 3.2], [0.0, 1.05, 2.7]], look: [[0, 0.85, 0.4], [0, 0.85, 0.4]], fov: 36 },
  { t: [36.27, 38.73], sc: pass, id: 'open', cam: [[0.0, 1.6, 0.9], [0.0, 1.45, 0.7]], look: [[0, 0, 0], [0.05, 0, 0]], fov: 34 },
  { t: [38.73, 41.75], sc: pass, id: 'stampit', cam: [[0.38, 1.5, 0.75], [0.38, 1.4, 0.65]], look: [[0.38, 0, 0.12], [0.38, 0, 0.15]], fov: 34 },
  { t: [41.75, 44.01], sc: luxor, id: 'goatend', cam: [[0.9, 0.8, 2.0], [0.7, 0.75, 1.7]], look: [[0, 0.45, 0.4], [0, 0.45, 0.4]], fov: 32 },
];

const MAP = [["goatend", 4.79, 6.1], ["y1881", 42.6, 43.6], ["confess", 43.6, 46.26], ["climb", 46.26, 48.0], ["carry", 48.0, 50.98], ["boat", 50.98, 53.3], ["mourn", 53.3, 56.08], ["ramses", 56.08, 57.9], ["rot", 57.9, 60.6], ["fungus", 60.6, 62.7], ["fly", 62.7, 66.9], ["salute", 66.9, 69.3], ["salute2", 69.3, 71.9], ["open", 71.9, 73.85], ["stampit", 73.85, 76.6], ["goatend", 76.6, 78.93]];
const SH2 = MAP.map(([id, a, b]) => ({ ...SH.find((s) => s.id === id), t: [a, b] }));
window.draw = (k) => {
  const t = k / FPS; const S = SH2.find((s) => t >= s.t[0] && t < s.t[1]); if (!S) return true;
  const q = (t - S.t[0]) / (S.t[1] - S.t[0]), u = ease(q), s = t - S.t[0];
  swaying.forEach((l) => { l.lean.rotation.x = l.base + Math.sin(t * 1.6 + l.ph) * l.amp; });
  let C = lerp3(S.cam[0], S.cam[1], u), L = lerp3(S.look[0], S.look[1], u), fov = S.fov, shake = 0;

  if (S.sc === air) {
    tricolor.forEach((f, i) => f.children.forEach((c, j) => (c.rotation.y = Math.sin(t * 4 + j + i) * 0.3)));
    guards.forEach((p, i) => { poseReset(p); const salute = S.id !== 'hookc' && (s > 0.4 + (i % 4) * 0.12); p.arms[1].rotation.set(salute ? -0.35 : 0, 0, salute ? 2.35 : 0.05); look(p, 0, 0); browDown(p, 0.4); blink(p, k, i + 3); boil(p.g, k, 0.003, i); });
  }
  if (S.sc === luxor) {
    luxorNight(S.id === 'y1881' ? 0.15 : 0); poseReset(ahmed); ahmed.g.position.set(0, -9, 0); goat.g.visible = false; glowP.material.opacity = 0;
    carriers.forEach((p) => p.g.position.set(0, -9, 0)); carried.forEach((c) => c.position.set(0, -9, 0)); pile.forEach((c) => c.position.set(0, -9, 0)); off2.g.position.set(0, -9, 0);
    if (S.id === 'carry') {
      for (let j = 0; j < 3; j++) { const ph = ((q * 1.6 + j / 3) % 1), x = lerp(0.0, -2.2, ph), z = lerp(0.1, 1.2, ph);
        for (const e of [0, 1]) { const p = carriers[j * 2 + e]; poseReset(p); p.g.position.set(x + (e ? 0.55 : 0), 0, z); p.g.rotation.y = -Math.PI / 2 - 0.4; walk(p, t + j, 7); p.arms.forEach((a) => a.rotation.set(0, 0, (a === p.arms[0] ? -1 : 1) * 2.9)); }
        carried[j].position.set(x + 0.27, 1.32, z); carried[j].rotation.set(0, -0.4, Math.PI / 2); }
      const n = Math.floor(lerp(2, pile.length, q)); pile.forEach((c, i) => { if (i < n) c.position.set(-2.8 + (i % 4) * 0.4, 0.12 + Math.floor(i / 4) * 0.22, 1.6 + (i % 2) * 0.1); });
      poseReset(off2); off2.g.position.set(0.7, 0, 0.6); off2.g.rotation.y = -1.0; off2.arms[1].rotation.set(-0.3, 0, 1.2 + Math.sin(t * 4) * 0.4); talkMouth(off2, t, true); look(off2, -0.6, 0);
    }
    if (S.id === 'goatend') { goat.g.visible = true; goat.g.position.set(0, 0, 0.45); goat.g.rotation.set(0, 0.6, 0); goat.g.scale.setScalar(1); goatHop(goat, t, 0, false); goat.head.rotation.x = Math.sin(t * 8) * 0.06 - 0.1; goat.neck.rotation.x = s > 1.0 && s < 1.6 ? -0.4 : 0;
      goat.ears.forEach((e, i) => (e.rotation.z = (i ? -1 : 1) * (0.3 + Math.sin(t * 3) * 0.25))); luxorNight(0.25); }
    boil(goat.g, k, 0.004, 1);
  }
  if (S.sc === office) {
    poseReset(off1); poseReset(bro); off1.g.position.set(0.25, 0.15, -0.65); bro.g.position.set(-0.45, 0, 0.35); bro.g.rotation.y = 0.6;
    talkMouth(bro, t, s > 0.5); bro.arms[0].rotation.set(-0.6, 0, -0.7 + Math.sin(t * 5) * 0.3); bro.arms[1].rotation.set(-0.8, 0, 0.6); browDown(bro, -0.2); look(bro, 0.7, 0); sweatB.position.y = 1.12 - ((s * 0.15) % 0.15);
    off1.arms[1].rotation.set(-1.3, 0, -0.2); look(off1, -0.7, -0.2); browDown(off1, 0.5); off1.head.rotation.x = 0.1; const hw = new THREE.Vector3(); off1.arms[1].userData.hand.getWorldPosition(hw); pen.position.set(hw.x, hw.y - 0.06, hw.z + 0.03); pen.rotation.set(0.4, 0, 0.3 + Math.sin(t * 14) * 0.2);
    blink(off1, k, 2); blink(bro, k, 5); boil(bro.g, k, 0.004, 1);
  }
  if (S.sc === shaftS) { poseReset(climber); const y = lerp(5.6, 2.6, q); climber.g.position.set(0.0, y, 0.25); climber.g.rotation.y = Math.PI; climber.arms.forEach((a, i) => a.rotation.set(-2.9, 0, (i ? 1 : -1) * 0.15 + Math.sin(t * 6 + i * 3) * 0.12)); climber.legs.forEach((l, i) => (l.rotation.x = Math.sin(t * 6 + i * 3) * 0.4));
    lampS.position.set(0.1, y + 0.3, 0.4); look(climber, 0, -1); }
  if (S.sc === nile) {
    ripples.forEach((r) => { r.w.position.y = -0.08 + Math.sin(t * 2 + r.ph) * 0.02; });
    steamer.position.set(lerp(-3.5, 2.2, (S.id === 'boat' ? q : 0.5)), Math.sin(t * 2) * 0.02, 0.2); steamer.rotation.z = Math.sin(t * 1.5) * 0.015; steamer.userData.wheel.rotation.z = -t * 4;
    smoke.forEach((p, i) => { const z = (s * 0.5 + p.ph) % 1; p.m.position.set(steamer.position.x - 0.5 - z * 1.2, 1.55 + z * 1.4, 0.2 + Math.sin(i) * 0.1); p.m.scale.setScalar(0.08 + z * 0.3); });
    mourners.forEach((p, i) => { poseReset(p); p.g.position.set(-1.2 + i * 0.4, 0.2, -3.6 - (i % 2) * 0.25); p.g.rotation.y = 0; const wail = Math.abs(Math.sin(t * 5 + i)); p.arms[0].rotation.set(0, 0, -(2.2 + wail * 0.6)); p.arms[1].rotation.set(0, 0, 2.2 + wail * 0.6); mouthShape(p, 1.2, 1.2 + wail); browDown(p, -0.5); look(p, 0, 0.4); p.head.rotation.x = -0.25 - wail * 0.1; blink(p, k, i); boil(p.g, k, 0.004, i); });
    dust.forEach((d, i) => { const p = mourners[i % mourners.length]; const z = ((s * 0.8 + i * 0.37) % 1); d.position.set(p.g.position.x + Math.sin(i) * 0.15, 1.5 - z * 1.2, p.g.position.z - 0.05); d.visible = S.id === 'mourn'; });
  }
  if (S.sc === museum) { const n = S.id === 'ramses' ? 0 : Math.floor(lerp(S.id === 'rot' ? 3 : 25, S.id === 'rot' ? 25 : mum.fungus.length, q)); mum.fungus.forEach((f, i) => (f.visible = i < n)); museLight.intensity = S.id === 'ramses' ? 3 : 2.2; }
  if (S.sc === sky) { clouds.forEach((c) => (c.c.position.x = c.x0 - t * c.sp * 1.5)); jet2.position.set(lerp(-1.0, 1.0, q), Math.sin(t * 1.2) * 0.05, 0); jet2.rotation.set(0.02, Math.PI + 0.55, Math.sin(t) * 0.03); eiffel.position.y = lerp(-9, -5, ease((q - 0.4) / 0.6)); }
  if (S.sc === pass) {
    const op = S.id === 'open' ? ease(q * 1.3) : 1; cover.rotation.z = lerp(Math.PI, 0, op) * 0.98; cover.position.y = Math.sin(op * Math.PI) * 0.15;
    if (S.id === 'stampit') { const d = s - 1.75; const y = d < 0 ? lerp(0.9, 0.5, ease(s / 1.5)) : (d < 0.12 ? 0.5 - d / 0.12 * 0.48 : 0.02 + Math.min(0.5, (d - 0.3) * 1.5) * (d > 0.3 ? 1 : 0)); stamp.position.set(0.16, y, 0.36); stamp.visible = true;
      ink.material.opacity = d > 0.1 ? 0.75 : 0; if (d > 0.08 && d < 0.35) shake = 0.012; } else { stamp.visible = false; ink.material.opacity = 0; }
  }

  if (S.punch) { const p = Math.min(1, s / 0.25); fov = lerp(S.fov + 14, S.fov, ease(p)); }
  if (shake) { const o = shakeOf(k, shake); C = [C[0] + o[0], C[1] + o[1], C[2]]; }
  cam.position.set(...C); cam.lookAt(...L); cam.fov = fov; cam.updateProjectionMatrix();
  renderer.render(S.sc, cam);
  return true;
};
window.ready = true;
