const FOVK = 1.7;
// The Pig That Almost Started a War — San Juan Island 1859 (claymation, 12 fps). window.draw(k), t = k / 12.
import { THREE, rng, ease, lerp, lerp3, clay, mesh, roundedBox, blob, capsule, person, look, browDown, lidsDown, mouthShape, blink, talkMouth, rifle, lights, backdrop, boil } from './clay_lib.js';

const W = 1080, H = 1920, FPS = 12;
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H); renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.4;
document.body.appendChild(renderer.domElement);
const cam = new THREE.PerspectiveCamera(40, W / H, 0.05, 200);

// ---------- helpers ----------
const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
const shakeOf = (k, a) => { const r = rng(Math.floor(k) * 97 + 3); return [(r() - 0.5) * a, (r() - 0.5) * a, 0]; };
function poseReset(p) { p.g.rotation.set(0, 0, 0); p.head.rotation.set(0, 0, 0); p.arms.forEach((a) => a.rotation.set(0, 0, 0)); p.legs.forEach((l) => l.rotation.set(0, 0, 0)); look(p, 0, 0); browDown(p, 0); lidsDown(p, 0); mouthShape(p, 1.1, 0.6); if (p.hem) p.hem.rotation.set(0, 0, 0); }
function walk(p, t, sp = 9, amp = 0.5) { const s = Math.sin(t * sp); p.legs[0].rotation.x = s * amp; p.legs[1].rotation.x = -s * amp; p.arms[0].rotation.x = -s * amp * 0.8; p.arms[1].rotation.x = s * amp * 0.8; p.g.position.y += Math.abs(Math.cos(t * sp)) * 0.03; }
const away = (o) => o.position.set(0, -80, 0);
const handPos = (p, i = 1) => { const v = new THREE.Vector3(); p.arms[i].userData.hand.getWorldPosition(v); return v; };

// ================= ISLAND SCENE =================
const S = new THREE.Scene(); S.background = new THREE.Color(0x9fd0ec); S.fog = new THREE.Fog(0xbfe0f0, 30, 90);
const L = lights(S, { sky: 0xeaf6ff, ground: 0x6a8a4a, key: 0xfff2dc, keyI: 2.6, pos: [8, 14, 10], fill: 1.35 });
L.key.shadow.camera.left = -22; L.key.shadow.camera.right = 22; L.key.shadow.camera.top = 22; L.key.shadow.camera.bottom = -22; L.key.shadow.camera.far = 80; L.key.shadow.mapSize.set(4096, 4096);
const RIM = new THREE.DirectionalLight(0xffd9a0, 1.2); RIM.position.set(-10, 8, -16); S.add(RIM);
backdrop(S, '#7fc0e8', '#d8eef8', -60, 200, 60);
const sea = mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ color: 0x1f7a8c, roughness: 0.3, metalness: 0.05, bumpMap: clay(0xffffff).bumpMap, bumpScale: 0.6 }), 0, -0.25, 0, S); sea.rotation.x = -Math.PI / 2; sea.castShadow = false;
mesh(new THREE.CylinderGeometry(17.5, 18.5, 0.6, 64), clay(0xe6cf98, { bump: 0.6 }), 0, -0.5, 0, S);
mesh(new THREE.CylinderGeometry(15.5, 16.5, 0.7, 64), clay(0x6aa84a, { bump: 0.8 }), 0, -0.35, 0, S);
{ const r = rng(4); for (let i = 0; i < 70; i++) { const a = r() * Math.PI * 2, d = 9.5 + r() * 5.5; const x = Math.cos(a) * d, z = Math.sin(a) * d; if (z > 2.5 || (x < -3 && z < -3 && z > -11)) continue; const tr = new THREE.Group(); tr.position.set(x, 0, z); S.add(tr); mesh(new THREE.CylinderGeometry(0.1, 0.16, 1.4, 10), clay(0x6a4a2e), 0, 0.7, 0, tr); for (let j = 0; j < 3; j++) blob(0.75 - j * 0.18, clay([0x2f6a3a, 0x3a7a42, 0x2a5e34][j]), 0, 1.4 + j * 0.55, 0, tr, 1, 1.2, 1); } }
{ const r = rng(6); for (let i = 0; i < 40; i++) blob(0.08 + r() * 0.06, clay([0xf2e6a0, 0xf0a0b0, 0xffffff][i % 3], { bump: 0.2 }), (r() - 0.5) * 18, 0.0, (r() - 0.5) * 18, S, 1, 0.6, 1); }

// flags
const usFlagT = canvasTex(256, 160, (g, w, h) => { for (let i = 0; i < 13; i++) { g.fillStyle = i % 2 ? '#f4f0e8' : '#b22234'; g.fillRect(0, i * h / 13, w, h / 13 + 1); } g.fillStyle = '#2b3d7a'; g.fillRect(0, 0, w * 0.42, h * 0.54); g.fillStyle = '#f4f0e8'; for (let y = 0; y < 5; y++) for (let x = 0; x < 6; x++) { g.beginPath(); g.arc(10 + x * 17, 9 + y * 16, 3.2, 0, 7); g.fill(); } });
const ukFlagT = canvasTex(256, 160, (g, w, h) => { g.fillStyle = '#1f3a7a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#f4f0e8'; g.lineWidth = 30; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, h); g.moveTo(w, 0); g.lineTo(0, h); g.stroke(); g.strokeStyle = '#c8102e'; g.lineWidth = 10; g.stroke(); g.fillStyle = '#f4f0e8'; g.fillRect(w / 2 - 26, 0, 52, h); g.fillRect(0, h / 2 - 26, w, 52); g.fillStyle = '#c8102e'; g.fillRect(w / 2 - 16, 0, 32, h); g.fillRect(0, h / 2 - 16, w, 32); });
const flags = [];
function flag(x, z, tex, h = 3.2, sc = 1) { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(sc); S.add(g); mesh(new THREE.CylinderGeometry(0.04, 0.05, h, 10), clay(0xe8e0d0), 0, h / 2, 0, g); blob(0.07, clay(0xd6a83f, { rough: 0.3 }), 0, h + 0.02, 0, g);
  const geo = new THREE.PlaneGeometry(1.2, 0.75, 12, 4); const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.8 })); m.castShadow = true; m.position.set(0.62, h - 0.42, 0); g.add(m);
  const base = geo.attributes.position.array.slice(); flags.push({ g, m, base, ph: x }); return g; }
