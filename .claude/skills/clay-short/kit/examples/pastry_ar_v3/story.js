// حرب الحلويات — The Pastry War (TOON v3, 24 fps). window.draw(j), t = j / 24.
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { SSAOPass } from 'three/addons/postprocessing/SSAOPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { THREE, rng, ease, lerp, lerp3, clay, mesh, roundedBox, blob, capsule, person, look, browDown, lidsDown, mouthShape, blink, talkMouth, lights } from './clay_lib.js';

const FOVK = 1.85, W = 1080, H = 1920, FPS = 24;
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H); renderer.setPixelRatio(1); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.25;
document.body.appendChild(renderer.domElement);
const cam = new THREE.PerspectiveCamera(40, W / H, 0.05, 400);
const F = (c, o = {}) => clay(c, o);
const SPHg = new THREE.SphereGeometry(1, 20, 14);
const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
const away = (o) => o.position.set(0, -300, 0);
const backOut = (x) => { x = Math.max(0, Math.min(1, x)); const c1 = 1.7, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const damp = (x, f = 14, d = 4) => (x <= 0 ? 0 : Math.sin(x * f) * Math.exp(-x * d));
function poseReset(p) { p.g.rotation.set(0, 0, 0); p.g.scale.setScalar(p.baseScale || 1); p.head.rotation.set(0, 0, 0); p.arms.forEach((a) => a.rotation.set(0, 0, 0)); p.legs.forEach((l) => l.rotation.set(0, 0, 0)); look(p, 0, 0); browDown(p, 0); lidsDown(p, 0); mouthShape(p, 1.1, 0.6); p.mouth.rotation.z = 0; }
function walk(p, t, sp = 8, amp = 0.45) { const s = Math.sin(t * sp); p.legs[0].rotation.x = s * amp; p.legs[1].rotation.x = -s * amp; p.arms[0].rotation.x = -s * amp * 0.8; p.arms[1].rotation.x = s * amp * 0.8; p.g.position.y += Math.abs(Math.cos(t * sp)) * 0.03; }
const breathe = (p, t, seed = 0) => { const b = Math.sin(t * 2.2 + seed) * 0.012; p.body.scale.y = 1 + b; };
const handPos = (p, i = 1) => { const v = new THREE.Vector3(); p.arms[i].userData.hand.getWorldPosition(v); return v; };
const catchlights = (p) => { const CL = new THREE.MeshBasicMaterial({ color: 0xffffff }); p.pupils.forEach((pp) => { const c = new THREE.Mesh(SPHg, CL); c.scale.setScalar(0.32); c.position.set(-0.35, 0.4, 1.05); c.userData.ink = true; pp.add(c); }); };

const S = new THREE.Scene(); S.background = new THREE.Color(0xf6d9b0);
const L = lights(S, { sky: 0xfff4e0, ground: 0x8a7050, key: 0xfff0d8, keyI: 2.5, pos: [6, 12, 9], fill: 1.3 });
L.key.shadow.camera.left = -10; L.key.shadow.camera.right = 10; L.key.shadow.camera.top = 12; L.key.shadow.camera.bottom = -8; L.key.shadow.camera.far = 70;
const RIM = new THREE.DirectionalLight(0xffe0b0, 1.1); RIM.position.set(-6, 6, -8); S.add(RIM); S.add(RIM.target);
const zones = {}; const zone = (n, x) => { const g = new THREE.Group(); g.position.set(x, 0, 0); S.add(g); zones[n] = g; return g; };

// ================= characters =================
const BAKER = person({ shirt: 0xf6f2ea, pants: 0x2a2a44, skin: 0xf2c4a4, hair: 0x1a120c, mustache: true }); catchlights(BAKER); S.add(BAKER.g);
{ const h = new THREE.Group(); h.position.set(0, 0.17, 0); BAKER.head.add(h); mesh(new THREE.CylinderGeometry(0.18, 0.16, 0.26, 20), F(0xfbfaf6), 0, 0.12, 0, h); for (let i = 0; i < 5; i++) blob(0.1, F(0xfbfaf6), Math.cos(i * 1.26) * 0.1, 0.3, Math.sin(i * 1.26) * 0.1, h, 1, 0.9, 1);
  for (const sx of [-1, 1]) { const c = mesh(new THREE.TorusGeometry(0.045, 0.014, 8, 16, Math.PI * 1.2), F(0x1a120c), sx * 0.09, -0.06, 0.21, BAKER.head); c.rotation.set(0, 0, sx > 0 ? -0.3 : Math.PI + 0.3); }
  mesh(roundedBox(0.34, 0.42, 0.05, 0.03), F(0xffffff), 0, 0.5, 0.15, BAKER.g); }
const SANTA = person({ shirt: 0x1f2f55, pants: 0xeeeae0, skin: 0xe0b08a, hair: 0x2a1e16 }); catchlights(SANTA); S.add(SANTA.g);
{ for (const sx of [-1, 1]) { blob(0.09, F(0xd6a83f, { rough: 0.3 }), sx * 0.2, 0.78, 0, SANTA.g, 1.3, 0.4, 1); for (let i = 0; i < 4; i++) mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.07, 4), F(0xd6a83f), sx * (0.2 + (i - 1.5) * 0.03), 0.72, 0.02, SANTA.g); }
  for (let i = 0; i < 5; i++) blob(0.018, F(0xd6a83f, { rough: 0.3 }), 0, 0.68 - i * 0.07, 0.15, SANTA.g); mesh(roundedBox(0.36, 0.06, 0.3, 0.02), F(0xb02a22), 0, 0.44, 0, SANTA.g);
  const bic = new THREE.Group(); bic.position.set(0, 0.2, -0.02); SANTA.head.add(bic); blob(0.36, F(0x141418), 0, 0.1, 0, bic, 1.0, 0.5, 0.28); const trim = mesh(new THREE.TorusGeometry(0.36, 0.014, 6, 28, Math.PI), F(0xd6a83f), 0, 0.02, 0.0, bic); trim.scale.set(1, 0.5, 1); blob(0.04, F(0xb02a22), 0, 0.3, 0.02, bic);
  for (const sx of [-1, 1]) blob(0.05, F(0x2a1e16), sx * 0.2, -0.04, 0.05, SANTA.head, 0.5, 1.3, 0.8); }
