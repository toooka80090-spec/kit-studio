const FOVK = 1.45;
// The Deadliest Wave Was Sweet — Boston Molasses Flood 1919 (claymation, 12 fps). window.draw(k), t = k / 12.
import { THREE, rng, ease, lerp, lerp3, clay, mesh, roundedBox, blob, capsule, person, look, browDown, lidsDown, mouthShape, blink, talkMouth, paper, lights, backdrop, boil } from './clay_lib.js';

const W = 1080, H = 1920, FPS = 12;
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H); renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
document.body.appendChild(renderer.domElement);
const cam = new THREE.PerspectiveCamera(40, W / H, 0.05, 160);

// ---------- helpers ----------
function texMat(draw, w = 512, h = 512, opts = {}) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; if (opts.repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...opts.repeat); }
  return new THREE.MeshStandardMaterial({ map: t, roughness: opts.rough ?? 0.85, metalness: opts.metal ?? 0, bumpMap: clay(0xffffff).bumpMap, bumpScale: opts.bump ?? 2, side: opts.side ?? THREE.FrontSide }); }
const shakeOf = (k, a) => { const r = rng(k * 97 + 3); return [(r() - 0.5) * a, (r() - 0.5) * a, 0]; };
function poseReset(p) { p.g.rotation.set(0, 0, 0); p.head.rotation.set(0, 0, 0); p.arms.forEach((a) => a.rotation.set(0, 0, 0)); p.legs.forEach((l) => l.rotation.set(0, 0, 0)); look(p, 0, 0); browDown(p, 0); lidsDown(p, 0); mouthShape(p, 1.1, 0.6); if (p.hem) p.hem.rotation.set(0, 0, 0); }
function run(p, t, sp = 12, amp = 0.7) { const s = Math.sin(t * sp); p.legs[0].rotation.x = s * amp; p.legs[1].rotation.x = -s * amp; p.arms[0].rotation.x = -s * amp * 0.9; p.arms[1].rotation.x = s * amp * 0.9; p.g.position.y += Math.abs(Math.cos(t * sp)) * 0.05; if (p.hem) p.hem.rotation.x = Math.sin(t * sp * 2) * 0.06 - 0.08; }
function rim(s, col, I, pos) { const d = new THREE.DirectionalLight(col, I); d.position.set(...pos); s.add(d); s.add(d.target); return d; }
const away = (o) => o.position.set(0, -60, 0);

// ---------- materials ----------
const MOL = new THREE.MeshStandardMaterial({ color: 0x3d1a07, roughness: 0.16, metalness: 0.05, bumpMap: clay(0xffffff).bumpMap, bumpScale: 1.2 });
const MOL2 = new THREE.MeshStandardMaterial({ color: 0x6a3010, roughness: 0.2, metalness: 0.05, bumpMap: clay(0xffffff).bumpMap, bumpScale: 1.2 });
const brick = (hue) => texMat((g, w, h) => { g.fillStyle = hue; g.fillRect(0, 0, w, h); const r = rng(hue.length * 7 + hue.charCodeAt(2));
  for (let y = 0; y < h; y += 16) for (let x = (y / 16) % 2 ? -16 : 0; x < w; x += 32) { g.fillStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,220,200'},${0.05 + r() * 0.08})`; g.fillRect(x + 1, y + 1, 30, 14); }
  g.fillStyle = 'rgba(40,20,15,0.25)'; for (let y = 0; y < h; y += 16) g.fillRect(0, y, w, 2);
  for (let fy = 0; fy < 3; fy++) for (let fx = 0; fx < 3; fx++) { const x = 40 + fx * 160, y = 50 + fy * 160; g.fillStyle = '#eee6d6'; g.fillRect(x - 6, y - 6, 92, 122); g.fillStyle = '#1d3138'; g.fillRect(x, y, 80, 110); g.fillStyle = '#eee6d6'; g.fillRect(x + 37, y, 6, 110); g.fillRect(x, y + 52, 80, 6); g.fillStyle = 'rgba(255,214,140,0.35)'; g.fillRect(x + 4, y + 4, 30, 44); }
}, 512, 512, { rough: 0.9 });
const BRICKS = [brick('#8a3a2a'), brick('#9a4a34'), brick('#7a3226'), brick('#a0583e')];
const WOOD = texMat((g, w, h) => { g.fillStyle = '#7a5a3e'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 32) { g.fillStyle = x % 64 ? '#6a4c34' : '#86684a'; g.fillRect(x, 0, 30, h); } g.fillStyle = '#1d3138'; g.fillRect(150, 170, 90, 120); g.fillRect(290, 170, 90, 120); g.fillStyle = '#e8dcc6'; g.fillRect(190, 170, 8, 120); g.fillRect(330, 170, 8, 120); }, 512, 512);
const COBBLE = texMat((g, w, h) => { g.fillStyle = '#5a5650'; g.fillRect(0, 0, w, h); const r = rng(8); for (let y = 0; y < h; y += 22) for (let x = (y / 22) % 2 ? -14 : 0; x < w; x += 28) { const v = 90 + r() * 40 | 0; g.fillStyle = `rgb(${v},${v - 6},${v - 12})`; g.beginPath(); g.ellipse(x + 14, y + 11, 12, 9, 0, 0, 7); g.fill(); } }, 512, 512, { repeat: [10, 10], rough: 0.8, bump: 3 });
const steelTex = (painted) => texMat((g, w, h) => { g.fillStyle = painted ? '#5a3418' : '#7f878c'; g.fillRect(0, 0, w, h); const r = rng(painted ? 3 : 4);
  for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,255,255'},0.05)`; g.fillRect(r() * w, r() * h, 20 + r() * 60, 8 + r() * 30); }
  g.fillStyle = painted ? '#3a200c' : '#5c6468'; for (let y = 32; y < h; y += 96) { g.fillRect(0, y, w, 5); for (let x = 6; x < w; x += 16) { g.beginPath(); g.arc(x, y - 7, 3, 0, 7); g.arc(x, y + 12, 3, 0, 7); g.fill(); } }
  if (!painted) { g.fillStyle = 'rgba(70,32,10,0.85)'; for (let i = 0; i < 9; i++) { const x = r() * w; g.fillRect(x, 32 + Math.floor(r() * 4) * 96, 5, 60 + r() * 140); } }
}, 256, 512, { rough: painted ? 0.55 : 0.45, metal: 0.25, side: THREE.DoubleSide });
const STEEL = steelTex(false), PAINT = steelTex(true);

// ---------- cast ----------
const WORKER = { shirt: 0x3e5f8a, pants: 0x34343c, skin: 0xe0a878, hat: 'kepi', hatColor: 0x4a4a52, hair: 0x3a2a1e, mustache: true };
const OWNER = { shirt: 0x1e1e24, pants: 0x1e1e24, skin: 0xe8b890, hat: 'tophat', glasses: true, mustache: true, hair: 0x5a4a3a };
const PAINTER = { shirt: 0xd8d0c0, pants: 0x5a5048, hat: 'kepi', hatColor: 0x8a7a6a, skin: 0xd89a70, hair: 0x2a1e16 };
const KID = (i) => ({ shirt: [0x8a3a2a, 0x3a6a4a, 0x6a5a8a][i], pants: 0x4a4038, skin: [0xe8b890, 0xd89a70, 0xe0a878][i], hat: i === 1 ? null : 'kepi', hatColor: 0x5a5048, hair: 0x4a3020, scale: 0.68 });
const TOWN = (i) => ({ shirt: [0x6a2a3a, 0x2f5a4a, 0x7a6a4a, 0x4a4a6a][i], pants: 0x2a2a2e, robe: i % 2 === 0 ? [0x6a2a3a, 0x2f5a4a, 0x7a6a4a, 0x4a4a6a][i] : null, skin: [0xe8b890, 0xd89a70, 0xe0a878, 0xc89060][i], hat: i % 2 ? 'kepi' : null, hatColor: 0x3a3a40, hair: [0x3a2014, 0x1a120c, 0x6a4a2a, 0x2a1e16][i], mustache: i === 1 });
const JUDGE = { shirt: 0x141418, pants: 0x141418, robe: 0x141418, skin: 0xe0b090, hair: 0xd8d8d8, glasses: true, mustache: true, beard: true, beardColor: 0xd0d0d0 };
const ENGINEER = { shirt: 0xeae6dc, pants: 0x4a4a52, skin: 0xd8a070, glasses: true, hair: 0x2a1e16 };