function waveFlags(t) { flags.forEach((f) => { const a = f.m.geometry.attributes.position; for (let i = 0; i < a.count; i++) { const x = f.base[i * 3]; a.array[i * 3 + 2] = Math.sin(t * 6 + x * 4 + f.ph) * 0.08 * (x + 0.6); } a.needsUpdate = true; }); }
const usFlag = flag(-6.5, -1.5, usFlagT), ukFlag = flag(6.5, -1.5, ukFlagT);

// farm (left)
const FARM = new THREE.Vector3(-4, 0, 3);
const cabinT = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#8a5a34'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 24) { g.fillStyle = y % 48 ? '#7a4e2c' : '#94643c'; g.fillRect(0, y, w, 21); } });
const cabin = new THREE.Group(); cabin.position.set(-6.2, 0, 1.2); S.add(cabin); mesh(roundedBox(2.4, 1.7, 2.0, 0.1), new THREE.MeshStandardMaterial({ map: cabinT, roughness: 0.9, bumpMap: clay(0xffffff).bumpMap, bumpScale: 2 }), 0, 0.85, 0, cabin);
const roofC = mesh(new THREE.ConeGeometry(1.9, 1.0, 4), clay(0x5a3a26), 0, 2.2, 0, cabin); roofC.rotation.y = Math.PI / 4; mesh(roundedBox(0.5, 0.9, 0.06, 0.03), clay(0x4a2e1c), 0.4, 0.45, 1.01, cabin); mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.8, 10), clay(0x7a6a5a), -0.6, 2.4, -0.3, cabin);
const patch = new THREE.Group(); patch.position.copy(FARM); S.add(patch); const potatoes = [];
for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) { const x = -1.0 + c * 0.5, z = -0.6 + r * 0.45; blob(0.2, clay(0x6a4a2e), x, 0.0, z, patch, 1.2, 0.35, 0.9); blob(0.09, clay(0x4f9a3a), x, 0.12, z, patch, 1.2, 0.7, 1.2); blob(0.06, clay(0x5fae44), x + 0.07, 0.17, z + 0.03, patch); }
for (let i = 0; i < 7; i++) potatoes.push(blob(0.07, clay(0xc89a5a), -0.7 + (i % 4) * 0.35, 0.05, 0.95 + Math.floor(i / 4) * 0.2, patch, 1.3, 0.9, 1));
for (let i = 0; i < 9; i++) { const p = mesh(roundedBox(0.08, 0.6, 0.08, 0.03), clay(0x8a6a44), -1.4 + i * 0.36, 0.3, 1.5, patch); } mesh(roundedBox(3.0, 0.06, 0.04, 0.02), clay(0x8a6a44), -0.0, 0.45, 1.5, patch).position.x = 0.04;
// HBC post (right)
const post = new THREE.Group(); post.position.set(6.0, 0, 1.6); S.add(post); mesh(roundedBox(2.6, 1.8, 2.0, 0.1), clay(0xf1ece0), 0, 0.9, 0, post); const rf = mesh(new THREE.ConeGeometry(2.0, 0.9, 4), clay(0xa64b2a), 0, 2.25, 0, post); rf.rotation.y = Math.PI / 4;
for (const x of [-0.7, 0.7]) mesh(roundedBox(0.4, 0.45, 0.05, 0.02), clay(0x1d3138), x, 1.0, 1.01, post); mesh(roundedBox(0.5, 0.9, 0.06, 0.03), clay(0x2a4a3a), 0, 0.45, 1.01, post);