const peg = new THREE.Group(); SANTA.legs[0].add(peg); mesh(new THREE.CylinderGeometry(0.04, 0.03, 0.3, 10), F(0x9a6a3a), 0, -0.2, 0, peg); blob(0.045, F(0x5a3a22), 0, -0.36, 0, peg);
const realLeg = SANTA.legs[0].children.filter((c) => c !== peg);
const OFFICIAL = person({ shirt: 0x2a2a30, pants: 0x2a2a30, skin: 0xd8a070, hat: 'tophat', hair: 0x1a120c, mustache: true, glasses: true }); catchlights(OFFICIAL); S.add(OFFICIAL.g); mesh(roundedBox(0.08, 0.5, 0.31, 0.02), F(0x2f7a3a), 0.05, 0.58, 0.02, OFFICIAL.g).rotation.z = 0.6;
const ADMIRAL = person({ shirt: 0x1a2a5a, pants: 0x1a2a5a, skin: 0xf0c4a4, hair: 0xd8d8d8, mustache: true, beard: true, beardColor: 0xdddddd }); catchlights(ADMIRAL); S.add(ADMIRAL.g);
{ for (const sx of [-1, 1]) blob(0.09, F(0xd6a83f, { rough: 0.3 }), sx * 0.2, 0.78, 0, ADMIRAL.g, 1.3, 0.4, 1); const bic = new THREE.Group(); bic.position.set(0, 0.2, 0); ADMIRAL.head.add(bic); blob(0.32, F(0x141418), 0, 0.1, 0, bic, 1.0, 0.5, 0.28); blob(0.04, F(0x1f3a8a), 0.0, 0.25, 0.04, bic); }
const MOB = []; for (let i = 0; i < 9; i++) { const p = person({ shirt: [0xb04a2a, 0x3a6a4a, 0xd8b04a, 0x5a4a8a, 0xa83a5a, 0x4a7a9a][i % 6], pants: [0x4a3a2a, 0x2a2a3a][i % 2], skin: [0xc89060, 0xb07a4a, 0xd8a070][i % 3], hair: 0x1a120c, mustache: i % 2 === 0, hat: i % 3 === 0 ? 'field' : null, hatColor: 0xd8c08a }); catchlights(p); S.add(p.g); MOB.push(p); }
const SOLD = []; for (let i = 0; i < 6; i++) { const p = person({ shirt: 0x2f5a3a, pants: 0xeeeae0, skin: [0xc89060, 0xd8a070][i % 2], hat: 'kepi', hatColor: 0x2f5a3a, hair: 0x1a120c, mustache: i % 2 === 0 }); catchlights(p); S.add(p.g); SOLD.push(p); }
// props
const bigCannon = new THREE.Group(); { const b = mesh(new THREE.CylinderGeometry(0.22, 0.32, 2.4, 20), F(0x2a2e30, { rough: 0.35 }), 0, 0, 0, bigCannon); b.rotation.z = Math.PI / 2; mesh(new THREE.TorusGeometry(0.24, 0.05, 8, 20), F(0x3a3e40), 1.2, 0, 0, bigCannon).rotation.y = Math.PI / 2; blob(0.34, F(0x2a2e30), -1.25, 0, 0, bigCannon); }
const croissant = () => { const g = new THREE.Group(); for (let i = 0; i < 5; i++) { const a = (i - 2) * 0.42; blob(0.06 - Math.abs(i - 2) * 0.012, F(0xd8954a), Math.sin(a) * 0.12, 0, Math.cos(a) * 0.05 - 0.05, g, 1, 0.9, 1.3); } return g; };
const handCroissant = croissant(); S.add(handCroissant); S.add(bigCannon);
const invoice = new THREE.Group(); S.add(invoice); const invT = canvasTex(128, 512, (g, w, h) => { g.fillStyle = '#f6f0dc'; g.fillRect(0, 0, w, h); g.fillStyle = '#3a3026'; for (let y = 20; y < h - 40; y += 22) g.fillRect(14, y, 60 + (y * 7) % 40, 6); g.fillStyle = '#b02a22'; g.fillRect(14, h - 34, 100, 14); });
const invM = new THREE.MeshStandardMaterial({ map: invT, side: THREE.DoubleSide }); const invA = mesh(new THREE.PlaneGeometry(0.3, 0.6), invM, 0, -0.3, 0, invoice); const invB = mesh(new THREE.PlaneGeometry(0.3, 0.6), invM, 0, -0.9, 0, invoice); invA.userData.ink = invB.userData.ink = true;
const chest = new THREE.Group(); S.add(chest); mesh(roundedBox(0.6, 0.35, 0.4, 0.04), F(0x7a4a26), 0, 0.17, 0, chest); const lid = new THREE.Group(); lid.position.set(0, 0.35, -0.2); chest.add(lid); mesh(roundedBox(0.62, 0.1, 0.42, 0.04), F(0x6a3a1e), 0, 0.03, 0.2, lid); for (let i = 0; i < 20; i++) blob(0.06, F(0xf2c84a, { rough: 0.25, glow: 0xd6a83f, glowI: 0.4 }), (i % 5 - 2) * 0.11, 0.37 + ((i * 7) % 3) * 0.02, ((i / 5) | 0) * 0.09 - 0.14, chest, 1, 0.4, 1);
const coffin = new THREE.Group(); S.add(coffin); mesh(roundedBox(0.9, 0.3, 0.4, 0.05), F(0x4a2a16), 0, 0.15, 0, coffin); mesh(roundedBox(0.92, 0.06, 0.42, 0.03), F(0xd6a83f), 0, 0.3, 0, coffin);
const legInBox = new THREE.Group(); legInBox.position.set(0.3, 0.38, 0); coffin.add(legInBox); capsule(0.075, 0.3, F(0xeeeae0), legInBox).rotation.z = 1.2; blob(0.1, F(0x2a1a10), 0.2, 0.08, 0.02, legInBox, 1.4, 0.7, 1);
const looseLeg = new THREE.Group(); S.add(looseLeg); capsule(0.075, 0.35, F(0xeeeae0), looseLeg).rotation.z = Math.PI / 2; blob(0.1, F(0x2a1a10), 0.28, 0.0, 0.04, looseLeg, 1.4, 0.7, 1);
const rope = mesh(new THREE.CylinderGeometry(0.012, 0.012, 1, 6), F(0x8a6a3a), 0, -300, 0, S);
const shovels = []; for (let i = 0; i < 3; i++) { const g = new THREE.Group(); S.add(g); capsule(0.018, 0.9, F(0x8a6a3a), g); mesh(roundedBox(0.16, 0.2, 0.03, 0.02), F(0x8a9094), 0, -0.55, 0, g); shovels.push(g); }
const flashes = []; for (let i = 0; i < 5; i++) flashes.push(blob(0.45, new THREE.MeshBasicMaterial({ color: 0xffd060 }), 0, -300, 0, S));
const smoke = []; for (let i = 0; i < 16; i++) smoke.push(blob(1, F(0xc8c4bc, { opacity: 0.9 }), 0, -300, 0, S));
const flyCakes = []; for (let i = 0; i < 8; i++) { const c = i % 2 ? croissant() : (() => { const g = new THREE.Group(); mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.09, 16), F(0xf2a6c8), 0, 0, 0, g); blob(0.03, F(0xc8102e), 0, 0.06, 0, g); return g; })(); S.add(c); flyCakes.push(c); }
const glassBits = []; for (let i = 0; i < 12; i++) { const m = mesh(new THREE.TetrahedronGeometry(0.06), new THREE.MeshStandardMaterial({ color: 0xcfe8f2, transparent: true, opacity: 0.8, roughness: 0.1 }), 0, -300, 0, S); m.userData.ink = true; glassBits.push(m); }