function makeHorse() {
  const g = new THREE.Group(); const B = clay(0x6a4428), D = clay(0x2a1a12), Wt = clay(0xf6f1e6, { rough: 0.4, bump: 0.2 });
  const body = new THREE.Group(); body.position.y = 0.78; g.add(body);
  const tor = capsule(0.22, 0.55, B, body); tor.rotation.x = Math.PI / 2;
  const neck = new THREE.Group(); neck.position.set(0, 0.12, 0.38); body.add(neck); const nk = capsule(0.11, 0.32, B, neck); nk.rotation.x = 0.6; nk.position.set(0, 0.16, 0.08);
  const head = new THREE.Group(); head.position.set(0, 0.36, 0.2); neck.add(head); blob(0.12, B, 0, 0, 0, head, 0.85, 0.9, 1.0); blob(0.09, B, 0, -0.06, 0.15, head, 0.85, 0.8, 1.2); blob(0.05, D, 0, -0.08, 0.25, head, 1.2, 0.8, 0.6);
  for (const sx of [-1, 1]) { blob(0.03, Wt, sx * 0.08, 0.03, 0.08, head, 1, 1.1, 0.6); blob(0.016, D, sx * 0.09, 0.03, 0.1, head); const e = blob(0.04, B, sx * 0.06, 0.13, -0.03, head, 0.5, 1.3, 0.5); e.rotation.z = -sx * 0.3; }
  for (let i = 0; i < 5; i++) blob(0.05, D, 0, 0.28 - i * 0.07, 0.02 - i * 0.04, neck, 0.6, 1.2, 0.9);
  const legs = []; [[-0.12, 0.3], [0.12, 0.3], [-0.12, -0.3], [0.12, -0.3]].forEach(([x, z]) => { const p = new THREE.Group(); p.position.set(x, -0.1, z); body.add(p); capsule(0.055, 0.5, B, p).position.y = -0.32; blob(0.06, D, 0, -0.64, 0.01, p, 1, 0.6, 1.1); legs.push(p); });
  const tail = blob(0.06, D, 0, 0.05, -0.55, body, 0.7, 1.8, 0.7); tail.rotation.x = 0.5;
  return { g, body, head, neck, legs, tail };
}
function horseWalk(h, t, sp = 6, amp = 0.35) { h.legs.forEach((l, i) => (l.rotation.x = Math.sin(t * sp + (i === 0 || i === 3 ? 0 : Math.PI)) * amp)); h.head.rotation.x = Math.sin(t * sp) * 0.05; }

// ================= STREET (Boston North End, Jan 1919) =================
const street = new THREE.Scene(); street.background = new THREE.Color(0x8ea2b0); street.fog = new THREE.Fog(0xb9c4c9, 14, 46);
const SL = lights(street, { sky: 0xdfe8ee, ground: 0x5a5048, key: 0xfff0dc, keyI: 2.1, pos: [5, 9, 6], fill: 0.85 });
SL.key.shadow.camera.left = -12; SL.key.shadow.camera.right = 12; SL.key.shadow.camera.top = 14; SL.key.shadow.camera.bottom = -14; SL.key.shadow.camera.far = 60;
const SR = rim(street, 0xffd28a, 1.3, [-4, 5, -20]);
backdrop(street, '#7d93a3', '#cfd7dc', -34, 90, 40); backdrop(street, '#7d93a3', '#cfd7dc', 26, 90, 40).rotation.y = Math.PI;
const groundS = mesh(roundedBox(40, 0.4, 60, 0.15), COBBLE, 0, -0.335, -10, street);
const snowM = clay(0xf4f6f8, { bump: 0.5 });
{ const r = rng(21); for (let i = 0; i < 60; i++) { const x = (r() - 0.5) * 9, z = -20 + r() * 26; if (Math.abs(x) < 1.0 && r() < 0.7) continue; blob(0.25 + r() * 0.5, snowM, x, -0.02, z, street, 1.4, 0.12, 1); } }
// building rows
const wooden = new THREE.Group(); street.add(wooden);
{ const r = rng(5); for (const sx of [-1, 1]) for (let i = 0; i < 7; i++) { const z = 3 - i * 2.4, h = 3.3 + r() * 1.5;
  if (sx === 1 && i === 3) { // wooden house that gets crushed
    wooden.position.set(3.3, 0, z); const body = mesh(roundedBox(2.0, 2.6, 2.2, 0.06), WOOD, 0, 1.3, 0, wooden); const roof = mesh(new THREE.ConeGeometry(1.75, 1.0, 4), clay(0x4a3a30), 0, 3.1, 0, wooden); roof.rotation.y = Math.PI / 4; blob(1.1, snowM, 0, 3.25, 0, wooden, 1.3, 0.25, 1.3); wooden.userData = { body, roof }; continue; }
  const b = mesh(roundedBox(2.2, h, 2.3, 0.08), BRICKS[(i + (sx > 0 ? 2 : 0)) % 4], sx * 3.4, h / 2, z, street); mesh(roundedBox(2.3, 0.18, 2.4, 0.06), snowM, sx * 3.4, h + 0.06, z, street);
  mesh(roundedBox(2.3, 0.14, 0.2, 0.04), clay(0xe8dcc6), sx * 3.4, h - 0.12, z + 1.16, street); } }