// ---------- the pig ----------
function makePig() { const g = new THREE.Group(); const P = clay(0xf2a6a8), Pd = clay(0xe08a90), Br = clay(0x8a5a3a), Wt = clay(0xf8f4ec, { rough: 0.4, bump: 0.2 }), Bk = clay(0x15100c, { rough: 0.3, bump: 0.1 });
  const body = new THREE.Group(); body.position.y = 0.36; g.add(body); blob(0.3, P, 0, 0, 0, body, 0.95, 0.85, 1.25); blob(0.12, Br, 0.18, 0.12, -0.12, body, 0.9, 0.7, 1.1);
  const head = new THREE.Group(); head.position.set(0, 0.1, 0.38); body.add(head); blob(0.2, P, 0, 0, 0, head, 1, 0.95, 0.95);
  const snout = blob(0.09, Pd, 0, -0.03, 0.18, head, 1.1, 0.85, 0.6); for (const sx of [-1, 1]) blob(0.022, clay(0x7a3a40), sx * 0.035, -0.03, 0.235, head, 1, 1.3, 0.4);
  const eyes = [], lids = []; for (const sx of [-1, 1]) { blob(0.05, Wt, sx * 0.085, 0.07, 0.15, head, 1, 1.1, 0.6); eyes.push(blob(0.025, Bk, sx * 0.085, 0.065, 0.185, head, 1, 1.2, 0.6)); lids.push(blob(0.054, P, sx * 0.085, 0.12, 0.15, head, 1.05, 0.5, 0.62)); const e = blob(0.08, P, sx * 0.14, 0.16, -0.02, head, 0.7, 0.9, 0.3); e.rotation.set(-0.4, 0, sx * 0.5); }
  blob(0.06, Br, -0.085, 0.08, 0.13, head, 1.3, 1.3, 0.4); // brown patch around one eye
  const mouth = blob(0.04, clay(0x7a2a30), 0, -0.11, 0.15, head, 1.3, 0.4, 0.5);
  const chew = blob(0.04, clay(0xc89a5a), 0.04, -0.1, 0.2, head, 1.2, 0.9, 1);
  const legs = []; [[-0.15, 0.2], [0.15, 0.2], [-0.15, -0.2], [0.15, -0.2]].forEach(([x, z]) => { const pv = new THREE.Group(); pv.position.set(x, -0.15, z); body.add(pv); capsule(0.055, 0.1, P, pv).position.y = -0.1; blob(0.05, clay(0x6a4a3a), 0, -0.19, 0.01, pv, 1, 0.6, 1); legs.push(pv); });
  const tail = mesh(new THREE.TorusGeometry(0.05, 0.016, 8, 16, Math.PI * 1.6), P, 0, 0.08, -0.37, body);
  return { g, body, head, eyes, lids, mouth, chew, legs, tail };
}
const pig = makePig(); S.add(pig.g);
function pigPose(p) { p.g.rotation.set(0, 0, 0); p.body.rotation.set(0, 0, 0); p.body.position.y = 0.36; p.head.rotation.set(0, 0, 0); p.legs.forEach((l) => l.rotation.set(0, 0, 0)); p.lids.forEach((l) => (l.position.y = 0.12)); p.eyes.forEach((e, i) => { e.position.x = (i ? 1 : -1) * 0.085; e.position.y = 0.065; }); p.chew.visible = false; p.mouth.scale.set(0.052, 0.016, 0.02); }
const graveG = new THREE.Group(); S.add(graveG); mesh(roundedBox(0.6, 0.75, 0.15, 0.08), clay(0x9aa0a4), 0, 0.37, 0, graveG); blob(0.6, clay(0x6a4a2e), 0, 0.0, 0.55, graveG, 0.75, 0.22, 1.1);
blob(0.16, clay(0xf2a6a8), 0, 0.52, 0.09, graveG, 1, 1, 0.3); for (const sx of [-1, 1]) blob(0.02, clay(0x15100c), sx * 0.05, 0.55, 0.14, graveG); blob(0.05, clay(0xe08a90), 0, 0.49, 0.14, graveG, 1.1, 0.8, 0.5);
{ const r = rng(3); for (let i = 0; i < 9; i++) { const x = (r() - 0.5) * 0.7, z = 0.3 + r() * 0.6; mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.2, 6), clay(0x3f8a3a), x, 0.1, z, graveG); blob(0.045, clay([0xf2e04a, 0xf06a7a, 0xffffff, 0xb07ae0][i % 4], { bump: 0.2 }), x, 0.21, z, graveG); } }
blob(0.08, clay(0xc89a5a), 0.25, 0.08, 0.35, graveG, 1.3, 0.9, 1); graveG.position.set(-2.6, 0, 4.6);