// ================= TOWN (Mexico City street + pastry shop) =================
const town = zone('town', 0); mesh(roundedBox(40, 0.4, 40, 0.1), F(0xc8a878), 0, -0.2, 0, town);
const shopT = canvasTex(256, 128, (g, w, h) => { g.fillStyle = '#f7b6c8'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff6ea'; for (let x = 0; x < w; x += 32) g.fillRect(x, 0, 16, h * 0.25); });
const shop = new THREE.Group(); shop.position.set(0, 0, -2.2); town.add(shop);
mesh(roundedBox(3.6, 3.0, 2.0, 0.08), F(0xf7c8d4), 0, 1.5, -0.4, shop); mesh(roundedBox(3.8, 0.3, 2.2, 0.06), F(0xfff2e6), 0, 3.05, -0.4, shop);
const awning = mesh(new THREE.PlaneGeometry(3.8, 0.9, 8, 2), new THREE.MeshStandardMaterial({ map: shopT, side: THREE.DoubleSide }), 0, 2.45, 0.85, shop); awning.rotation.x = -0.6;
const window1 = mesh(new THREE.PlaneGeometry(1.4, 1.1), new THREE.MeshStandardMaterial({ color: 0xbfe0ee, transparent: true, opacity: 0.55, roughness: 0.05 }), -0.8, 1.25, 0.61, shop); window1.userData.ink = true;
mesh(roundedBox(0.8, 1.6, 0.06, 0.03), F(0x7a4a2e), 0.95, 0.8, 0.6, shop);
for (let i = 0; i < 6; i++) { const c = croissant(); c.position.set(-1.25 + (i % 3) * 0.42, 0.95 + Math.floor(i / 3) * 0.38, 0.5); shop.add(c); }
const signT = canvasTex(256, 256, (g) => { g.fillStyle = '#fff6ea'; g.beginPath(); g.arc(128, 128, 120, 0, 7); g.fill(); g.strokeStyle = '#c86a8a'; g.lineWidth = 12; g.stroke(); g.fillStyle = '#d8954a'; for (let i = 0; i < 5; i++) { const a = (i - 2) * 0.42; g.beginPath(); g.ellipse(128 + Math.sin(a) * 60, 140 - Math.cos(a) * 20, 30 - Math.abs(i - 2) * 6, 34, a, 0, 7); g.fill(); } });
const sign = mesh(new THREE.CircleGeometry(0.42, 40), new THREE.MeshStandardMaterial({ map: signT, side: THREE.DoubleSide }), 1.6, 2.6, 0.95, shop); sign.rotation.y = 0.4;
for (const [x, z, c] of [[-4.6, -2.6, 0xe8c48a], [4.6, -2.8, 0xa8d0c0], [-8.4, -3, 0xd8a8a0], [8.4, -3.2, 0xe8d8a0], [-12, -4, 0xb8c8e0], [12, -4, 0xe0b890]]) { mesh(roundedBox(3.4, 3.2 + (x % 3) * 0.3, 2, 0.06), F(c), x, 1.6, z, town); for (const dx of [-0.7, 0.7]) mesh(roundedBox(0.5, 0.7, 0.05, 0.02), F(0x2a3a44), x + dx, 1.9, z + 1.02, town); }
const pastryFlagT = canvasTex(96, 64, (g) => { ['#1f3a8a', '#f4f0e8', '#c8102e'].forEach((c, i) => { g.fillStyle = c; g.fillRect(i * 32, 0, 32, 64); }); });
const frFlag = mesh(new THREE.PlaneGeometry(0.5, 0.33), new THREE.MeshStandardMaterial({ map: pastryFlagT, side: THREE.DoubleSide }), -1.7, 2.9, 0.65, shop);
// ================= SEA (Veracruz + fortress) =================
const sea = zone('sea', 80); mesh(new THREE.PlaneGeometry(200, 200), F(0x1f7a8c, { rough: 0.25 }), 0, 0, -40, sea).rotation.x = -Math.PI / 2;
const fort = new THREE.Group(); fort.position.set(-3, 0, -14); sea.add(fort); mesh(roundedBox(9, 2.2, 5, 0.2), F(0xb8a888), 0, 1.0, 0, fort); for (let i = 0; i < 6; i++) mesh(roundedBox(0.6, 0.5, 0.6, 0.05), F(0xa89878), -3.8 + i * 1.5, 2.35, 2.2, fort); mesh(new THREE.CylinderGeometry(0.8, 1.0, 3.6, 16), F(0xb0a080), 3.6, 1.8, 0, fort);
const mxFlagT = canvasTex(96, 64, (g) => { ['#006847', '#f4f0e8', '#c8102e'].forEach((c, i) => { g.fillStyle = c; g.fillRect(i * 32, 0, 32, 64); }); g.fillStyle = '#8a5a2a'; g.beginPath(); g.arc(48, 32, 8, 0, 7); g.fill(); });
mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.2, 6), F(0x6a4a2e), 3.6, 4.6, 0, fort); mesh(new THREE.PlaneGeometry(1.0, 0.66), new THREE.MeshStandardMaterial({ map: mxFlagT, side: THREE.DoubleSide }), 4.1, 5.3, 0, fort);
function ship(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); sea.add(g); mesh(roundedBox(5, 1.1, 1.5, 0.4), F(0x29231f), 0, 0.3, 0, g); mesh(roundedBox(5.05, 0.2, 1.55, 0.08), F(0xe8e0d0), 0, 0.55, 0, g); for (let i = 0; i < 7; i++) mesh(roundedBox(0.16, 0.14, 0.05, 0.02), F(0x111111), -2 + i * 0.65, 0.3, 0.77, g);
  for (const [mx, h] of [[-1.5, 3], [0, 3.6], [1.5, 3]]) { mesh(new THREE.CylinderGeometry(0.05, 0.07, h, 8), F(0x5a3a26), mx, 0.85 + h / 2, 0, g); for (let j = 0; j < 2; j++) mesh(new THREE.PlaneGeometry(1.3 - j * 0.3, 0.85, 4, 2), new THREE.MeshStandardMaterial({ color: j ? 0xf4f0e8 : 0x1f3a8a, side: THREE.DoubleSide }), mx, 1.6 + j * 1.0, 0.05, g); }
  mesh(new THREE.PlaneGeometry(0.7, 0.46), new THREE.MeshStandardMaterial({ map: pastryFlagT, side: THREE.DoubleSide }), -2.5, 1.9, 0, g); return g; }