// lamp posts
const lamps = []; for (const [x, z] of [[1.75, 1.2], [-1.75, -3.6], [1.75, -8.0]]) { const l = new THREE.Group(); l.position.set(x, 0, z); street.add(l); mesh(new THREE.CylinderGeometry(0.05, 0.07, 2.6, 12), clay(0x1e2a2e), 0, 1.3, 0, l); mesh(roundedBox(0.22, 0.3, 0.22, 0.04), clay(0x1e2a2e), 0, 2.7, 0, l); blob(0.08, clay(0xffd890, { glow: 0xffb850, glowI: 0.6 }), 0, 2.7, 0, l); lamps.push(l); }
// harbor + ship
mesh(new THREE.PlaneGeometry(80, 30), new THREE.MeshStandardMaterial({ color: 0x1f3c48, roughness: 0.25 }), 0, 0.02, -36, street).rotation.x = -Math.PI / 2;
const ship = new THREE.Group(); ship.position.set(-9, 0, -27); street.add(ship); mesh(roundedBox(7, 1.2, 1.8, 0.3), clay(0x29231f), 0, 0.5, 0, ship); mesh(roundedBox(2.4, 0.9, 1.4, 0.1), clay(0xe8dcc6), 0.8, 1.5, 0, ship); mesh(new THREE.CylinderGeometry(0.25, 0.3, 1.6, 16), clay(0xa64b2a), 0.4, 2.5, 0, ship); for (const x of [-2.2, 2.6]) mesh(new THREE.CylinderGeometry(0.06, 0.08, 5, 8), clay(0x4a3a2e), x, 3, 0, ship);
// elevated railway (Atlantic Ave El)
const el = new THREE.Group(); el.position.set(0, 0, -9.5); street.add(el); const elM = clay(0x2e3a3e, { rough: 0.6 });
const cols = []; for (const x of [-5.2, -2.0, 2.0, 5.2]) { const c = new THREE.Group(); c.position.set(x, 0, 0); el.add(c); mesh(roundedBox(0.28, 3.3, 0.28, 0.05), elM, 0, 1.65, 0, c); mesh(roundedBox(0.5, 0.25, 0.9, 0.05), elM, 0, 3.2, 0, c); cols.push(c); }
const deck = []; for (let i = 0; i < 3; i++) { const d = new THREE.Group(); d.position.set(-6 + i * 4 + 2, 3.4, 0); el.add(d); mesh(roundedBox(4.0, 0.3, 1.3, 0.05), elM, 0, 0, 0, d); for (const z of [-0.45, 0.45]) mesh(roundedBox(4.0, 0.36, 0.08, 0.02), clay(0x3a484c), 0, -0.3, z, d); for (let x = -1.8; x <= 1.8; x += 0.6) mesh(roundedBox(0.06, 0.36, 0.9, 0.02), clay(0x3a484c), x, -0.3, 0, d).rotation.z = 0.6; deck.push(d); }
const train = new THREE.Group(); train.position.set(0.6, 3.55, 0); el.add(train); mesh(roundedBox(3.0, 0.95, 1.05, 0.18), clay(0x6a1e1e), 0, 0.55, 0, train); mesh(roundedBox(3.1, 0.12, 1.12, 0.05), clay(0x29231f), 0, 1.06, 0, train);
for (let x = -1.2; x <= 1.21; x += 0.48) mesh(roundedBox(0.3, 0.3, 1.08, 0.05), clay(0xffd890, { glow: 0xffb050, glowI: 0.35 }), x, 0.65, 0, train);
// the tank: 16 curved segments so it can burst
const TANK = { x: 0, z: -17, r: 3.0, h: 6.6 }; const tank = new THREE.Group(); tank.position.set(TANK.x, 0, TANK.z); street.add(tank); const segs = [];
for (let i = 0; i < 16; i++) { const th = (i / 16) * Math.PI * 2; const pv = new THREE.Group(); tank.add(pv); const m = mesh(new THREE.CylinderGeometry(TANK.r, TANK.r, TANK.h, 6, 1, true, th, Math.PI * 2 / 16 + 0.002), STEEL, 0, TANK.h / 2, 0, pv); segs.push({ pv, m, th: th + Math.PI / 16 }); }
const roof = mesh(new THREE.ConeGeometry(TANK.r + 0.08, 0.9, 32), clay(0x6c7478, { rough: 0.5 }), 0, TANK.h + 0.45, 0, tank);

const tankFill = mesh(new THREE.CylinderGeometry(TANK.r - 0.05, TANK.r - 0.05, TANK.h - 0.2, 32), MOL, 0, (TANK.h - 0.2) / 2, 0, tank); tankFill.visible = false;
const rivets = []; { const r = rng(9); for (let i = 0; i < 28; i++) { const th = r() * Math.PI * 2; const m = blob(0.07, clay(0x4a5054, { rough: 0.4 }), 0, 0, 0, street); rivets.push({ m, th, y: 0.6 + r() * 5.5, v: 3 + r() * 5, vy: 1 + r() * 3 }); away(m); } }
// leak streaks + drops
const streaks = []; for (let i = 0; i < 5; i++) { const th = Math.PI / 2 + (i - 2) * 0.14; const s = capsule(0.035, 0.9 + (i % 3) * 0.4, MOL2, street); s.position.set(TANK.x + Math.cos(th) * (TANK.r + 0.03), 1.4 + (i % 2) * 0.7, TANK.z + Math.sin(th) * (TANK.r + 0.03)); streaks.push(s); }
const drops = []; for (let i = 0; i < 8; i++) drops.push(blob(0.045, MOL2, 0, -60, 0, street, 0.9, 1.3, 0.9));
// buckets
const bucket = () => { const g = new THREE.Group(); mesh(new THREE.CylinderGeometry(0.11, 0.08, 0.18, 16, 1, true), clay(0x8a8f92, { rough: 0.4 }), 0, 0.09, 0, g).material.side = THREE.DoubleSide; mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.02, 16), MOL2, 0, 0.12, 0, g); mesh(new THREE.TorusGeometry(0.11, 0.008, 6, 20, Math.PI), clay(0x5a5f62), 0, 0.18, 0, g); return g; };
// people
const W1 = person(WORKER); street.add(W1.g);
const OW = person(OWNER); street.add(OW.g);
const PT = person(PAINTER); street.add(PT.g); const brushG = new THREE.Group(); street.add(brushG); capsule(0.018, 0.22, clay(0x7a4a26), brushG); mesh(roundedBox(0.09, 0.09, 0.04, 0.015), clay(0x2a1a10), 0, -0.16, 0, brushG); blob(0.05, MOL2, 0, -0.22, 0, brushG, 1, 0.6, 0.8);
const ladder = new THREE.Group(); street.add(ladder); for (const x of [-0.25, 0.25]) mesh(roundedBox(0.05, 2.6, 0.05, 0.02), clay(0x8a6a44), x, 1.3, 0, ladder); for (let y = 0.3; y < 2.6; y += 0.35) mesh(roundedBox(0.5, 0.04, 0.04, 0.01), clay(0x8a6a44), 0, y, 0, ladder);
const kids = [0, 1, 2].map((i) => { const p = person(KID(i)); street.add(p.g); const b = bucket(); street.add(b); return { p, b }; });
const town = [0, 1, 2, 3].map((i) => { const p = person(TOWN(i)); street.add(p.g); return p; });
const horse = makeHorse(); street.add(horse.g); const cart = new THREE.Group(); street.add(cart); mesh(roundedBox(0.9, 0.35, 1.3, 0.06), clay(0x6a4a2e), 0, 0.55, 0, cart); for (const sx of [-1, 1]) mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.06, 16), clay(0x3a2a1e), sx * 0.5, 0.32, 0, cart).rotation.z = Math.PI / 2; for (const sx of [-1, 1]) mesh(roundedBox(0.04, 0.04, 1.1, 0.01), clay(0x6a4a2e), sx * 0.3, 0.6, 1.1, cart);
// snowflakes
const flakes = []; { const r = rng(77); for (let i = 0; i < 70; i++) flakes.push({ m: blob(0.025, clay(0xffffff, { bump: 0.1, glow: 0xffffff, glowI: 0.8 }), 0, 0, 0, street), x: (r() - 0.5) * 8, z: -10 + r() * 14, y0: r() * 6, sp: 0.4 + r() * 0.4 }); }
// splash drop (ECU)
const bigDrop = blob(0.045, MOL2, 0, -60, 0, street, 0.9, 1.3, 0.9); const puddle = blob(0.5, MOL2, 0, -60, 0, street, 1, 0.06, 1); const crown = []; for (let i = 0; i < 8; i++) crown.push(blob(0.03, MOL, 0, -60, 0, street));
const boot = new THREE.Group(); street.add(boot); blob(0.16, clay(0x2a1e16), 0, 0.07, 0.06, boot, 0.8, 0.5, 1.5); capsule(0.1, 0.25, clay(0x34343c), boot).position.set(0, 0.3, -0.02);