// ---------- people ----------
const strawHat = (p) => { const h = new THREE.Group(); h.position.set(0, 0.17, -0.01); p.head.add(h); const S2 = clay(0xe2c46a); mesh(new THREE.CylinderGeometry(0.36, 0.38, 0.03, 32), S2, 0, 0, 0, h); mesh(new THREE.CylinderGeometry(0.17, 0.2, 0.18, 24), S2, 0, 0.09, 0, h); mesh(new THREE.CylinderGeometry(0.205, 0.205, 0.04, 24), clay(0xa64b2a), 0, 0.03, 0, h); };
const FARMER = person({ shirt: 0xb0383a, pants: 0x3a4a6a, skin: 0xe8b08a, hair: 0x8a5a2a, beard: true, beardColor: 0x8a5a2a }); strawHat(FARMER); S.add(FARMER.g);
const plaid = canvasTex(128, 128, (g) => { g.fillStyle = '#b0383a'; g.fillRect(0, 0, 128, 128); g.fillStyle = 'rgba(30,20,20,0.35)'; for (let i = 0; i < 128; i += 32) { g.fillRect(i, 0, 10, 128); g.fillRect(0, i, 128, 10); } });
FARMER.body.material = new THREE.MeshStandardMaterial({ map: plaid, roughness: 0.9 }); FARMER.arms.forEach((a) => (a.children[0].material = FARMER.body.material));
const gun = rifle(); S.add(gun); gun.scale.setScalar(1.3);
const MGR = person({ shirt: 0x2a4a3a, pants: 0x2a2a30, skin: 0xf0c0a0, hat: 'tophat', mustache: true, hair: 0xb0a090 }); S.add(MGR.g);
const coin = mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.015, 24), clay(0xd6a83f, { rough: 0.3 }), 0, -80, 0, S);
const cuffs = new THREE.Group(); S.add(cuffs); for (const x of [-0.07, 0.07]) mesh(new THREE.TorusGeometry(0.055, 0.014, 8, 20), clay(0xb8c0c4, { rough: 0.3 }), x, 0, 0, cuffs); mesh(roundedBox(0.06, 0.012, 0.012, 0.004), clay(0x8a9094), 0, 0, 0, cuffs);
const flash = blob(0.22, clay(0xfff2a0, { glow: 0xffd040, glowI: 2.5 }), 0, -80, 0, S); const smoke = []; for (let i = 0; i < 6; i++) smoke.push(blob(0.12, clay(0xeeeeee, { glow: 0xffffff, glowI: 0.3 }), 0, -80, 0, S));
const US = (i) => ({ shirt: 0x2f4a7a, pants: 0x3a4a6a, skin: [0xe8b890, 0xd89a70, 0xe0a878, 0xc89060][i % 4], hat: 'kepi', hatColor: 0x1f2f55, hair: 0x3a2a1e, mustache: i % 3 === 0 });
const UK = (i) => ({ shirt: 0xb02a22, pants: 0x2a2a30, skin: [0xf0c0a0, 0xe8b890, 0xf2c8a8][i % 3], hat: 'kepi', hatColor: 0x18181c, hair: 0x6a4a2a, mustache: i % 2 === 0 });
const usSold = [], ukSold = [], usGuns = [], ukGuns = [];
for (let i = 0; i < 24; i++) { const p = person(US(i)); S.add(p.g); usSold.push(p); const r = rifle(); S.add(r); usGuns.push(r); }
for (let i = 0; i < 14; i++) { const p = person(UK(i)); S.add(p.g); ukSold.push(p); const r = rifle(); S.add(r); ukGuns.push(r); }
const ADM = person({ shirt: 0x1a2a48, pants: 0x1a2a48, skin: 0xf0c0a0, hat: 'tophat', hair: 0xe8e8e8, beard: true, beardColor: 0xeeeeee, mustache: true }); S.add(ADM.g);
for (const sx of [-1, 1]) blob(0.08, clay(0xd6a83f, { rough: 0.3 }), sx * 0.2, 0.78, 0, ADM.g, 1.3, 0.4, 1); // epaulettes
const cups = []; for (let i = 0; i < 10; i++) { const c = new THREE.Group(); S.add(c); mesh(new THREE.CylinderGeometry(0.045, 0.035, 0.07, 14), clay(0xf6f2ea, { rough: 0.3 }), 0, 0, 0, c); cups.push(c); }
const tables = []; for (let i = 0; i < 2; i++) { const t = new THREE.Group(); S.add(t); mesh(roundedBox(1.6, 0.06, 0.8, 0.03), clay(0x8a6a44), 0, 0.62, 0, t); for (const [x, z] of [[-0.7, -0.3], [0.7, -0.3], [-0.7, 0.3], [0.7, 0.3]]) mesh(roundedBox(0.06, 0.62, 0.06, 0.02), clay(0x7a5a3a), x, 0.31, z, t); tables.push(t); }

// ---------- cannons ----------
function cannon() { const g = new THREE.Group(); S.add(g); const b = mesh(new THREE.CylinderGeometry(0.09, 0.13, 0.9, 16), clay(0x2a2e30, { rough: 0.4 }), 0, 0.38, 0.1, g); b.rotation.x = Math.PI / 2 - 0.15; for (const sx of [-1, 1]) { const w = mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.05, 18), clay(0x6a4a2e), sx * 0.16, 0.22, -0.05, g); w.rotation.z = Math.PI / 2; } mesh(roundedBox(0.22, 0.12, 0.6, 0.03), clay(0x6a4a2e), 0, 0.2, -0.25, g); return g; }
const cannons = []; for (let i = 0; i < 14; i++) cannons.push(cannon());
// ---------- warships ----------
function warship() { const g = new THREE.Group(); S.add(g); mesh(roundedBox(5.0, 1.1, 1.5, 0.4), clay(0x29231f), 0, 0.3, 0, g); mesh(roundedBox(5.05, 0.22, 1.55, 0.08), clay(0xd6a83f), 0, 0.55, 0, g); for (let i = 0; i < 7; i++) for (const sz of [-1, 1]) mesh(roundedBox(0.18, 0.16, 0.05, 0.02), clay(0x111111), -2 + i * 0.65, 0.3, sz * 0.77, g);
  mesh(roundedBox(4.6, 0.1, 1.2, 0.04), clay(0x8a6a44), 0, 0.85, 0, g); const sails = [];
  for (const [x, h] of [[-1.5, 3.0], [0, 3.6], [1.5, 3.0]]) { mesh(new THREE.CylinderGeometry(0.05, 0.07, h, 8), clay(0x5a3a26), x, 0.85 + h / 2, 0, g); for (let j = 0; j < 2; j++) { const s = mesh(new THREE.PlaneGeometry(1.4 - j * 0.3, 0.9, 6, 2), new THREE.MeshStandardMaterial({ color: 0xb02a22, side: THREE.DoubleSide, roughness: 0.85 }), x, 1.6 + j * 1.05, 0.05, g); sails.push(s); } }
  const fl = mesh(new THREE.PlaneGeometry(0.7, 0.45), new THREE.MeshStandardMaterial({ map: ukFlagT, side: THREE.DoubleSide }), -2.5, 1.9, 0, g); mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.4, 6), clay(0x5a3a26), -2.15, 1.4, 0, g); fl.position.x = -2.5;
  return { g, sails }; }
const ships = []; for (let i = 0; i < 5; i++) ships.push(warship());
// sun for day/night
const sunM = blob(1.2, clay(0xfff2b0, { glow: 0xffe080, glowI: 1.5 }), 0, -80, 0, S);