const ships = [ship(-2, 2), ship(4, -2), ship(9, 3)];
mesh(roundedBox(6, 0.3, 4, 0.06), F(0x9a7a52), 0, 0.15, 7.2, sea); for (let i = 0; i < 6; i++) mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.2, 8), F(0x6a4a2e), -2.8 + i * 1.1, -0.3, 9.1, sea);
// ================= OFFICE (tear invoice) =================
const office = zone('office', 160); mesh(roundedBox(14, 0.4, 14, 0.1), F(0x6a4a30), 0, -0.2, 0, office); mesh(roundedBox(10, 4, 0.2, 0.05), F(0xe0d0a8), 0, 2, -1.6, office); for (const x of [-3.2, 3.2]) mesh(roundedBox(0.2, 4, 8, 0.05), F(0xd8c8a0), x, 2, 2, office);
mesh(roundedBox(1.8, 0.08, 0.8, 0.03), F(0x5a3a22), 0, 0.76, -0.5, office); mesh(roundedBox(1.7, 0.72, 0.7, 0.04), F(0x4a2e1a), 0, 0.36, -0.55, office); mesh(new THREE.PlaneGeometry(0.9, 0.6), new THREE.MeshStandardMaterial({ map: mxFlagT }), -1.6, 2.4, -1.49, office);
// ================= CEMETERY =================
const cem = zone('cem', 240); mesh(roundedBox(40, 0.4, 40, 0.1), F(0x8aa85a), 0, -0.2, 0, cem); for (let i = 0; i < 8; i++) { const x = -6 + i * 1.7, z = -3 - (i % 2) * 1.5; mesh(roundedBox(0.5, 0.75, 0.14, 0.08), F(0xa8a8a0), x, 0.37, z, cem); mesh(roundedBox(0.06, 0.4, 0.06, 0.02), F(0xa8a8a0), x, 0.9, z, cem); }
const monument = new THREE.Group(); monument.position.set(0, 0, -0.8); cem.add(monument); mesh(roundedBox(1.0, 1.4, 0.6, 0.06), F(0xe8e4dc), 0, 0.7, 0, monument); mesh(new THREE.ConeGeometry(0.4, 0.8, 4), F(0xe8e4dc), 0, 1.8, 0, monument).rotation.y = Math.PI / 4;
const hole = blob(0.7, F(0x4a2e1a), 0, 0.0, 0.6, cem, 1.1, 0.12, 0.8); const dirt = blob(0.5, F(0x6a4a2a), 1.2, 0.0, 0.8, cem, 1.2, 0.5, 1);
for (let i = 0; i < 6; i++) { const r = rng(i + 5); const tr = new THREE.Group(); tr.position.set((r() - 0.5) * 24, 0, -8 - r() * 6); cem.add(tr); mesh(new THREE.CylinderGeometry(0.12, 0.18, 1.8, 10), F(0x6a4a2e), 0, 0.9, 0, tr); blob(1.1, F(0x3f7a3a), 0, 2.2, 0, tr, 1, 1.2, 1); }