// ---- the wave ----
const wave = new THREE.Group(); street.add(wave);
const wshape = new THREE.Shape(); wshape.moveTo(-4, 0); wshape.lineTo(-4, 0.5); wshape.quadraticCurveTo(-1.6, 0.62, -0.6, 0.9); wshape.quadraticCurveTo(-0.1, 1.04, 0.35, 0.96);
wshape.quadraticCurveTo(0.7, 0.88, 0.62, 0.72); wshape.quadraticCurveTo(0.5, 0.62, 0.3, 0.7); wshape.quadraticCurveTo(0.12, 0.74, 0.14, 0.58); wshape.quadraticCurveTo(0.2, 0.3, 0.62, 0.08); wshape.lineTo(0.7, 0); wshape.lineTo(-4, 0);
const WGEO = new THREE.ExtrudeGeometry(wshape, { depth: 1, steps: 1, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.05, bevelSegments: 4, curveSegments: 20 });
const WAVEM = new THREE.MeshStandardMaterial({ color: 0x5a260a, roughness: 0.12, metalness: 0.12, bumpMap: clay(0xffffff).bumpMap, bumpScale: 1.0 }); const wbody = new THREE.Mesh(WGEO, WAVEM); wbody.castShadow = true; wbody.receiveShadow = true; wbody.rotation.y = -Math.PI / 2; wave.add(wbody);
const wblobs = []; { const r = rng(12); for (let i = 0; i < 16; i++) wblobs.push({ m: blob(1, i % 4 ? WAVEM : MOL2, 0, 0, 0, wave), u: r(), a: r(), s: 0.7 + r() * 0.6 }); }
const lipTube = []; for (let i = 0; i < 4; i++) { const c = capsule(1, 1, WAVEM, wave); c.rotation.z = Math.PI / 2; lipTube.push(c); }
const strands = []; { const r = rng(14); for (let i = 0; i < 14; i++) strands.push({ m: blob(1, WAVEM, 0, 0, 0, wave), u: r(), l: 0.08 + r() * 0.14 }); }
const sheet = mesh(roundedBox(1, 1, 1, 0.08), MOL, 0, 0, 0, wave);
const flood = mesh(roundedBox(9, 0.3, 40, 0.1), MOL, 0, -60, -10, street);
const lumps = []; { const r = rng(31); for (let i = 0; i < 12; i++) lumps.push({ m: blob(0.25 + r() * 0.35, MOL, 0, -60, 0, street, 1.3, 0.18, 1.1), x: (r() - 0.5) * 6, z: -14 + r() * 17 }); }
function setWave(zf, h, t, width = 6.4) { wave.visible = true;
  wbody.scale.set(h, h, width); wbody.position.set(width / 2, 0, zf - 0.7 * h);
  wblobs.forEach((b, i) => { const x = -width / 2 + b.u * width, w = Math.sin(t * 5 + i * 1.3);
    b.m.position.set(x, h * (0.12 + 0.5 * b.a) + w * 0.04 * h, zf - 0.02 * h - b.a * 0.12 * h); b.m.scale.set(width / 7 * b.s, h * 0.16 * b.s, h * 0.1); });
  lipTube.forEach((c, i) => { const w = Math.sin(t * 4 + i * 2); c.position.set(-width / 2 + (i + 0.5) * width / 4, h * (0.86 + 0.03 * w), zf - 0.1 * h + 0.03 * h * w); c.scale.set(h * 0.13, width / 4 * 0.75, h * 0.13); });
  strands.forEach((s, i) => { const x = -width / 2 + s.u * width, l = s.l * (1 + 0.3 * Math.sin(t * 4 + i)); s.m.position.set(x, h * (0.7 - l * 0.5), zf - 0.13 * h); s.m.scale.set(h * 0.022, h * l * 0.5, h * 0.022); });
  const back = zf - 4.6 * h, L = back - (TANK.z + 1); sheet.visible = L > 0.3; sheet.position.set(0, h * 0.25, back - L / 2); sheet.scale.set(width, h * 0.5, Math.max(0.3, L)); }
function hideWave() { wave.visible = false; }

// ================= TANK TOP (syrup surface) =================
const top = new THREE.Scene(); lights(top, { sky: 0xffe8c8, ground: 0x3a2010, key: 0xffe0b0, keyI: 2.4, pos: [3, 8, 2], fill: 0.5 }); rim(top, 0xffc070, 1.2, [-4, 3, -4]);
backdrop(top, '#7d93a3', '#cfd7dc', -20, 60, 40);
mesh(roundedBox(30, 0.4, 30, 0.15), snowM, 0, -3.335, 0, top);
const syrupTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#3a1a08'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 26; i++) { g.strokeStyle = i % 2 ? 'rgba(214,168,63,0.22)' : 'rgba(20,8,2,0.5)'; g.lineWidth = 6 + (i % 4) * 4; g.beginPath(); for (let a = 0; a < 7; a += 0.05) { const r = 20 + i * 9 + Math.sin(a * 3 + i) * 6; const x = 256 + Math.cos(a + i * 0.3) * r, y = 256 + Math.sin(a + i * 0.3) * r; a ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const syrup = mesh(new THREE.CircleGeometry(2.95, 64), new THREE.MeshStandardMaterial({ map: syrupTex, roughness: 0.12, metalness: 0.1, bumpMap: clay(0xffffff).bumpMap, bumpScale: 0.6 }), 0, 0, 0, top); syrup.rotation.x = -Math.PI / 2;
const rimT = mesh(new THREE.CylinderGeometry(3.05, 3.05, 3.4, 48, 1, true), STEEL, 0, -1.6, 0, top); mesh(new THREE.TorusGeometry(3.05, 0.08, 10, 64), clay(0x5c6468, { rough: 0.4 }), 0, 0.12, 0, top).rotation.x = Math.PI / 2;
const topW = person(WORKER); topW.g.position.set(0, 0.12, -3.25); top.add(topW.g); mesh(roundedBox(2.4, 0.08, 0.5, 0.02), clay(0x6a6e70), 0, 0.1, -3.3, top);

// ================= THERMOMETER =================
const thermo = new THREE.Scene(); lights(thermo, { sky: 0xe8f0f6, ground: 0x6a5040, key: 0xfff0d8, keyI: 2.0, pos: [3, 4, 5], fill: 0.8 }); rim(thermo, 0xffd28a, 1.0, [-3, 3, -3]);
backdrop(thermo, '#8fa3b0', '#dfe5e8', -4, 30, 20);
mesh(roundedBox(4, 4, 0.2, 0.05), BRICKS[1], 0, 1.4, -0.6, thermo);
const board = mesh(roundedBox(0.5, 1.6, 0.06, 0.05), clay(0xe8dcc6), 0, 1.3, -0.45, thermo);
for (let i = 0; i < 9; i++) mesh(roundedBox(i % 2 ? 0.08 : 0.14, 0.015, 0.01, 0.004), clay(0x29231f), 0.12, 0.7 + i * 0.15, -0.41, thermo);
const glass = mesh(new THREE.CapsuleGeometry(0.05, 1.25, 8, 16), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, roughness: 0.05 }), 0, 1.33, -0.38, thermo);
blob(0.08, clay(0xc8201e, { rough: 0.3 }), 0, 0.68, -0.38, thermo); const merc = mesh(new THREE.CylinderGeometry(0.025, 0.025, 1, 12), clay(0xc8201e, { rough: 0.3 }), 0, 0.7, -0.38, thermo);
mesh(roundedBox(4, 0.25, 0.8, 0.05), snowM, 0, 3.35, -0.3, thermo); const icicles = []; for (let i = 0; i < 6; i++) icicles.push(mesh(new THREE.ConeGeometry(0.04, 0.4 - (i % 3) * 0.08, 10), new THREE.MeshStandardMaterial({ color: 0xdff2ff, transparent: true, opacity: 0.8, roughness: 0.05 }), -1.0 + i * 0.4, 3.0, 0.05, thermo));
icicles.forEach((c) => (c.rotation.x = Math.PI)); const tdrop = blob(0.03, new THREE.MeshStandardMaterial({ color: 0xdff2ff, transparent: true, opacity: 0.8, roughness: 0.05 }), 0, -60, 0, thermo, 0.9, 1.3, 0.9);