// ================= SHOTS =================
const SH = [
  { t: [0.00, 2.95], id: 'hook', cam: [[-3.0, 0.62, 4.35], [-3.0, 0.9, 5.4]], look: [[-3.0, 0.5, 3.4], [-3.0, 0.6, 3.2]], fov: 30 },
  { t: [2.95, 4.84], id: 'year', cam: [[0.0, 26, 20], [0.0, 22, 18]], look: [[0, 0, 0], [0, 0, 0]], fov: 36 },
  { t: [4.84, 9.86], id: 'island', cam: [[-5.0, 3.4, 9.5], [5.0, 3.4, 9.5]], look: [[-4.5, 1.0, 1.0], [5.0, 1.0, 1.0]], fov: 36 },
  { t: [9.86, 11.47], id: 'claim', cam: [[0.0, 1.8, 5.5], [0.0, 1.9, 5.0]], look: [[0, 1.4, -1], [0, 1.5, -1]], fov: 38 },
  { t: [11.47, 14.93], id: 'farmer', cam: [[-2.2, 1.4, 7.2], [-2.6, 1.3, 6.6]], look: [[-4.8, 1.0, 2.6], [-4.4, 0.9, 3.0]], fov: 36 },
  { t: [14.93, 16.58], id: 'eat', cam: [[-2.35, 0.55, 4.6], [-2.45, 0.5, 4.4]], look: [[-3.0, 0.45, 3.5], [-3.0, 0.45, 3.5]], fov: 32 },
  { t: [16.58, 17.78], id: 'shoot', cam: [[-1.0, 1.2, 6.4], [-1.0, 1.2, 6.2]], look: [[-3.5, 0.8, 3.2], [-3.5, 0.8, 3.2]], fov: 38 },
  { t: [17.78, 19.51], id: 'ten', cam: [[0.4, 1.4, 6.6], [0.3, 1.35, 6.3]], look: [[0.0, 1.0, 3.6], [0.0, 1.0, 3.6]], fov: 36 },
  { t: [19.51, 22.64], id: 'hundred', cam: [[1.2, 1.3, 5.3], [0.95, 1.2, 4.8]], look: [[0.55, 1.15, 3.6], [0.55, 1.15, 3.6]], fov: 32, punch: 0.2 },
  { t: [22.64, 25.76], id: 'us64', cam: [[-2.0, 2.2, 13.5], [-1.0, 2.0, 12.0]], look: [[-4.0, 0.8, 8.0], [-4.0, 0.8, 8.0]], fov: 38 },
  { t: [25.76, 28.57], id: 'uk3', cam: [[4.0, 2.0, 14.0], [5.0, 2.2, 13.0]], look: [[12.0, 1.5, 20.0], [12.0, 1.5, 19.0]], fov: 38 },
  { t: [28.57, 29.87], id: 'worse', cam: [[-1.5, 1.1, 4.3], [-1.8, 0.95, 4.0]], look: [[-3.0, 0.25, 3.4], [-3.0, 0.25, 3.4]], fov: 32 },
  { t: [29.87, 33.70], id: 'us461', cam: [[-2.0, 4.0, -1.0], [-2.8, 3.2, -2.4]], look: [[-6.2, 0.6, -8.0], [-6.2, 0.6, -8.0]], fov: 40 },
  { t: [33.70, 37.46], id: 'uk5', cam: [[2.0, 4.5, 6.0], [4.0, 4.0, 5.0]], look: [[11.0, 1.0, 20.0], [11.0, 1.0, 20.0]], fov: 40 },
  { t: [37.46, 39.50], id: 'standoff', cam: [[0.0, 1.35, 1.6], [0.0, 1.3, 1.4]], look: [[0.0, 1.15, -2.0], [0.0, 1.15, -2.0]], fov: 36 },
  { t: [39.50, 41.18], id: 'admiral', cam: [[0.75, 2.0, 13.6], [0.75, 1.95, 13.2]], look: [[0.75, 1.7, 18.6], [0.75, 1.7, 18.6]], fov: 36 },
  { t: [41.18, 46.34], id: 'quote', cam: [[0.75, 2.05, 16.4], [0.75, 2.0, 16.8]], look: [[0.75, 1.95, 18.9], [0.75, 1.95, 18.9]], fov: 32 },
  { t: [46.34, 51.90], id: 'stay', cam: [[0.0, 1.9, 4.8], [0.0, 1.7, 4.2]], look: [[0.0, 0.9, 1.4], [0.0, 0.9, 1.4]], fov: 40 },
  { t: [51.90, 54.80], id: 'grave', cam: [[-2.6, 1.3, 7.2], [-2.6, 0.8, 6.0]], look: [[-2.6, 0.5, 4.7], [-2.6, 0.45, 4.7]], fov: 34 },
];

function resetAll() {
  pigPose(pig); away(pig.g); [FARMER, MGR, ADM, ...usSold, ...ukSold].forEach((p) => { poseReset(p); away(p.g); }); [gun, coin, cuffs, flash, ...smoke, ...usGuns, ...ukGuns, ...cannons, ...cups, ...tables, sunM].forEach(away); ships.forEach((s) => away(s.g)); away(graveG);
  L.key.intensity = 2.6; L.hemi.intensity = 1.35; S.background.setHex(0x9fd0ec); L.key.color.setHex(0xfff2dc); RIM.intensity = 1.2;
}
function holdRifle(p, r, aim = 0) { p.arms[1].rotation.set(-1.2 - aim * 0.35, 0, 0.15); p.arms[0].rotation.set(-1.0 - aim * 0.4, 0, -0.45); p.g.updateMatrixWorld(true); const h = handPos(p, 1); r.position.copy(h); r.position.y += 0.02; r.rotation.set(-aim * 0.35, p.g.rotation.y, 0); }
function soldierRow(list, guns, n, x0, z0, dx, dz, cols, ry, t, march = 0) { for (let i = 0; i < n && i < list.length; i++) { const p = list[i]; const c = i % cols, r = Math.floor(i / cols); p.g.position.set(x0 + c * dx, 0, z0 + r * dz); p.g.rotation.y = ry; if (march) walk(p, t + i * 0.1, 9, 0.45); blink(p, Math.floor(t * 12), i); holdRifle(p, guns[i], 0); guns[i].rotation.set(-1.3, ry, 0); guns[i].position.y += 0.25; boil(p.g, Math.floor(t * 12), 0.003, i); } }