// ================= toon conversion + ink =================
const gradMap = (() => { const d = new Uint8Array([70, 70, 70, 255, 160, 160, 160, 255, 255, 255, 255, 255]); const t = new THREE.DataTexture(d, 3, 1, THREE.RGBAFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const INK = new THREE.MeshBasicMaterial({ color: 0x15100c, side: THREE.BackSide }); const toonCache = new Map();
function toToon(m) { if (toonCache.has(m)) return toonCache.get(m); const keepMap = m.map && m.map.image && m.map.image.width > 64; const n = new THREE.MeshToonMaterial({ color: m.color, map: keepMap ? m.map : null, gradientMap: gradMap, side: m.side, emissive: m.emissive || new THREE.Color(0), emissiveIntensity: m.emissiveIntensity ?? 1, transparent: m.transparent, opacity: m.opacity }); toonCache.set(m, n); return n; }
function inkify(root) { const list = []; root.traverse((o) => { if (o.isMesh && !o.userData.ink) list.push(o); });
  for (const o of list) { if (o.material.isMeshBasicMaterial || o.material.isMeshToonMaterial) continue; o.material = toToon(o.material); const gp = o.geometry.parameters || {};
    if (o.geometry.type === 'PlaneGeometry' || o.geometry.type === 'CircleGeometry' || (gp.width || 0) > 30) continue; o.geometry.computeBoundingSphere(); const ws = new THREE.Vector3(); o.getWorldScale(ws); const r = o.geometry.boundingSphere.radius * Math.max(ws.x, ws.y, ws.z); if (r < 0.012 || r > 14) continue;
    const ol = new THREE.Mesh(o.geometry, INK); ol.userData.ink = true; ol.castShadow = false; ol.scale.setScalar(1 + Math.min(0.12, 0.018 / Math.max(r, 0.05))); o.add(ol); } }
const dust = []; { const r = rng(5); for (let i = 0; i < 50; i++) { const m = new THREE.Mesh(SPHg, new THREE.MeshBasicMaterial({ color: 0xfff4d8, transparent: true, opacity: 0.5 })); m.scale.setScalar(0.008 + r() * 0.01); m.userData = { ink: true, x: (r() - 0.5) * 4, y: r() * 2.6, z: (r() - 0.5) * 3 + 0.5, s: 0.1 + r() * 0.15, ph: r() * 6 }; S.add(m); dust.push(m); } }
inkify(S);
const composer = new EffectComposer(renderer); composer.setSize(W, H); composer.addPass(new RenderPass(S, cam));
const ssao = new SSAOPass(S, cam, W, H); ssao.kernelRadius = 0.18; ssao.minDistance = 0.001; ssao.maxDistance = 0.06; composer.addPass(ssao);
const bokeh = new BokehPass(S, cam, { focus: 2.0, aperture: 0.0016, maxblur: 0.008 }); composer.addPass(bokeh);
composer.addPass(new UnrealBloomPass(new THREE.Vector2(W, H), 0.22, 0.5, 0.88)); composer.addPass(new OutputPass());
composer.addPass(new ShaderPass({ uniforms: { tDiffuse: { value: null } }, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }', fragmentShader: 'uniform sampler2D tDiffuse; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); vec3 x = c.rgb; x = mix(vec3(dot(x, vec3(0.299,0.587,0.114))), x, 1.12); x = x * vec3(1.03, 1.0, 0.96) + vec3(0.01, 0.0, 0.02); float v = smoothstep(1.15, 0.35, length(vUv - 0.5) * 1.4); x *= mix(0.82, 1.0, v); gl_FragColor = vec4(x, c.a); }' }));

// ================= SHOTS (seconds = voice timeline) =================
const SH = [
  { t: [0.00, 3.94], z: 'town', id: 'hook', cam: [[-1.3, 1.45, 5.6], [-1.0, 1.5, 6.2]], look: [[-0.1, 1.2, 0.0], [-0.1, 1.3, -0.4]], fov: 36, ap: 0.0012 },
  { t: [3.94, 6.39], z: 'town', id: 'year', cam: [[0.0, 5.5, 11], [0.0, 3.4, 8.5]], look: [[0, 1.4, -2], [0, 1.4, -2]], fov: 40, ap: 0.0006 },
  { t: [6.39, 10.69], z: 'town', id: 'riot', cam: [[1.8, 1.4, 4.2], [1.2, 1.5, 3.6]], look: [[-0.4, 1.2, -1.2], [-0.4, 1.2, -1.2]], fov: 40, ap: 0.0009 },
  { t: [10.69, 17.34], z: 'town', id: 'invoice', cam: [[0.9, 1.5, 3.0], [0.6, 1.4, 2.4]], look: [[0, 1.2, 0.3], [0, 1.15, 0.3]], fov: 36, ap: 0.0018 },
  { t: [17.34, 19.91], z: 'office', id: 'tear', cam: [[0.7, 1.55, 1.3], [0.5, 1.5, 1.1]], look: [[0, 1.35, -0.9], [0, 1.35, -0.9]], fov: 34, ap: 0.002 },
  { t: [19.91, 23.91], z: 'sea', id: 'ships', cam: [[2, 2.6, 15], [0.5, 2.2, 12.5]], look: [[3, 1.5, 0], [3, 1.5, -1]], fov: 40, ap: 0.0005 },
  { t: [23.91, 27.77], z: 'sea', id: 'battle', cam: [[-11, 4.2, 13], [-10, 3.8, 11]], look: [[-2, 1.2, -6], [-2, 1.4, -7]], fov: 40, ap: 0.0004 },
  { t: [27.77, 32.31], z: 'town', id: 'santa', cam: [[0.6, 1.5, 6.6], [0.4, 1.3, 5.6]], look: [[0, 1.0, 3.8], [0, 0.8, 3.8]], fov: 36, ap: 0.0018 },
  { t: [32.31, 36.96], z: 'sea', id: 'pay', cam: [[1.4, 1.6, 9.4], [1.0, 1.5, 8.8]], look: [[0, 1.0, 6.8], [0, 1.0, 6.8]], fov: 36, ap: 0.0016 },
  { t: [36.96, 41.21], z: 'town', id: 'think', cam: [[0.9, 1.4, 6.4], [0.5, 1.35, 5.4]], look: [[0, 1.1, 3.8], [0, 1.15, 3.8]], fov: 34, ap: 0.0022 },
  { t: [41.21, 44.24], z: 'town', id: 'funeral', cam: [[2.2, 1.7, 5.4], [1.4, 1.6, 5.6]], look: [[-1.0, 1.2, 2.2], [0.4, 1.2, 2.2]], fov: 38, ap: 0.0012 },
  { t: [44.24, 46.61], z: 'cem', id: 'dig', cam: [[1.8, 1.8, 4.2], [1.4, 1.6, 3.6]], look: [[0, 0.6, 0.6], [0, 0.6, 0.6]], fov: 38, ap: 0.001 },
  { t: [46.61, 49.00], z: 'town', id: 'drag', cam: [[1.4, 1.3, 6.2], [1.2, 1.25, 6.0]], look: [[0, 0.8, 1.6], [0, 0.8, 2.4]], fov: 38, ap: 0.001 },
  { t: [49.00, 51.80], z: 'town', id: 'end', cam: [[0.9, 1.5, 3.4], [0.5, 1.45, 2.6]], look: [[0, 1.3, 0.6], [0, 1.35, 0.6]], fov: 34, ap: 0.0022 },
];
const ALL = [BAKER, SANTA, OFFICIAL, ADMIRAL, ...MOB, ...SOLD];
function resetAll() { ALL.forEach((p) => { poseReset(p); away(p.g); }); [handCroissant, bigCannon, invoice, chest, coffin, looseLeg, rope, ...shovels, ...flashes, ...smoke, ...flyCakes, ...glassBits].forEach(away); invA.visible = invB.visible = true; invoice.scale.set(1, 1, 1);
  peg.visible = false; realLeg.forEach((m) => (m.visible = true)); window1.visible = true; L.key.intensity = 2.5; L.hemi.intensity = 1.3; lid.rotation.x = 0; legInBox.visible = true; }

window.draw = (j) => {
  const t = j / FPS; const sh = SH.find((s) => t >= s.t[0] && t < s.t[1]) || SH[SH.length - 1];
  const q = (t - sh.t[0]) / (sh.t[1] - sh.t[0]), u = ease(q), s = t - sh.t[0], kk = Math.floor(j / 2), X = zones[sh.z].position.x;
  let C = lerp3(sh.cam[0], sh.cam[1], u), Lk = lerp3(sh.look[0], sh.look[1], u), fov = sh.fov, shake = 0;
  resetAll(); C = [C[0] + X, C[1], C[2]]; Lk = [Lk[0] + X, Lk[1], Lk[2]];
  L.key.target.position.set(X, 0, 0); L.key.position.set(X + 6, 12, 9); RIM.position.set(X - 6, 6, -8); RIM.target.position.set(X, 0, 0);
  S.background.setHex({ town: 0xf6d9b0, sea: 0xa8d4ec, office: 0xe0d0a8, cem: 0xc8dcea }[sh.z]);
  const at = (p, x, z, ry = 0) => { p.g.position.set(X + x, 0, z); p.g.rotation.y = ry; blink(p, kk, p.seed % 7); breathe(p, t, p.seed); };

  if (sh.id === 'hook') { at(BAKER, -0.2, 0.2, 0.25); BAKER.arms[1].rotation.set(-1.2, 0, 0.3); BAKER.g.updateMatrixWorld(true); const h = handPos(BAKER, 1); handCroissant.position.set(h.x, h.y + 0.05, h.z + 0.05);
    const turn = Math.max(0, (s - 1.9) / 0.5); BAKER.head.rotation.y = -0.7 * backOut(turn); browDown(BAKER, turn > 0 ? -0.8 : 0.2); mouthShape(BAKER, 1.2, turn > 0 ? 1.8 : 0.5); look(BAKER, turn > 0 ? -0.9 : 0.4, 0.1);
    // a French warship cannon pushes into frame from the left
    const ci = backOut(Math.min(1, s / 1.0)); bigCannon.position.set(X - 0.9 - (1 - ci) * 1.5, 1.05, 3.0 + (1 - ci) * 1.5); bigCannon.rotation.set(0, Math.PI / 2 - 0.25, 0.06); if (s > 2.05 && s < 2.25) shake = 0.02; }
  if (sh.id === 'year') { at(BAKER, 0.6, 0.6, 0); BAKER.arms[0].rotation.set(-0.4, 0, -1.6 + Math.sin(t * 5) * 0.2); mouthShape(BAKER, 1.4, 0.5); MOB.slice(0, 4).forEach((p, i) => { at(p, -5 + i * 0.9 + q * 2, 1.5 + (i % 2) * 0.4, Math.PI / 2); walk(p, t + i, 7, 0.35); }); }
  if (sh.id === 'riot') { MOB.slice(0, 6).forEach((p, i) => { at(p, -2.2 + i * 0.75, 0.4 + (i % 2) * 0.5, Math.PI); p.arms[1].rotation.set(-2.6 + Math.sin(t * 9 + i) * 0.5, 0, 0.3); p.arms[0].rotation.set(-1.5 + Math.sin(t * 8 + i * 2) * 0.4, 0, -0.3); p.g.position.y = Math.abs(Math.sin(t * 7 + i)) * 0.06; });
    const br = s > 0.8; window1.visible = !br; if (br) glassBits.forEach((g, i) => { const d = s - 0.8; const r = rng(i + 3); g.position.set(X - 0.8 + (r() - 0.5) * 1.2, Math.max(0.03, 1.25 + (r() - 0.3) * 2.5 * d - 4.9 * d * d), -1.6 + r() * 2.2 * d); g.rotation.set(t * 5 + i, t * 3, 0); });
    flyCakes.forEach((c, i) => { const ph = ((s * 0.9 + i * 0.13) % 1.0); const r = rng(i + 11); c.position.set(X - 1.4 + r() * 2.5 + ph * (r() - 0.5) * 2, 1.0 + Math.sin(ph * Math.PI) * 1.6, -1.6 + ph * 2.2); c.rotation.set(t * 4 + i, t * 3, 0); });
    if (Math.abs(s - 0.8) < 0.15) shake = 0.035; }
  if (sh.id === 'invoice') { at(BAKER, 0, 0.3, 0); BAKER.arms[1].rotation.set(-1.4, 0, 0.15); BAKER.arms[0].rotation.set(-0.9, 0, -0.5 + Math.sin(t * 6) * 0.2); BAKER.g.updateMatrixWorld(true); const h = handPos(BAKER, 1);
    const unroll = backOut(Math.min(1, s / 0.9)); invoice.position.set(h.x, h.y + 0.05, h.z + 0.08); invoice.scale.y = unroll * (s > 3.6 ? 1.6 : 1); talkMouth(BAKER, t, s < 3.6); browDown(BAKER, 0.6); look(BAKER, -0.2, 0);
    if (s > 3.9) { mouthShape(BAKER, 1.4, 0.4); BAKER.mouth.rotation.z = 0.25; browDown(BAKER, -0.3); look(BAKER, 0.6, 0.2); } }
  if (sh.id === 'tear') { at(OFFICIAL, 0, -1.25, 0); OFFICIAL.arms.forEach((a, i) => a.rotation.set(-1.75, 0, (i ? 1 : -1) * 0.25)); OFFICIAL.g.updateMatrixWorld(true); const h0 = handPos(OFFICIAL, 0), h1 = handPos(OFFICIAL, 1);
    const tr = Math.max(0, (s - 1.55) / 0.35); invoice.position.set((h0.x + h1.x) / 2, h0.y + 0.25, h0.z + 0.1); invoice.scale.y = 0.6; invA.position.x = -0.16 * Math.min(1, tr) - 0.0; invB.position.set(0.16 * Math.min(1, tr), -0.3, 0); invB.rotation.z = -0.3 * Math.min(1, tr); invA.rotation.z = 0.3 * Math.min(1, tr);
    OFFICIAL.arms[0].rotation.z = -0.25 - tr * 0.5; OFFICIAL.arms[1].rotation.z = 0.25 + tr * 0.5; browDown(OFFICIAL, 0.8); mouthShape(OFFICIAL, 1.0, tr > 0 ? 1.4 : 0.4); if (tr > 0 && tr < 0.5) shake = 0.015; }
  if (sh.id === 'ships') ships.forEach((g, i) => { g.position.set(lerp(18, -2 + i * 5.5, ease(Math.min(1, q * 1.2 + i * 0.05))), Math.sin(t * 1.4 + i) * 0.06, [2, -2, 3][i]); g.rotation.set(Math.sin(t + i) * 0.02, -0.15, Math.sin(t * 1.2 + i) * 0.03); });
  if (sh.id === 'battle') { ships.forEach((g, i) => { g.position.set(-2 + i * 5.5, Math.sin(t * 1.4 + i) * 0.06, [2, -2, 3][i]); g.rotation.set(0, -0.15, Math.sin(t * 1.2 + i) * 0.03); });
    const hits = [0, 0.99, 2.08]; hits.forEach((h, i) => { const d = s - h; if (d >= 0 && d < 0.35) { flashes[i].position.set(X - 2 + i * 5.5 - 2, 0.5, [2, -2, 3][i] - 0.8); flashes[i].scale.setScalar(0.45 * (1 + d * 3)); shake = 0.04; } if (d >= 0) for (let k = 0; k < 4; k++) { const m = smoke[i * 4 + k]; m.position.set(X - 3 + (k - 1.5) * 1.6 + i * 0.6, 2.2 + d * 0.8 + k * 0.2, -11.5); m.scale.setScalar(0.7 + d * 0.5); } }); }
  if (sh.id === 'santa') { at(SANTA, 0, 3.8, 0); const rev = s > 3.36; peg.visible = rev; realLeg.forEach((m) => (m.visible = !rev));
    if (!rev) { for (let k = 0; k < 8; k++) { const m = smoke[k]; const r = rng(k + 2); m.position.set(X + (r() - 0.5) * 2.2, 0.3 + r() * 1.6, 3.2 - r() * 1.0); m.scale.setScalar(Math.max(0.05, 0.28 + Math.min(1, s / 1.5) * 0.2 - Math.max(0, s - 2.4) * 0.35)); } browDown(SANTA, 0.8); SANTA.arms[1].rotation.set(-1.8, 0, 0.3); mouthShape(SANTA, 1.2, 1.0); }
    else { const d = s - 3.36; look(SANTA, 0, -1); SANTA.head.rotation.x = 0.4 * backOut(d / 0.4); browDown(SANTA, -0.9); mouthShape(SANTA, 1.0, 2.0); SANTA.arms.forEach((a, i) => a.rotation.set(-0.3, 0, (i ? 1 : -1) * 0.9)); SANTA.g.rotation.z = Math.sin(t * 6) * 0.04; } }
  if (sh.id === 'pay') { at(ADMIRAL, 0.8, 6.8, -0.6); at(OFFICIAL, -0.8, 6.8, 0.6); ADMIRAL.g.position.y = OFFICIAL.g.position.y = 0.3; ADMIRAL.arms[1].rotation.set(-0.9, 0, 0.3); mouthShape(ADMIRAL, 1.4, 0.4); ADMIRAL.mouth.rotation.z = -0.2; look(ADMIRAL, -0.5, -0.3);
    chest.position.set(X, 0.3, 7.15); lid.rotation.x = -1.6 * backOut(Math.max(0, (s - 0.9) / 0.5)); OFFICIAL.head.rotation.x = 0.2; browDown(OFFICIAL, -0.5); lidsDown(OFFICIAL, 0.3); mouthShape(OFFICIAL, 0.9, 0.3);
  }
  if (sh.id === 'think') { at(SANTA, 0, 3.8, 0.1); peg.visible = true; realLeg.forEach((m) => (m.visible = false)); SANTA.arms[1].rotation.set(-2.0, 0, 0.5); SANTA.head.rotation.z = 0.12; look(SANTA, 0.6, 0.6); browDown(SANTA, 0.4);
    peg.rotation.x = s > 2.6 ? Math.abs(Math.sin(t * 8)) * 0.15 : 0; if (s > 3.4) { browDown(SANTA, -0.6); mouthShape(SANTA, 1.5, 0.6); SANTA.mouth.rotation.z = 0.2; look(SANTA, 0, 0); } }
  if (sh.id === 'funeral') { const x0 = lerp(-2.6, 0.8, q);
    coffin.position.set(X + x0, 1.15, 2.2); coffin.rotation.y = 0; SOLD.slice(0, 4).forEach((p, i) => { at(p, x0 - 0.3 + (i % 2) * 0.6, 1.75 + Math.floor(i / 2) * 0.9, Math.PI / 2); walk(p, t + i * 0.2, 6, 0.3); p.arms.forEach((a) => a.rotation.set(-2.8, 0, 0)); });
    SOLD.slice(4).forEach((p, i) => { at(p, 1.6 + i * 0.7, 0.6, -0.2); p.arms[1].rotation.set(-0.3, 0, 2.35); });
    at(SANTA, 2.8, 1.0, -0.4); peg.visible = true; realLeg.forEach((m) => (m.visible = false)); SANTA.arms[1].rotation.set(-0.3, 0, 2.35); browDown(SANTA, -0.4); lidsDown(SANTA, 0.4); mouthShape(SANTA, 1.2, 0.3);
    MOB.slice(0, 3).forEach((p, i) => { at(p, -3.6 + i * 0.7, -0.6, 0.3); lidsDown(p, 0.5); browDown(p, -0.6); }); }
  if (sh.id === 'dig') { MOB.slice(0, 3).forEach((p, i) => { at(p, -0.8 + i * 0.8, 0.0 + (i === 1 ? -0.4 : 0), 0); const dg = Math.sin(t * 7 + i * 2); p.arms.forEach((a) => a.rotation.set(-1.0 + dg * 0.5, 0, 0)); p.g.updateMatrixWorld(true); const h = handPos(p, 1); shovels[i].position.set(h.x, h.y - 0.1, h.z + 0.25); shovels[i].rotation.set(0.8 + dg * 0.4, 0, 0); browDown(p, 0.9); mouthShape(p, 1.2, 1.3 + dg * 0.3); });
    if (s > 1.6) { looseLeg.position.set(X + 0.1, 0.25 + backOut((s - 1.6) / 0.4) * 0.9, 0.7); looseLeg.rotation.z = (s - 1.6) * 4; } }
  if (sh.id === 'drag') { const z = lerp(0.4, 2.8, q); MOB.slice(0, 4).forEach((p, i) => { at(p, (i % 2) * 0.7 - 0.35, z - Math.floor(i / 2) * 0.8, 0); walk(p, t + i, 9, 0.6); p.arms[1].rotation.set(-2.6 + Math.sin(t * 9 + i) * 0.3, 0, 0.2); mouthShape(p, 1.3, 1.6); });
    MOB[2].arms[0].rotation.set(0.7, 0, -0.2); MOB[2].g.updateMatrixWorld(true); const h = handPos(MOB[2], 0); const lp = new THREE.Vector3(X + 1.0, 0.1, z - 1.1);
    looseLeg.position.copy(lp); looseLeg.rotation.set(0, Math.PI / 2, Math.sin(t * 12) * 0.2); const mid = h.clone().add(lp).multiplyScalar(0.5); rope.position.copy(mid); rope.scale.y = h.distanceTo(lp); rope.lookAt(h); rope.rotateX(Math.PI / 2); }
  if (sh.id === 'end') { at(BAKER, 0, 0.6, 0); BAKER.arms[1].rotation.set(-1.4, 0, 0.1); BAKER.g.updateMatrixWorld(true); const h = handPos(BAKER, 1); handCroissant.position.set(h.x, h.y + 0.06, h.z + 0.12);
    mouthShape(BAKER, 1.5, 0.5); BAKER.mouth.rotation.z = 0.25; if (s > 1.4 && s < 1.9) { BAKER.lids[0].position.y = 0.08; } browDown(BAKER, -0.2); BAKER.head.rotation.z = 0.08; }

  dust.forEach((d) => { const u2 = d.userData; d.position.set(X + u2.x + Math.sin(t * 0.7 + u2.ph) * 0.2, (u2.y + t * u2.s) % 2.8, Lk[2] + u2.z + Math.cos(t * 0.5 + u2.ph) * 0.2); d.visible = sh.z === 'town' || sh.z === 'cem'; });
  if (shake) { const r = rng(j * 97 + 3); C = [C[0] + (r() - 0.5) * shake, C[1] + (r() - 0.5) * shake, C[2]]; }
  { const hh = 0.012; C = [C[0] + Math.sin(t * 1.3) * hh + Math.sin(t * 2.9) * hh * 0.5, C[1] + Math.sin(t * 1.7 + 1) * hh * 0.8, C[2]]; }
  { const dv = [C[0] - Lk[0], C[1] - Lk[1], C[2] - Lk[2]]; const dl = Math.hypot(...dv); if (dl < 3.5) { const kf = 1 + 0.4 * (1 - dl / 3.5); C = [Lk[0] + dv[0] * kf, Lk[1] + dv[1] * kf, Lk[2] + dv[2] * kf]; } }
  cam.position.set(...C); cam.lookAt(...Lk); cam.fov = Math.min(88, fov * FOVK); cam.updateProjectionMatrix();
  bokeh.uniforms.focus.value = cam.position.distanceTo(new THREE.Vector3(...Lk)); bokeh.uniforms.aperture.value = sh.ap;
  composer.render(); return true;
};
window.ready = true;