// ================= COURT =================
const court = new THREE.Scene(); lights(court, { sky: 0xffe8c8, ground: 0x5a3a28, key: 0xffe2b8, keyI: 2.7, pos: [2.5, 5, 4], fill: 0.9 }); rim(court, 0xd6a83f, 1.4, [-3, 4, -4]);
const PANEL = texMat((g, w, h) => { g.fillStyle = '#4a2c1a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#6a4228'; g.lineWidth = 10; for (let x = 20; x < w; x += 128) g.strokeRect(x, 30, 100, h - 60); }, 512, 512, { repeat: [3, 1] });
mesh(roundedBox(12, 0.4, 12, 0.15), clay(0x3a2214, { bump: 0.5 }), 0, -0.335, 0, court); mesh(roundedBox(10, 5, 0.2, 0.05), PANEL, 0, 2.3, -2.6, court);
mesh(roundedBox(2.8, 1.25, 0.9, 0.06), clay(0x5a341e), 0, 0.62, -1.4, court); mesh(roundedBox(3.0, 0.1, 1.0, 0.04), clay(0x6a4228), 0, 1.28, -1.4, court); 
for (const x of [-1.8, 1.8]) { mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.6, 8), clay(0x29231f), x, 1.6, -1.2, court); blob(0.12, clay(0xffe0a0, { glow: 0xffb850, glowI: 0.9 }), x, 1.95, -1.2, court); }
const JG = person(JUDGE); JG.g.position.set(0, 0.75, -1.95); court.add(JG.g);
const gavel = new THREE.Group(); court.add(gavel); capsule(0.018, 0.26, clay(0x5a341e), gavel).position.y = -0.13; const gh = mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.16, 16), clay(0x4a2a16), 0, -0.29, 0, gavel); gh.rotation.z = Math.PI / 2;
mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.04, 16), clay(0x4a2a16), 0.25, 1.35, -1.15, court);
const LW = person(OWNER); court.add(LW.g);
const bombPaper = (() => { const c = document.createElement('canvas'); c.width = 240; c.height = 320; const g = c.getContext('2d'); g.fillStyle = '#f3ead2'; g.fillRect(0, 0, 240, 320);
  g.fillStyle = '#7f878c'; g.fillRect(60, 120, 120, 150); g.fillStyle = '#29231f'; g.beginPath(); g.arc(120, 150, 44, 0, 7); g.fill(); g.strokeStyle = '#29231f'; g.lineWidth = 7; g.beginPath(); g.moveTo(140, 110); g.quadraticCurveTo(170, 70, 150, 50); g.stroke();
  g.fillStyle = '#e0702a'; g.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, r = i % 2 ? 10 : 22; g.lineTo(150 + Math.cos(a) * r, 46 + Math.sin(a) * r); } g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.56), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9, side: THREE.DoubleSide })); m.castShadow = true; return m; })();
court.add(bombPaper);

// ================= DESK (engineer + blueprint) =================
const desk = new THREE.Scene(); lights(desk, { sky: 0xe8f0f6, ground: 0x3a2a20, key: 0xfff0d8, keyI: 2.0, pos: [2, 5, 3], fill: 0.7 }); rim(desk, 0x8fc0d0, 1.0, [-3, 3, -3]);
mesh(roundedBox(10, 0.4, 10, 0.15), clay(0x4a3a2e), 0, -0.335, 0, desk); mesh(roundedBox(8, 4, 0.15, 0.06), clay(0x8a9ea6, { bump: 0.4 }), 0, 1.8, -1.4, desk);
mesh(roundedBox(1.6, 0.08, 0.9, 0.03), clay(0x6a4a2e), 0, 0.74, -0.1, desk); mesh(roundedBox(1.5, 0.7, 0.8, 0.04), clay(0x5a3e26), 0, 0.36, -0.12, desk);
const bpTex = (() => { const c = document.createElement('canvas'); c.width = 512; c.height = 360; const g = c.getContext('2d'); g.fillStyle = '#1f4f7a'; g.fillRect(0, 0, 512, 360); g.strokeStyle = 'rgba(255,255,255,0.15)'; g.lineWidth = 1; for (let x = 0; x < 512; x += 16) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 360); g.stroke(); } for (let y = 0; y < 360; y += 16) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); }
  g.strokeStyle = '#eaf4ff'; g.lineWidth = 4; g.strokeRect(150, 80, 200, 220); g.beginPath(); g.ellipse(250, 80, 100, 22, 0, 0, 7); g.stroke(); g.beginPath(); g.ellipse(250, 300, 100, 22, 0, 0, Math.PI); g.stroke();
  g.lineWidth = 2; for (let y = 120; y < 300; y += 40) { g.beginPath(); g.moveTo(150, y); g.lineTo(350, y); g.stroke(); } g.beginPath(); g.moveTo(380, 80); g.lineTo(380, 300); g.stroke(); g.beginPath(); g.moveTo(370, 80); g.lineTo(390, 80); g.moveTo(370, 300); g.lineTo(390, 300); g.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const bp = mesh(new THREE.PlaneGeometry(0.9, 0.63), new THREE.MeshStandardMaterial({ map: bpTex, roughness: 0.9 }), 0, 0.83, -0.05, desk); bp.rotation.x = -Math.PI / 2;