window.draw = (k) => {
  const t = k / FPS; const sh = SH.find((s) => t >= s.t[0] && t < s.t[1]) || SH[SH.length - 1];
  const q = (t - sh.t[0]) / (sh.t[1] - sh.t[0]), u = ease(q), s = t - sh.t[0], kk = Math.floor(k);
  let C = lerp3(sh.cam[0], sh.cam[1], u), Lk = lerp3(sh.look[0], sh.look[1], u), fov = sh.fov, shake = 0;
  resetAll(); waveFlags(t);
  const pigAt = (x, z, ry = 0) => { pig.g.position.set(x, 0, z); pig.g.rotation.y = ry; };
  const deadPig = () => { pigAt(-3.0, 3.4, 0.3); pig.body.rotation.z = Math.PI; pig.body.position.y = 0.3; pig.legs.forEach((l, i) => (l.rotation.x = Math.sin(i) * 0.2)); pig.lids.forEach((l) => (l.position.y = 0.065)); pig.mouth.scale.set(0.05, 0.03, 0.02); };
  const chewing = () => { pig.chew.visible = true; pig.mouth.scale.set(0.05, 0.016 + Math.abs(Math.sin(t * 9)) * 0.02, 0.02); pig.head.rotation.x = 0.15 + Math.sin(t * 9) * 0.05; pig.chew.position.y = -0.1 + Math.sin(t * 9) * 0.01; pig.tail.rotation.z = Math.sin(t * 10) * 0.6; };
  const farmerAt = (x, z, ry) => { FARMER.g.position.set(x, 0, z); FARMER.g.rotation.y = ry; blink(FARMER, kk, 2); };
  const mgrAt = (x, z, ry) => { MGR.g.position.set(x, 0, z); MGR.g.rotation.y = ry; blink(MGR, kk, 5); };

  if (sh.id === 'hook') { pigAt(-3.0, 3.4, 0); chewing(); pig.eyes.forEach((e, i) => { e.position.x = (i ? 1 : -1) * 0.085 + 0.015; }); pig.lids.forEach((l) => (l.position.y = 0.105)); // smug half-lids
    usFlag.position.set(-4.0, 0, 1.6); ukFlag.position.set(-1.8, 0, 1.6); }
  else { usFlag.position.set(-6.5, 0, -1.5); ukFlag.position.set(6.5, 0, -1.5); }
  if (sh.id === 'island') { usFlag.position.set(-2.0, 0, 0.5); ukFlag.position.set(2.0, 0, 0.5); }
  if (sh.id === 'year' || sh.id === 'island') { pigAt(-3.0, 3.4, 0.6); chewing(); farmerAt(-6.0, 2.6, 0.4); mgrAt(6.0, 3.0, -0.4); }
  if (sh.id === 'claim') { usFlag.position.set(-1.6, 0, -0.2); ukFlag.position.set(1.0, 0, -0.2); usFlag.rotation.z = -0.12 - Math.sin(t * 8) * 0.06; ukFlag.rotation.z = 0.12 + Math.sin(t * 8) * 0.06;
    farmerAt(-0.7, 1.2, 0.5); FARMER.arms[1].rotation.set(-1.4, 0, 0.3); talkMouth(FARMER, t, true); browDown(FARMER, 0.7); look(FARMER, 0.6, 0);
    mgrAt(0.7, 1.2, -0.5); MGR.arms[0].rotation.set(-1.4, 0, -0.3); talkMouth(MGR, t + 1, true); browDown(MGR, 0.7); look(MGR, -0.6, 0); }
  else { usFlag.rotation.z = 0; ukFlag.rotation.z = 0; }
  if (sh.id === 'farmer') { const wq = Math.min(1, q * 1.6); farmerAt(lerp(-5.6, -4.6, wq), lerp(2.2, 2.6, wq), 0.5); if (wq < 1) walk(FARMER, t, 8, 0.4); else { browDown(FARMER, -0.7); mouthShape(FARMER, 1.0, 2.2); look(FARMER, 0.8, -0.3); FARMER.arms.forEach((a, i) => a.rotation.set(-0.3, 0, (i ? 1 : -1) * 0.6)); FARMER.head.rotation.x = 0.15; }
    pigAt(-3.0, 3.4, -0.4); chewing(); }
  if (sh.id === 'eat') { pigAt(-3.0, 3.4, 0.15); chewing(); pig.eyes.forEach((e, i) => { e.position.x = (i ? 1 : -1) * 0.085 + 0.01; }); pig.lids.forEach((l) => (l.position.y = 0.1)); pig.legs[0].rotation.x = Math.sin(t * 9) * 0.1; }
  if (sh.id === 'shoot') { farmerAt(-5.0, 3.2, 1.3); holdRifle(FARMER, gun, 1); gun.rotation.set(0, 1.3 + Math.PI / 2 - Math.PI / 2, 0); gun.rotation.y = FARMER.g.rotation.y; browDown(FARMER, 0.9); lidsDown(FARMER, 0.4);
    const b = s - 0.35; if (b < 0) { pigAt(-3.0, 3.4, -1.2); chewing(); } else { const a = Math.min(1, b / 0.3); pigAt(-3.0, 3.4, -1.2); pig.body.rotation.z = a * Math.PI; pig.body.position.y = 0.36 + Math.sin(a * Math.PI) * 0.5; pig.legs.forEach((l, i) => (l.rotation.x = Math.sin(t * 30 + i) * 0.4 * (1 - a * 0.6))); pig.lids.forEach((l) => (l.position.y = 0.065)); }
    if (b >= 0 && b < 0.25) { const h = gun.localToWorld(new THREE.Vector3(0, 0.03, 0.75)); flash.position.copy(h); flash.scale.setScalar(0.22 * (1 - b * 2)); shake = 0.04; L.key.intensity = 4; }
    if (b >= 0) smoke.forEach((m, i) => { const h = gun.localToWorld(new THREE.Vector3(0, 0.03, 0.75)); m.position.set(h.x + Math.sin(i * 2) * b * 0.4, h.y + b * 0.5 + i * 0.03, h.z + Math.cos(i * 2) * b * 0.3); m.scale.setScalar(0.06 + b * 0.25); }); }
  if (sh.id === 'ten' || sh.id === 'hundred') { deadPig(); farmerAt(-0.6, 3.6, 0.7); mgrAt(0.55, 3.6, -0.7);
    if (sh.id === 'ten') { FARMER.arms[1].rotation.set(-1.3, 0, 0.2); FARMER.g.updateMatrixWorld(true); const h = handPos(FARMER, 1); coin.position.set(h.x, h.y + 0.08, h.z + 0.03); coin.rotation.set(Math.PI / 2, 0, t * 4); mouthShape(FARMER, 1.4, 0.5); FARMER.mouth.rotation.z = 0.2; look(FARMER, 0.6, 0.2); browDown(FARMER, -0.3); MGR.arms.forEach((a, i) => a.rotation.set(-0.2, 0, (i ? 1 : -1) * 1.0)); look(MGR, -0.5, 0.2); browDown(MGR, 0.4); }
    else { MGR.arms[0].rotation.set(-1.5, 0, -0.2 + Math.sin(t * 6) * 0.1); talkMouth(MGR, t, s < 2.4); browDown(MGR, 1.0); look(MGR, -0.6, 0); MGR.g.updateMatrixWorld(true); if (s > 1.2) { MGR.arms[1].rotation.set(-1.2, 0, 0.3); const h = handPos(MGR, 1); cuffs.position.set(h.x, h.y - 0.05, h.z + 0.05); cuffs.rotation.set(0, -0.7, Math.sin(t * 8) * 0.3); }
      browDown(FARMER, -0.8); mouthShape(FARMER, 1.0, 2.0); look(FARMER, 0.6, 0.3); FARMER.arms.forEach((a, i) => a.rotation.set(-0.2, 0, (i ? 1 : -1) * 0.5)); } }
  if (sh.id === 'us64') { soldierRow(usSold, usGuns, 24, -6.2, 6.0 + (1 - u) * 3, 0.55, 0.6, 6, -0.3, t, q < 0.95 ? 1 : 0); }
  if (sh.id === 'uk3') { for (let i = 0; i < 3; i++) { const sp = [1.0, 1.4, 1.8][i]; ships[i].g.position.set(4 + 8 * sp - (1 - u) * 3, Math.sin(t * 1.5 + i) * 0.06, 14 + 6 * sp + (1 - u) * 2); ships[i].g.rotation.set(Math.sin(t * 1.2 + i) * 0.03, 0.93, Math.sin(t + i) * 0.03); } }
  if (sh.id === 'worse') { deadPig(); pig.tail.rotation.z = 0; }
  if (sh.id === 'us461') { const n = Math.floor(lerp(8, 24, Math.min(1, q * 1.4))); soldierRow(usSold, usGuns, n, -8.5, -9.5, 0.55, 0.65, 8, 0.4, t, 0);
    const nc = Math.floor(lerp(4, 14, Math.min(1, q * 1.6))); cannons.forEach((c, i) => { if (i < nc) { c.position.set(-8.6 + (i % 7) * 1.0, 0, -6.4 + Math.floor(i / 7) * 1.0); c.rotation.y = 0.4; } }); }
  if (sh.id === 'uk5') { for (let i = 0; i < 5; i++) { ships[i].g.position.set(6 + i * 3.2, Math.sin(t * 1.5 + i) * 0.06, 17 + (i % 2) * 3 + i * 0.8); ships[i].g.rotation.set(Math.sin(t * 1.2 + i) * 0.03, -0.5, Math.sin(t + i) * 0.03); }
    const n = Math.floor(lerp(4, 14, Math.min(1, q * 1.4))); soldierRow(ukSold, ukGuns, n, 7.5, 12.0, 0.55, 0.65, 7, Math.PI + 0.5, t, 0); }
  if (sh.id === 'standoff') { const sw = s > 1.0; // alternating ECU: US then UK
    const a = usSold[0], b = ukSold[0]; a.g.position.set(-0.35, 0, -1.5); a.g.rotation.y = 0.9; b.g.position.set(0.35, 0, -1.5); b.g.rotation.y = -0.9; [a, b].forEach((p, i) => { browDown(p, 0.9); mouthShape(p, 0.9, 0.3); look(p, i ? -0.8 : 0.8, 0); });
    if (Math.floor(s * 6) % 2 === 0) { lidsDown(a, 0.3); } holdRifle(a, usGuns[0], 0.3); holdRifle(b, ukGuns[0], 0.3);
    C = sw ? [0.95, 1.35, -0.6] : [-0.95, 1.35, -0.6]; Lk = sw ? [0.35, 1.25, -1.5] : [-0.35, 1.25, -1.5]; fov = 34; }
  if (sh.id === 'admiral' || sh.id === 'quote') { ships[0].g.position.set(0, Math.sin(t * 1.5) * 0.04, 19.4); ships[0].g.rotation.set(Math.sin(t) * 0.012, 0, 0);
    ADM.g.position.set(0.75, 0.9 + ships[0].g.position.y, 18.9); ADM.g.rotation.y = Math.PI; blink(ADM, kk, 3);
    if (sh.id === 'admiral') { ADM.arms[1].rotation.set(-0.3, 0, 0.2); ADM.arms[0].rotation.set(-0.3, 0, -0.2); look(ADM, 0.6, -0.3); browDown(ADM, 0.3); ADM.head.rotation.y = 0.3; }
    else { talkMouth(ADM, t, s < 4.6); ADM.arms[0].rotation.set(-1.1 - Math.max(0, Math.sin(t * 2)) * 0.3, 0, -0.5); browDown(ADM, s > 3.6 ? -0.2 : 0.5); look(ADM, 0, 0); ADM.head.rotation.y = s > 3.6 ? Math.sin(t * 9) * 0.25 : 0; if (s > 4.6) { lidsDown(ADM, 0.6); mouthShape(ADM, 1.3, 0.4); } } }
  if (sh.id === 'stay') { const a = Math.min(1, q * 1.2);
    tables[0].position.set(-1.0, 0, 1.4); tables[1].position.set(1.0, 0, 1.4);
    const seat = [[-1.4, 0.8, 0.25], [-0.65, 0.8, 0.15], [0.65, 0.8, -0.15], [1.4, 0.8, -0.25]]; const who = [usSold[0], usSold[1], ukSold[0], ukSold[1]];
    who.forEach((p, i) => { const [x, z, ry] = seat[i]; p.g.position.set(x, 0, z); p.g.rotation.y = ry; p.legs.forEach((l) => l.rotation.set(-0.5, 0, 0)); p.arms[1].rotation.set(-1.2 + Math.sin(t * 2 + i) * 0.15, 0, 0.2); p.g.updateMatrixWorld(true); const h = handPos(p, 1); cups[i].position.set(h.x, h.y + 0.05, h.z); mouthShape(p, 1.4, 0.5); p.mouth.rotation.z = 0; look(p, i < 2 ? 0.7 : -0.7, 0); blink(p, kk, i); p.arms[1].rotation.set(-1.6 + Math.sin(t * 2 + i) * 0.2, 0, (i < 2 ? 1 : -1) * 0.35); p.g.updateMatrixWorld(true); const h2 = handPos(p, 1); cups[i].position.set(h2.x, h2.y + 0.05, h2.z); });
    // years fly by: day/night cycle after "for twelve years"
    const yrs = t > 48.82 ? (t - 48.82) * 2.2 : 0; if (yrs > 0) { const d = 0.5 + 0.5 * Math.cos(yrs * Math.PI * 2); L.key.intensity = lerp(0.6, 2.6, d); L.hemi.intensity = lerp(0.55, 1.35, d); S.background.setRGB(lerp(0.08, 0.62, d), lerp(0.12, 0.82, d), lerp(0.25, 0.93, d)); sunM.position.set(Math.cos(yrs * Math.PI * 2) * 10, 4 + Math.sin(yrs * Math.PI * 2) * 3, -14); } }
  if (sh.id === 'grave') { graveG.position.set(-2.6, 0, 4.6); L.key.color.setHex(0xffe2c0); RIM.intensity = 1.8; }
  boil(pig.g, kk, 0.004, 1); boil(FARMER.g, kk, 0.003, 2); boil(MGR.g, kk, 0.003, 3);

  if (sh.punch) { const p = Math.min(1, s / 0.25); fov = lerp(sh.fov + 14, sh.fov, ease(p)); }
  if (shake) { const o = shakeOf(k, shake); C = [C[0] + o[0], C[1] + o[1], C[2]]; }
  cam.position.set(...C); cam.lookAt(...Lk); cam.fov = Math.min(78, fov * FOVK); cam.updateProjectionMatrix();
  renderer.render(S, cam);
  return true;
};
window.ready = true;