const sig = []; for (let i = 0; i < 10; i++) { const s = capsule(0.006, 0.03, clay(0x0e1a2a), desk); s.rotation.set(Math.PI / 2, 0, 0.9 * Math.sin(i * 1.7)); s.position.set(0.12 + i * 0.022, 0.835, 0.16 + Math.sin(i * 2.1) * 0.012); s.visible = false; sig.push(s); }
const ENG = person(ENGINEER); ENG.g.position.set(0, 0, -0.85); desk.add(ENG.g);
const pen2 = capsule(0.009, 0.13, clay(0x1a1a1a), desk); const stamp = new THREE.Group(); desk.add(stamp); mesh(new THREE.CylinderGeometry(0.035, 0.05, 0.12, 16), clay(0xa64b2a), 0, 0.12, 0, stamp); blob(0.05, clay(0xa64b2a), 0, 0.2, 0, stamp); mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.03, 24), clay(0x29231f), 0, 0.03, 0, stamp);
const inkTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.strokeStyle = '#b0281e'; g.lineWidth = 9; g.beginPath(); g.arc(64, 64, 52, 0, 7); g.stroke(); g.lineWidth = 12; g.beginPath(); g.moveTo(36, 66); g.lineTo(56, 88); g.lineTo(94, 40); g.stroke(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const ink = mesh(new THREE.PlaneGeometry(0.15, 0.15), new THREE.MeshBasicMaterial({ map: inkTex, transparent: true, opacity: 0 }), 0.02, 0.834, 0.08, desk); ink.rotation.x = -Math.PI / 2;

// ================= SHOTS =================
const SH = [
  { t: [0.00, 1.45], sc: street, id: 'hookECU', cam: [[0.2, 0.95, -0.85], [0.18, 0.9, -0.7]], look: [[0, 1.75, -3.2], [0, 1.85, -3.2]], fov: 36 },
  { t: [1.45, 3.08], sc: street, id: 'hookWide', cam: [[1.9, 0.8, 3.4], [1.7, 0.9, 3.9]], look: [[-0.6, 2.5, -5], [-0.6, 2.7, -5]], fov: 40 },
  { t: [3.08, 4.39], sc: street, id: 'crash', cam: [[0.0, 0.8, 5.2], [0.0, 0.75, 5.4]], look: [[0, 2.0, -2], [0, 2.4, -2]], fov: 40 },
  { t: [4.39, 6.03], sc: street, id: 'drip', cam: [[0.45, 0.42, 1.55], [0.4, 0.38, 1.4]], look: [[0, 0.08, 0.45], [0, 0.06, 0.45]], fov: 32 },
  { t: [6.03, 8.43], sc: street, id: 'harbor', cam: [[0.6, 6.0, 7.0], [0.3, 3.4, 4.0]], look: [[0, 2.6, -16], [0, 2.6, -16]], fov: 38 },
  { t: [8.43, 12.03], sc: street, id: 'tank', cam: [[1.6, 0.45, -10.2], [1.4, 0.5, -10.6]], look: [[0, 3.0, -17], [0, 6.0, -17]], fov: 40 },
  { t: [12.03, 15.37], sc: top, id: 'syrup', cam: [[0.0, 6.2, 1.2], [0.0, 3.8, 0.6]], look: [[0, 0, -0.4], [0, 0, -0.3]], fov: 40 },
  { t: [15.37, 18.95], sc: street, id: 'leaks', cam: [[1.9, 1.15, -12.0], [1.8, 1.1, -12.3]], look: [[-0.3, 1.0, -13.6], [-0.3, 1.0, -13.6]], fov: 38 },
  { t: [18.95, 20.33], sc: street, id: 'fix', cam: [[1.95, 1.17, -11.0], [1.9, 1.15, -11.15]], look: [[1.55, 1.08, -12.2], [1.55, 1.08, -12.2]], fov: 32 },
  { t: [20.33, 23.82], sc: street, id: 'paint', cam: [[0.9, 1.7, -9.4], [0.6, 1.8, -9.8]], look: [[-0.2, 1.8, -14], [-0.2, 1.9, -14]], fov: 40 },
  { t: [23.82, 25.50], sc: thermo, id: 'thermo', cam: [[0.55, 1.6, 1.6], [0.45, 1.5, 1.3]], look: [[0, 1.6, -0.4], [0, 1.4, -0.4]], fov: 36 },
  { t: [25.50, 26.74], sc: street, id: 'burst', cam: [[1.6, 1.4, -7.2], [1.5, 1.4, -7.6]], look: [[0, 3.4, -15], [0, 3.4, -15]], fov: 42 },
  { t: [26.74, 28.23], sc: street, id: 'wave1', cam: [[0.3, 8.6, -5.2], [0.2, 8.2, -5.8]], look: [[0, 1.0, -14], [0, 1.0, -13]], fov: 40 },
  { t: [28.23, 32.09], sc: street, id: 'wave2', cam: [[0.3, 0.9, 1.6], [0.2, 0.95, 4.4]], look: [[0, 1.7, -4], [0, 1.8, -2]], fov: 42 },
  { t: [32.09, 33.93], sc: street, id: 'house', cam: [[-1.4, 1.5, 1.8], [-1.3, 1.5, 1.4]], look: [[1.4, 1.8, -6.0], [1.6, 1.5, -5.0]], fov: 40 },
  { t: [33.93, 37.27], sc: street, id: 'bridge', cam: [[1.4, 1.7, -3.4], [1.1, 1.8, -4.0]], look: [[0, 2.6, -9.5], [0, 2.4, -9.5]], fov: 42 },
  { t: [37.27, 39.27], sc: street, id: 'trapped', cam: [[0.4, 1.3, 2.3], [0.3, 1.25, 2.0]], look: [[0, 0.55, -0.8], [0, 0.5, -0.8]], fov: 40 },
  { t: [39.27, 41.87], sc: street, id: 'sink', cam: [[1.3, 1.15, 0.9], [1.2, 1.05, 0.7]], look: [[0.6, 0.6, -0.6], [0.6, 0.5, -0.6]], fov: 34 },
  { t: [41.87, 46.14], sc: court, id: 'blame', cam: [[-0.5, 1.3, 3.0], [-0.3, 1.3, 2.6]], look: [[0.3, 1.15, 0], [0.3, 1.2, 0]], fov: 40 },
  { t: [46.14, 49.19], sc: court, id: 'judge', cam: [[0.3, 1.25, 0.9], [0.25, 1.2, 0.6]], look: [[0, 1.75, -1.95], [0, 1.75, -1.95]], fov: 40 },
  { t: [49.19, 51.10], sc: street, id: 'wreck', cam: [[1.0, 3.0, -11.2], [0.7, 2.6, -11.8]], look: [[0, 0.8, -17], [0, 0.8, -17]], fov: 40 },
  { t: [51.10, 53.21], sc: desk, id: 'rules', cam: [[0.0, 1.55, 1.9], [0.0, 1.5, 1.6]], look: [[0, 0.95, -0.3], [0, 0.95, -0.3]], fov: 40 },
  { t: [53.21, 56.37], sc: desk, id: 'stamp', cam: [[0.15, 1.3, 0.5], [0.1, 1.2, 0.42]], look: [[0, 0.78, 0.0], [0, 0.78, 0.0]], fov: 36 },
  { t: [56.37, 60.10], sc: street, id: 'end', cam: [[0.2, 3.8, 5.0], [0.5, 1.3, 3.4]], look: [[0, 0.5, -6], [0.3, 0.7, -2]], fov: 40 },
];

function streetReset() {
  hideWave(); away(flood); lumps.forEach((l) => away(l.m)); away(bigDrop); away(puddle); crown.forEach(away); away(boot);
  [W1, OW, PT, ...town].forEach((p) => { poseReset(p); away(p.g); }); kids.forEach(({ p, b }) => { poseReset(p); away(p.g); away(b); }); away(horse.g); away(cart); away(brushG); away(ladder);
  drops.forEach(away); rivets.forEach((r) => away(r.m)); streaks.forEach((s) => (s.visible = true));
  segs.forEach((s) => { s.pv.position.set(0, 0, 0); s.pv.rotation.set(0, 0, 0); s.m.material = STEEL; }); roof.position.set(0, TANK.h + 0.45, 0); roof.rotation.set(0, 0, 0); tankFill.visible = false;
  wooden.userData.body.scale.set(1, 1, 1); wooden.userData.body.position.y = 1.3; wooden.userData.body.rotation.set(0, 0, 0); wooden.userData.roof.position.y = 3.1; wooden.userData.roof.rotation.set(0, Math.PI / 4, 0);
  cols.forEach((c) => c.rotation.set(0, 0, 0)); deck.forEach((d, i) => { d.position.y = 3.4; d.rotation.set(0, 0, 0); }); train.position.set(0.6, 3.55, 0); train.rotation.set(0, 0, 0);
  SL.key.intensity = 2.1; SL.hemi.intensity = 0.85; SR.intensity = 1.3;
}
function snow(t, on = true) { flakes.forEach((f) => { if (!on) return away(f.m); const y = ((f.y0 - t * f.sp) % 6 + 6) % 6; f.m.position.set(f.x + Math.sin(t + f.y0) * 0.2, y, f.z); }); }
function burstSegs(a) { segs.forEach((s, i) => { const d = a * (1.2 + (i % 3) * 0.5); const fr = Math.abs(Math.sin(s.th)) > 0.3 && Math.sin(s.th) > 0 ? 1.6 : 1; s.pv.position.set(Math.cos(s.th) * d * fr, 0, Math.sin(s.th) * d * fr); s.pv.rotation.set(Math.sin(s.th) * a * 0.55, 0, -Math.cos(s.th) * a * 0.55); }); roof.position.y = TANK.h + 0.45 + a * 2.5; roof.rotation.z = a * 0.8; if (a > 0.6) away(roof); }
function floodOn(level) { flood.position.set(0, level - 0.15, -8); lumps.forEach((l, i) => l.m.position.set(l.x, level - 0.05, l.z)); }

window.draw = (k) => {
  const t = k / FPS; const S = SH.find((s) => t >= s.t[0] && t < s.t[1]) || SH[SH.length - 1];
  const q = (t - S.t[0]) / (S.t[1] - S.t[0]), u = ease(q), s = t - S.t[0];
  let C = lerp3(S.cam[0], S.cam[1], u), L = lerp3(S.look[0], S.look[1], u), fov = S.fov, shake = 0;

  if (S.sc === street) {
    streetReset(); const pre = ['harbor', 'tank', 'leaks', 'fix', 'paint', 'burst'].includes(S.id); snow(t, !['crash','trapped','sink','hookECU','wave2','drip'].includes(S.id));
    if (S.id === 'hookECU') { setWave(lerp(-6.2, -5.0, u), 5.2, t); W1.g.position.set(0, 0, -2); W1.g.rotation.y = 0.25; W1.head.rotation.y = -0.5; look(W1, -0.6, 1); browDown(W1, -0.6); mouthShape(W1, 1.3, lerp(0.8, 2.4, u)); W1.head.rotation.x = -0.35; W1.arms[0].rotation.set(-0.4, 0, -0.5); W1.arms[1].rotation.set(-0.4, 0, 0.5);
      SL.key.intensity = lerp(2.1, 1.0, u); SL.hemi.intensity = lerp(0.85, 0.6, u); W1.g.position.z = -2 + Math.sin(t * 30) * 0.004; }
    if (['hookECU','hookWide','crash','wave1','wave2','house','burst'].includes(S.id)) SR.intensity = 2.4;
    if (S.id === 'hookWide' || S.id === 'crash') { const zf = S.id === 'hookWide' ? lerp(-7.5, -4.2, u) : lerp(-2.4, 3.6, u); const h = S.id === 'hookWide' ? 5.0 : 4.2; setWave(zf, h, t); burstSegs(1); floodOn(0.15);
      [W1, ...town].forEach((p, i) => { p.g.position.set(-1.2 + i * 0.6, 0, lerp(-2.4, 0.6, q) + (i % 2) * 0.5 - (S.id === 'crash' ? 3 : 0)); p.g.rotation.y = 0; run(p, t + i, 14, 0.8); look(p, 0, 0); browDown(p, -0.6); mouthShape(p, 1.2, 2.0); p.arms[0].rotation.z = -0.5; p.arms[1].rotation.z = 0.5; blink(p, k, i); });
      SL.key.intensity = 1.4; if (S.id === 'crash') { shake = 0.04 * u; SL.key.intensity = lerp(1.4, 0.8, u); } }
    if (S.id === 'drip') {  const d = s - 0.55; if (s < 0.05) bigDrop.position.set(0.05, 0.75, 0.45); if (d < 0) bigDrop.position.set(0.05, lerp(0.75, 0.05, ease(s / 0.55) ** 1.4), 0.45);
      else { away(bigDrop); const a = Math.min(1, d / 0.25); puddle.position.set(0.05, 0.0, 0.45); puddle.scale.set(0.06 + a * 0.16, 0.012 + a * 0.008, 0.06 + a * 0.16); crown.forEach((c, i) => { const an = i / 8 * Math.PI * 2, b = Math.min(1, d / 0.35); c.position.set(0.05 + Math.cos(an) * (0.05 + b * 0.14), Math.sin(Math.min(1, d / 0.45) * Math.PI) * 0.09, 0.45 + Math.sin(an) * (0.05 + b * 0.14)); c.scale.setScalar(0.03 * (1 - b * 0.5)); }); } }
    if (pre) { // calm town
      if (S.id === 'harbor') { horse.g.position.set(-0.9, 0, lerp(-3, -1.4, q)); horse.g.rotation.y = 0; horseWalk(horse, t); cart.position.set(-0.9, 0, lerp(-3, -1.4, q) - 1.25);
        town.forEach((p, i) => { p.g.position.set(1.0 - (i % 2) * 0.4, 0, -4 - i * 2.2 + (i % 2 ? q : -q) * 0.8); p.g.rotation.y = i % 2 ? 0 : Math.PI; run(p, t + i, 7, 0.35); blink(p, k, i); }); }
      if (S.id === 'tank') { W1.g.position.set(0.9, 0, -12.6); W1.g.rotation.y = Math.PI + 0.3; W1.head.rotation.x = -0.45; look(W1, 0, 1); }
      if (S.id === 'leaks' || S.id === 'fix' || S.id === 'paint') {
        kids.forEach(({ p, b }, i) => { if (S.id === 'paint' && i > 0) return; p.g.position.set(-0.75 + i * 0.6, 0, -13.35 + (i === 1 ? 0.15 : 0)); p.g.rotation.y = Math.PI + (i - 1) * 0.3; p.arms[1].rotation.set(-1.3, 0, 0.1); p.arms[0].rotation.set(-0.3, 0, -0.1);
          const hw = new THREE.Vector3(); p.arms[1].userData.hand.getWorldPosition(hw); b.position.set(hw.x, hw.y - 0.2, hw.z); look(p, 0, 1); p.head.rotation.x = -0.3; blink(p, k, i + 2); boil(p.g, k, 0.003, i); });
        drops.forEach((d, i) => { if (i > 4) return; const th = Math.PI / 2 + (i - 2) * 0.14; const ph = ((t * 0.9 + i * 0.29) % 1); d.position.set(TANK.x + Math.cos(th) * (TANK.r + 0.06), lerp(1.3, 0.35, ph * ph), TANK.z + Math.sin(th) * (TANK.r + 0.06)); });
        if (S.id === 'leaks') away(OW.g); else OW.g.position.set(1.55, 0, -12.2); OW.g.rotation.y = S.id === 'fix' ? 0.25 : -0.9; blink(OW, k, 4);
        if (S.id === 'fix') { mouthShape(OW, 1.5, 0.45); OW.mouth.rotation.z = 0.25; browDown(OW, 0.5); look(OW, 0.6, 0.2); OW.head.rotation.z = Math.sin(t * 3) * 0.05; OW.arms[0].rotation.set(-0.2, 0, -0.25); OW.arms[1].rotation.set(-0.9, 0, 0.6); }
        else OW.mouth.rotation.z = 0;
        if (S.id === 'paint') { OW.arms[0].rotation.set(-1.4, 0, -0.5); talkMouth(OW, t, true); look(OW, -0.6, 0.3);
          const pr = ease(q * 1.15); segs.forEach((sg) => { const d = Math.abs(Math.atan2(Math.sin(sg.th - Math.PI / 2), Math.cos(sg.th - Math.PI / 2))); if (d < pr * Math.PI * 0.9) sg.m.material = PAINT; });
          streaks.forEach((st, i) => (st.visible = Math.abs(i - 2) > pr * 3)); drops.forEach(away);
          ladder.position.set(-0.55, 0, -13.72); ladder.rotation.x = -0.12; PT.g.position.set(-0.55, 0.9, -13.45); PT.g.rotation.y = Math.PI; PT.legs[0].rotation.x = -0.5;
          PT.arms[1].rotation.set(-2.4 + Math.sin(t * 7) * 0.35, 0, 0.2); const hw = new THREE.Vector3(); PT.arms[1].userData.hand.getWorldPosition(hw); brushG.position.set(hw.x, hw.y + 0.05, hw.z - 0.05); brushG.rotation.set(0.3, 0, 0); }
      }
      if (S.id === 'burst') { const a = Math.max(0, s - 0.55); rivets.forEach((r, i) => { if (s < 0.15 + i * 0.012) return; const d = s - 0.15 - i * 0.012; r.m.position.set(Math.cos(r.th) * (TANK.r + d * r.v * 0.6), r.y + d * r.vy - d * d * 4, TANK.z + Math.sin(r.th) * (TANK.r + d * r.v * 0.6)); });
        burstSegs(Math.min(1, a * 1.4) * 0.35); if (s > 0.55) tankFill.visible = true; shake = s > 0.12 ? 0.05 : 0; SL.key.intensity = 2.1 + (s > 0.5 && s < 0.65 ? 2 : 0); }
    }
    if (S.id === 'wave1') { burstSegs(lerp(0.4, 1, u)); setWave(lerp(-13, -9.6, u), 5.4, t); floodOn(0.1); shake = 0.02; }
    if (S.id === 'wave2') { burstSegs(1); setWave(lerp(-8.8, -1.4, u), lerp(4.6, 3.7, u), t); floodOn(0.15);
      [W1, ...town].forEach((p, i) => { p.g.position.set(-1.3 + i * 0.65, 0, lerp(-1.2, 2.6, q) - (i % 2) * 0.7); p.g.rotation.y = 0.08 * (i - 2); run(p, t + i, 13, 0.8); browDown(p, -0.6); mouthShape(p, 1.2, 1.9); p.arms[0].rotation.z = -0.4; p.arms[1].rotation.z = 0.4; blink(p, k, i); });
      kids.forEach(({ p }, i) => { if (i) return; p.g.position.set(0.3, 0, lerp(-0.4, 2.9, q)); run(p, t + 5, 15, 0.8); mouthShape(p, 1.2, 1.9); browDown(p, -0.6); }); shake = 0.012; }
    if (S.id === 'house') { burstSegs(1); setWave(lerp(-9.5, -3.6, u), 3.6, t); floodOn(0.2); const c = ease((q - 0.55) / 0.35);
      wooden.userData.body.scale.y = lerp(1, 0.25, c); wooden.userData.body.position.y = lerp(1.3, 0.35, c); wooden.userData.body.rotation.z = c * 0.25; wooden.userData.roof.position.y = lerp(3.1, 0.9, c); wooden.userData.roof.rotation.z = c * 0.5; shake = c > 0 && c < 1 ? 0.03 : 0.01; }
    if (S.id === 'bridge') { burstSegs(1); hideWave(); floodOn(0.7); const c = ease((q - 0.2) / 0.55);
      cols[1].rotation.z = -c * 0.32; cols[2].rotation.z = c * 0.28; deck[1].position.y = 3.4 - c * 0.7; deck[1].rotation.z = Math.sin(t * 9) * 0.02 * c; deck[0].rotation.z = -c * 0.15; deck[2].rotation.z = c * 0.15;
      train.position.set(0.6 + c * 0.2, 3.55 - c * 0.75, 0); train.rotation.set(c * 0.25, 0, -c * 0.18); shake = c > 0.05 && c < 0.95 ? 0.025 : 0.008; }
    if (S.id === 'trapped' || S.id === 'sink') { burstSegs(1); floodOn(0.55); SL.key.intensity = 1.6;
      horse.g.position.set(-0.55, -0.12, -1.3); horse.g.rotation.y = 0.9; horseWalk(horse, t, 9, 0.2); horse.neck.rotation.x = -0.4 + Math.sin(t * 5) * 0.15; horse.head.rotation.x = Math.sin(t * 7) * 0.1;
      const sk = S.id === 'sink' ? ease(q) : 0; W1.g.position.set(0.6, lerp(-0.12, -0.5, sk), -0.6); W1.g.rotation.y = -0.3; browDown(W1, -0.7); mouthShape(W1, 1.2, 1.8 + Math.sin(t * 6) * 0.4); look(W1, -0.3, 0.6);
      W1.arms[0].rotation.set(-2.6 + Math.sin(t * 6) * 0.3, 0, -0.3); W1.arms[1].rotation.set(-2.2 + Math.sin(t * 6 + 2) * 0.3 * (1 - sk), 0, 0.4); blink(W1, k, 1); boil(W1.g, k, 0.006, 1); }
    if (S.id === 'wreck') { burstSegs(1.1); floodOn(0.12); segs.forEach((sg, i) => { sg.pv.rotation.x += 0.4 * Math.sin(i); }); tankFill.visible = false; SL.key.intensity = 1.7; SR.intensity = 1.8; }
    if (S.id === 'end') { burstSegs(1.1); floodOn(0.12); tankFill.visible = false; SL.key.intensity = 2.0; SL.hemi.intensity = 0.95; SR.intensity = 1.8;
      const d = s - 2.2; drops[0].position.set(0.3, d < 0 ? 2.6 : lerp(2.6, 0.15, Math.min(1, d / 0.7) ** 1.5), 1.6); drops[0].scale.set(0.05, d < 0 ? 0.05 + s * 0.015 : 0.08, 0.05);
      if (d > 0.7) { const a = Math.min(1, (d - 0.7) / 0.3); crown.forEach((c, i) => { const an = i / 8 * Math.PI * 2; c.position.set(0.3 + Math.cos(an) * (0.04 + a * 0.12), 0.15 + Math.sin(a * Math.PI) * 0.08, 1.6 + Math.sin(an) * (0.04 + a * 0.12)); c.scale.setScalar(0.025); }); } }
    boil(horse.g, k, 0.004, 3);
  }
  if (S.sc === top) { syrup.rotation.z = t * 0.25; poseReset(topW); topW.g.rotation.y = 0; topW.head.rotation.x = 0.5; look(topW, 0, -1); blink(topW, k, 2); }
  if (S.sc === thermo) { merc.scale.y = lerp(0.25, 1.05, u); merc.position.y = 0.7 + merc.scale.y * 0.5; icicles.forEach((c, i) => (c.scale.y = lerp(1, 0.55, u))); const ph = (s * 1.4) % 1; tdrop.position.set(-0.2, lerp(2.8, 0.2, ph * ph), 0.05); }
  if (S.sc === court) {
    poseReset(JG); poseReset(LW); LW.g.position.set(0.75, 0, 0.5); LW.g.rotation.y = -0.35; blink(JG, k, 3); blink(LW, k, 6);
    const hw = new THREE.Vector3();
    if (S.id === 'blame') { LW.arms[0].rotation.set(-1.9, 0, -0.3); LW.arms[1].rotation.set(-0.9 + Math.sin(t * 5) * 0.2, 0, 0.5); talkMouth(LW, t, true); browDown(LW, 0.6); look(LW, -0.5, 0.3);
      LW.arms[0].userData.hand.getWorldPosition(hw); bombPaper.position.set(hw.x, hw.y + 0.25, hw.z + 0.06); bombPaper.rotation.set(0, -0.2, 0.05); look(JG, 0.4, -0.3); browDown(JG, 0.3); JG.arms[1].rotation.set(-0.8, 0, 0.2); }
    else { const hit = s - 2.1; JG.arms[1].rotation.set(hit < 0 ? lerp(-1.0, -2.6, ease(s / 1.8)) : (hit < 0.12 ? lerp(-2.6, -1.25, hit / 0.12) : -1.25), 0, 0.15); browDown(JG, 0.8); look(JG, 0, -0.6); mouthShape(JG, 1.0, hit > 0 && hit < 0.5 ? 1.6 : 0.5);
      if (hit > 0 && hit < 0.25) shake = 0.03; LW.arms[0].rotation.set(-0.3, 0, -0.2); away(bombPaper); }
    JG.arms[1].userData.hand.getWorldPosition(hw); gavel.position.set(hw.x, hw.y, hw.z + 0.05); gavel.rotation.set(-0.2, 0, -0.4);
  }
  if (S.sc === desk) { poseReset(ENG); ENG.g.position.set(0, 0, -0.85); ENG.head.rotation.x = 0.35; look(ENG, 0, -1); blink(ENG, k, 5); browDown(ENG, 0.3);
    const signP = S.id === 'stamp' ? Math.min(1, s / 1.4) : 0; sig.forEach((g, i) => (g.visible = i < signP * sig.length));
    ENG.arms[1].rotation.set(-0.95, 0, 0.25); ENG.arms[0].rotation.set(-0.7, 0, -0.35);
    const ex = 0.12 + signP * 0.2; pen2.position.set(S.id === 'stamp' && s < 1.5 ? ex : 0.38, 0.84 + (S.id === 'stamp' && s < 1.5 ? Math.abs(Math.sin(t * 20)) * 0.01 : 0.04), 0.16); pen2.rotation.set(0.5, 0, 0.4);
    const d = s - 2.0; const sy = S.id !== 'stamp' ? 0.6 : (d < 0 ? lerp(0.6, 0.45, ease((s - 1.4) / 0.6)) : d < 0.1 ? lerp(0.45, 0.78, d / 0.1) : 0.78 + Math.min(0.25, (d - 0.3) * 0.8) * (d > 0.3 ? 1 : 0));
    stamp.position.set(0.02, sy, 0.08); ink.material.opacity = S.id === 'stamp' && d > 0.08 ? 0.85 : 0; if (d > 0.08 && d < 0.3) shake = 0.012; }

  if (shake) { const o = shakeOf(k, shake); C = [C[0] + o[0], C[1] + o[1], C[2]]; }
  cam.position.set(...C); cam.lookAt(...L); cam.fov = Math.min(70, fov * FOVK); cam.updateProjectionMatrix();
  renderer.render(S.sc, cam);
  return true;
};
window.ready = true;