// ---- Arabic retime ----
const MAPAR = [[0,4.30,0,2.95],[4.30,7.20,2.95,4.84],[7.20,10.34,4.84,9.86],[10.34,13.58,9.86,11.47],[13.58,16.75,11.47,14.93],[16.75,18.62,14.93,16.58],
 [18.62,19.30,16.58,16.93],[19.30,20.19,16.93,17.78],[20.19,22.41,17.78,19.51],[22.41,25.88,19.51,22.64],[25.88,29.00,22.64,25.76],[29.00,31.84,25.76,28.57],
 [31.84,33.82,28.57,29.87],[33.82,38.41,29.87,33.70],[38.41,41.65,33.70,37.46],[41.65,43.99,37.46,39.50],[43.99,46.22,39.50,41.18],[46.22,50.54,41.18,46.34],
 [50.54,51.76,46.34,48.82],[51.76,54.49,48.82,51.90],[54.49,57.95,51.90,54.75]];
const drawEn = window.draw;
window.draw = (k) => { const ta = k / 12; const m = MAPAR.find((s) => ta >= s[0] && ta < s[1]) || MAPAR[MAPAR.length - 1];
  const te = m[2] + (Math.min(ta, m[1]) - m[0]) / (m[1] - m[0]) * (m[3] - m[2]); return drawEn(Math.min(te, 54.7) * 12); };
