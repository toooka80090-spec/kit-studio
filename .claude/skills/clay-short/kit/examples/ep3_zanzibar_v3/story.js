// زنجبار 1896 (TOON v3, 24 fps). window.draw(j), t = j / 24.
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { SSAOPass } from 'three/addons/postprocessing/SSAOPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { THREE, rng, ease, lerp, lerp3, clay, mesh, roundedBox, blob, capsule, person, look, browDown, lidsDown, mouthShape, blink, talkMouth, lights, palm } from './clay_lib.js';

const FOVK = 1.85, W = 1080, H = 1920, FPS = 24;
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H); renderer.setPixelRatio(1); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.25;
document.body.appendChild(renderer.domElement);
const cam = new THREE.PerspectiveCamera(40, W / H, 0.05, 500);
const F = (c, o = {}) => clay(c, o); const SPHg = new THREE.SphereGeometry(1, 20, 14);
const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
const away = (o) => o.position.set(0, -300, 0);
const backOut = (x) => { x = Math.max(0, Math.min(1, x)); const c1 = 1.7, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
function poseReset(p) { p.g.rotation.set(0, 0, 0); p.head.rotation.set(0, 0, 0); p.arms.forEach((a) => a.rotation.set(0, 0, 0)); p.legs.forEach((l) => l.rotation.set(0, 0, 0)); look(p, 0, 0); browDown(p, 0); lidsDown(p, 0); mouthShape(p, 1.1, 0.6); p.mouth.rotation.z = 0; if (p.hem) p.hem.rotation.set(0, 0, 0); }
function walk(p, t, sp = 8, amp = 0.45) { const s = Math.sin(t * sp); p.legs[0].rotation.x = s * amp; p.legs[1].rotation.x = -s * amp; p.arms[0].rotation.x = -s * amp * 0.8; p.arms[1].rotation.x = s * amp * 0.8; p.g.position.y += Math.abs(Math.cos(t * sp)) * 0.03; }
const handPos = (p, i = 1) => { const v = new THREE.Vector3(); p.arms[i].userData.hand.getWorldPosition(v); return v; };
const catchlights = (p) => { const CL = new THREE.MeshBasicMaterial({ color: 0xffffff }); p.pupils.forEach((pp) => { const c = new THREE.Mesh(SPHg, CL); c.scale.setScalar(0.32); c.position.set(-0.35, 0.4, 1.05); c.userData.ink = true; pp.add(c); }); };

const S = new THREE.Scene(); S.background = new THREE.Color(0xa8dcf0);
const L = lights(S, { sky: 0xfff4e0, ground: 0x8a7050, key: 0xfff0d8, keyI: 2.5, pos: [6, 12, 9], fill: 1.3 });
L.key.shadow.camera.left = -12; L.key.shadow.camera.right = 12; L.key.shadow.camera.top = 12; L.key.shadow.camera.bottom = -10; L.key.shadow.camera.far = 90;
const RIM = new THREE.DirectionalLight(0xffe0b0, 1.1); RIM.position.set(-6, 6, -8); S.add(RIM); S.add(RIM.target);
const zones = {}; const zone = (n, x) => { const g = new THREE.Group(); g.position.set(x, 0, 0); S.add(g); zones[n] = g; return g; };

// ---------- people ----------
const SULTAN = person({ shirt: 0xf2ece0, pants: 0xf2ece0, skin: 0xb07a4a, hat: 'turban', hatColor: 0xf6f2ea, hair: 0x1a120c, beard: true, beardColor: 0x1a120c, mustache: true }); catchlights(SULTAN); S.add(SULTAN.g);
blob(0.04, F(0xc8102e, { rough: 0.25 }), 0, 0.22, 0.2, SULTAN.head); mesh(roundedBox(0.36, 0.07, 0.3, 0.03), F(0xd6a83f), 0, 0.44, 0, SULTAN.g); for (const sx of [-1, 1]) blob(0.05, F(0xd6a83f, { rough: 0.3 }), sx * 0.2, 0.78, 0, SULTAN.g, 1.3, 0.4, 1);
const BRIT = person({ shirt: 0x1a2a5a, pants: 0xf2efe6, skin: 0xf4cbb0, hair: 0xb08a4a, mustache: true }); catchlights(BRIT); S.add(BRIT.g);
{ const h = new THREE.Group(); h.position.set(0, 0.17, 0); BRIT.head.add(h); blob(0.23, F(0xf4f0e6), 0, 0.06, 0, h, 1, 0.8, 1.1); mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.025, 28), F(0xf4f0e6), 0, -0.02, 0, h); mesh(new THREE.CylinderGeometry(0.235, 0.235, 0.04, 24), F(0x1a2a5a), 0, 0.0, 0, h); for (const sx of [-1, 1]) blob(0.07, F(0xd6a83f), sx * 0.2, 0.78, 0, BRIT.g, 1.3, 0.4, 1); }
const CLERK = person({ shirt: 0x6a4a3a, pants: 0x6a4a3a, robe: 0x6a4a3a, skin: 0xa87444, hat: 'fez', hair: 0x1a120c, mustache: true, glasses: true }); catchlights(CLERK); S.add(CLERK.g);
const GUARDS = [0, 1, 2].map((i) => { const p = person({ shirt: 0xb02a22, pants: 0xf4f0e6, skin: [0xa87444, 0x9a6a3a, 0xb07a4a][i], hat: 'fez', hair: 0x1a120c, mustache: i !== 1 }); catchlights(p); S.add(p.g); return p; });
const SAILORS = [0, 1].map((i) => { const p = person({ shirt: 0xf4f0e6, pants: 0x1a2a5a, skin: 0xf4cbb0, hair: 0x6a4a2a, hat: 'kepi', hatColor: 0xf4f0e6 }); catchlights(p); S.add(p.g); return p; });

// ---------- props ----------
const throne = new THREE.Group(); S.add(throne); { const G = F(0xd6a83f, { rough: 0.3 }), R = F(0xa8202a); mesh(roundedBox(1.0, 0.45, 0.8, 0.06), G, 0, 0.22, 0, throne); mesh(roundedBox(0.9, 0.12, 0.7, 0.05), R, 0, 0.5, 0.02, throne); mesh(roundedBox(1.0, 1.5, 0.15, 0.06), G, 0, 1.15, -0.36, throne); mesh(roundedBox(0.8, 1.1, 0.06, 0.05), R, 0, 1.15, -0.27, throne); for (const sx of [-1, 1]) mesh(roundedBox(0.12, 0.35, 0.75, 0.05), G, sx * 0.5, 0.65, 0, throne); blob(0.12, G, 0, 1.95, -0.36, throne); }
function ship(flagT) { const g = new THREE.Group(); mesh(roundedBox(5, 1.1, 1.5, 0.4), F(0x2a2e34), 0, 0.3, 0, g); mesh(roundedBox(5.05, 0.2, 1.55, 0.08), F(0xe8e0d0), 0, 0.55, 0, g); mesh(roundedBox(1.8, 0.9, 1.2, 0.1), F(0xe8e0d0), 0.6, 1.1, 0, g); for (const x of [0.1, 1.1]) mesh(new THREE.CylinderGeometry(0.2, 0.24, 1.6, 14), F(0xc8a06a), x, 2.1, 0, g); mesh(new THREE.CylinderGeometry(0.05, 0.06, 3.4, 8), F(0x5a3a26), -1.2, 2.3, 0, g);
  const gun = new THREE.Group(); gun.position.set(-1.9, 0.85, 0); g.add(gun); mesh(roundedBox(0.6, 0.35, 0.6, 0.08), F(0x3a3e44), 0, 0, 0, gun); const b = mesh(new THREE.CylinderGeometry(0.06, 0.08, 1.4, 10), F(0x2a2e30), -0.7, 0.05, 0, gun); b.rotation.z = Math.PI / 2; const fl = blob(0.3, new THREE.MeshBasicMaterial({ color: 0xffd060 }), -1.5, 0.05, 0, gun, 1.6, 1, 1); fl.userData.ink = true;
  mesh(new THREE.PlaneGeometry(0.8, 0.5), new THREE.MeshStandardMaterial({ map: flagT, side: THREE.DoubleSide }), -1.65, 3.6, 0, g); g.userData = { gun, fl }; return g; }
const ukT = canvasTex(256, 160, (g, w, h) => { g.fillStyle = '#1f3a7a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#f4f0e8'; g.lineWidth = 30; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, h); g.moveTo(w, 0); g.lineTo(0, h); g.stroke(); g.strokeStyle = '#c8102e'; g.lineWidth = 10; g.stroke(); g.fillStyle = '#f4f0e8'; g.fillRect(w / 2 - 26, 0, 52, h); g.fillRect(0, h / 2 - 26, w, 52); g.fillStyle = '#c8102e'; g.fillRect(w / 2 - 16, 0, 32, h); g.fillRect(0, h / 2 - 16, w, 32); });
const ships = [ship(ukT), ship(ukT), ship(ukT)]; ships.forEach((s2) => S.add(s2));
function makeClock() { const clock = new THREE.Group(); { mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.08, 40), F(0xf2ead8), 0, 0, 0, clock).rotation.x = Math.PI / 2; mesh(new THREE.TorusGeometry(0.5, 0.05, 8, 40), F(0x2a2a2a), 0, 0, 0, clock); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; mesh(roundedBox(0.03, 0.08, 0.02, 0.01), F(0x29231f), Math.sin(a) * 0.4, Math.cos(a) * 0.4, 0.05, clock).rotation.z = -a; }
  const hh = new THREE.Group(); hh.position.z = 0.06; clock.add(hh); mesh(roundedBox(0.045, 0.24, 0.02, 0.01), F(0x29231f), 0, 0.1, 0, hh); const mh = new THREE.Group(); mh.position.z = 0.07; clock.add(mh); mesh(roundedBox(0.035, 0.36, 0.02, 0.01), F(0xb02a22), 0, 0.17, 0, mh); clock.userData = { hh, mh }; } return clock; }
const clock = makeClock();
const invT = canvasTex(128, 512, (g, w, h) => { g.fillStyle = '#f6f0dc'; g.fillRect(0, 0, w, h); g.fillStyle = '#1f3a7a'; g.fillRect(10, 10, w - 20, 26); g.fillStyle = '#3a3026'; for (let y = 50; y < h - 50; y += 22) g.fillRect(14, y, 60 + (y * 7) % 40, 6); g.fillStyle = '#b02a22'; g.fillRect(14, h - 34, 100, 14); });
const bill = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.9), new THREE.MeshStandardMaterial({ map: invT, side: THREE.DoubleSide })); bill.userData.ink = true; S.add(bill);
const zzz = []; for (let i = 0; i < 3; i++) { const m = blob(0.05 + i * 0.02, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 }), 0, -300, 0, S); m.userData.ink = true; zzz.push(m); }
const smoke = []; for (let i = 0; i < 16; i++) smoke.push(blob(1, F(0x8a8a8a, { opacity: 0.9 }), 0, -300, 0, S));
const debris = []; for (let i = 0; i < 12; i++) debris.push(mesh(new THREE.BoxGeometry(0.25, 0.2, 0.25), F(0xf2ead8), 0, -300, 0, S));

// ---------- ISLAND / PALACE ----------
const isl = zone('isl', 0); mesh(new THREE.PlaneGeometry(400, 400), F(0x1f8aa0, { rough: 0.25 }), 0, -0.05, -40, isl).rotation.x = -Math.PI / 2; mesh(roundedBox(40, 0.4, 14, 0.1), F(0xe8d6a8), 0, -0.15, 4, isl);
const palace = new THREE.Group(); palace.position.set(0, 0, 3); isl.add(palace); const PW = F(0xf4f0e6);
const palaceParts = []; palaceParts.push(mesh(roundedBox(7, 3.2, 3, 0.1), PW, 0, 1.6, 0, palace)); for (let i = 0; i < 6; i++) { const c = mesh(new THREE.CylinderGeometry(0.15, 0.15, 3.0, 12), F(0xe8e0d0), -2.5 + i, 1.5, -1.55, palace); palaceParts.push(c); }
for (let fy of [0.9, 2.2]) for (let i = 0; i < 5; i++) mesh(roundedBox(0.5, 0.7, 0.05, 0.03), F(0x2a5a6a), -2 + i, fy, -1.52, palace);
const tower = new THREE.Group(); tower.position.set(0, 3.2, 0); palace.add(tower); mesh(roundedBox(1.6, 2.4, 1.6, 0.08), PW, 0, 1.2, 0, tower); mesh(new THREE.ConeGeometry(1.2, 0.9, 4), F(0xa64b2a), 0, 2.85, 0, tower).rotation.y = Math.PI / 4;
const tClock = makeClock(); tClock.position.set(0, 1.6, -0.82); tClock.rotation.y = Math.PI; tower.add(tClock); tClock.scale.setScalar(1.2);
const flagPole = new THREE.Group(); flagPole.position.set(2.8, 3.2, 0); palace.add(flagPole); mesh(new THREE.CylinderGeometry(0.04, 0.05, 2.6, 8), F(0xe8e0d0), 0, 1.3, 0, flagPole); const zFlag = mesh(new THREE.PlaneGeometry(0.9, 0.55, 6, 2), F(0xc8102e), 0.47, 2.3, 0, flagPole); zFlag.material.side = THREE.DoubleSide;
const gate = []; for (const sx of [-1, 1]) { const pv = new THREE.Group(); pv.position.set(sx * 0.7, 0, -1.56); palace.add(pv); mesh(roundedBox(0.7, 1.6, 0.08, 0.03), F(0x6a3a1e), -sx * 0.35, 0.8, 0, pv); gate.push(pv); }
for (let i = 0; i < 12; i++) palm(isl, -14 + i * 2.6 + (i % 2) * 0.6, 6 + (i % 3) * 1.4, 3.4 + (i % 3) * 0.4, 1, true);
const dhows = []; for (let i = 0; i < 3; i++) { const d = new THREE.Group(); d.position.set(-6 + i * 5, 0, -6 - (i % 2) * 3); isl.add(d); mesh(roundedBox(2, 0.4, 0.6, 0.18), F(0x8a5a32), 0, 0.15, 0, d); const sl = mesh(new THREE.ConeGeometry(0.8, 2.0, 3), F(0xf4ead8), 0.2, 1.4, 0, d); sl.scale.z = 0.1; dhows.push(d); }
// interior
const hall = zone('hall', 120); mesh(roundedBox(14, 0.4, 14, 0.1), F(0xb08a5a), 0, -0.2, 0, hall); mesh(roundedBox(10, 5, 0.2, 0.05), F(0xe8dcc0), 0, 2.5, -1.8, hall); for (const x of [-3.2, 3.2]) mesh(roundedBox(0.2, 5, 8, 0.05), F(0xe0d4b6), x, 2.5, 2, hall);
const winT = canvasTex(440, 320, (g, w, h) => { g.fillStyle = '#a8dcf0'; g.fillRect(0, 0, w, h); g.fillStyle = '#1f8aa0'; g.fillRect(0, h * 0.55, w, h * 0.45);
  for (const [x, y, s] of [[90, 175, 1], [230, 168, 0.8], [360, 180, 1.1]]) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#2a2e34'; g.fillRect(-55, 0, 110, 22); g.fillStyle = '#e8e0d0'; g.fillRect(-20, -18, 40, 18); g.fillStyle = '#c8a06a'; g.fillRect(-12, -38, 9, 20); g.fillRect(4, -38, 9, 20); g.fillStyle = '#2a2e30'; g.fillRect(-60, 4, -38, 7); g.restore(); } });
const win = mesh(new THREE.PlaneGeometry(2.2, 1.6), new THREE.MeshBasicMaterial({ map: winT }), 1.2, 2.1, -1.69, hall); win.userData.ink = true; mesh(roundedBox(2.4, 0.1, 0.12, 0.03), F(0x6a3a1e), 1.2, 1.25, -1.65, hall); mesh(roundedBox(2.4, 0.1, 0.12, 0.03), F(0x6a3a1e), 1.2, 2.95, -1.65, hall);
mesh(roundedBox(3, 0.04, 2, 0.02), F(0xa8202a), 0, 0.01, 0, hall);
// office (bill)
const off = zone('off', 160); mesh(roundedBox(14, 0.4, 14, 0.1), F(0x7a5a3a), 0, -0.2, 0, off); mesh(roundedBox(10, 4, 0.2, 0.05), F(0xd8d0b8), 0, 2, -1.8, off); mesh(roundedBox(1.8, 0.08, 0.8, 0.03), F(0x5a3a22), 0, 0.76, -0.4, off); mesh(roundedBox(1.7, 0.72, 0.7, 0.04), F(0x4a2e1a), 0, 0.36, -0.45, off); mesh(new THREE.PlaneGeometry(1.2, 0.75), new THREE.MeshStandardMaterial({ map: ukT }), -1.6, 2.4, -1.69, off);

// ---------- toon + post ----------
const gradMap = (() => { const d = new Uint8Array([70, 70, 70, 255, 160, 160, 160, 255, 255, 255, 255, 255]); const t = new THREE.DataTexture(d, 3, 1, THREE.RGBAFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const INK = new THREE.MeshBasicMaterial({ color: 0x15100c, side: THREE.BackSide }); const toonCache = new Map();
function toToon(m) { if (toonCache.has(m)) return toonCache.get(m); const keepMap = m.map && m.map.image && m.map.image.width > 64; const n = new THREE.MeshToonMaterial({ color: m.color, map: keepMap ? m.map : null, gradientMap: gradMap, side: m.side, emissive: m.emissive || new THREE.Color(0), emissiveIntensity: m.emissiveIntensity ?? 1, transparent: m.transparent, opacity: m.opacity }); toonCache.set(m, n); return n; }
function inkify(root) { const list = []; root.traverse((o) => { if (o.isMesh && !o.userData.ink) list.push(o); });
  for (const o of list) { if (o.material.isMeshBasicMaterial || o.material.isMeshToonMaterial) continue; o.material = toToon(o.material); const gp = o.geometry.parameters || {};
    if (o.geometry.type === 'PlaneGeometry' || o.geometry.type === 'CircleGeometry' || (gp.width || 0) > 30) continue; o.geometry.computeBoundingSphere(); const ws = new THREE.Vector3(); o.getWorldScale(ws); const r = o.geometry.boundingSphere.radius * Math.max(ws.x, ws.y, ws.z); if (r < 0.012 || r > 14) continue;
    const ol = new THREE.Mesh(o.geometry, INK); ol.userData.ink = true; ol.castShadow = false; ol.scale.setScalar(1 + Math.min(0.12, 0.018 / Math.max(r, 0.05))); o.add(ol); } }
inkify(S);
const composer = new EffectComposer(renderer); composer.setSize(W, H); composer.addPass(new RenderPass(S, cam));
const ssao = new SSAOPass(S, cam, W, H); ssao.kernelRadius = 0.18; ssao.minDistance = 0.001; ssao.maxDistance = 0.06; composer.addPass(ssao);
const bokeh = new BokehPass(S, cam, { focus: 2.0, aperture: 0.0016, maxblur: 0.008 }); composer.addPass(bokeh);
composer.addPass(new UnrealBloomPass(new THREE.Vector2(W, H), 0.25, 0.5, 0.86)); composer.addPass(new OutputPass());
composer.addPass(new ShaderPass({ uniforms: { tDiffuse: { value: null } }, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }', fragmentShader: 'uniform sampler2D tDiffuse; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); vec3 x = c.rgb; x = mix(vec3(dot(x, vec3(0.299,0.587,0.114))), x, 1.12); x = x * vec3(1.03, 1.0, 0.97) + vec3(0.01, 0.0, 0.015); float v = smoothstep(1.15, 0.35, length(vUv - 0.5) * 1.4); x *= mix(0.84, 1.0, v); gl_FragColor = vec4(x, c.a); }' }));

// ---------- SHOTS ----------
const SH = [
  { t: [0.00, 6.01], z: 'hall', id: 'hook', cam: [[0.3, 1.35, 3.0], [0.2, 1.3, 2.6]], look: [[0.2, 1.1, -0.6], [0.2, 1.15, -0.6]], fov: 38, ap: 0.0016 },
  { t: [6.01, 7.88], z: 'isl', id: 'island', cam: [[0, 7, -16], [0, 5, -13]], look: [[0, 2, 3], [0, 2.2, 3]], fov: 40, ap: 0.0004 },
  { t: [7.88, 13.87], z: 'hall', id: 'throne', cam: [[0.6, 1.4, 3.2], [0.4, 1.35, 2.7]], look: [[0, 1.1, -0.6], [0, 1.15, -0.6]], fov: 38, ap: 0.0016 },
  { t: [13.87, 17.53], z: 'off', id: 'brit', cam: [[0.4, 1.45, 3.0], [0.25, 1.4, 2.5]], look: [[0.3, 1.2, 0.3], [0.3, 1.25, 0.3]], fov: 36, ap: 0.002 },
  { t: [17.53, 21.31], z: 'isl', id: 'refuse', cam: [[0.4, 1.6, -0.2], [0.6, 2.2, -2.4]], look: [[0, 1.2, 1.3], [0, 1.6, 1.3]], fov: 38, ap: 0.0012 },
  { t: [21.31, 24.59], z: 'isl', id: 'ultimatum', cam: [[0.0, 4.6, -3.6], [0.0, 4.8, -3.0]], look: [[0, 4.8, 2.2], [0, 4.8, 2.2]], fov: 34, ap: 0.0012 },
  { t: [24.59, 27.41], z: 'isl', id: 'fire', cam: [[-7, 2.4, -2], [-6, 2.6, -1]], look: [[2, 2, -14], [2, 2.2, -14]], fov: 40, ap: 0.0004 },
  { t: [27.41, 31.44], z: 'isl', id: 'fall', cam: [[3.5, 3.0, -9], [2.8, 3.2, -8]], look: [[0, 2.5, 3], [0, 2.8, 3]], fov: 40, ap: 0.0005 },
  { t: [31.44, 37.48], z: 'off', id: 'bill', cam: [[0.2, 1.5, 3.3], [0.1, 1.45, 2.8]], look: [[0, 1.15, 0.4], [0, 1.15, 0.4]], fov: 36, ap: 0.0018 },
  { t: [37.48, 40.50], z: 'isl', id: 'end', cam: [[0, 3.5, -12], [0, 3.8, -10]], look: [[0, 3.2, 3], [0, 3.5, 3]], fov: 40, ap: 0.0005 },
];
const PEOPLE = [SULTAN, BRIT, CLERK, ...GUARDS, ...SAILORS];
function resetAll() { PEOPLE.forEach((p) => { poseReset(p); away(p.g); }); [throne, ...ships, bill, ...zzz, ...smoke, ...debris, clock].forEach(away); ships.forEach((s2) => s2.scale.setScalar(1)); setClock(tClock, 8, 50); ships.forEach((s2) => { s2.userData.fl.visible = false; s2.userData.gun.rotation.set(0, 0, 0); }); gate.forEach((g2) => g2.rotation.set(0, 0, 0)); zFlag.position.y = 2.3; tower.rotation.set(0, 0, 0); tower.position.set(0, 3.2, 0); palaceParts[0].scale.set(1, 1, 1); palaceParts[0].position.y = 1.6; }
function setClock(c, hrs, mins) { c.userData.hh.rotation.z = -((hrs % 12) + mins / 60) / 12 * Math.PI * 2; c.userData.mh.rotation.z = -mins / 60 * Math.PI * 2; }
function placeShips(X, t, aim = 0) { ships.forEach((s2, i) => { s2.position.set(X - 6 + i * 6, Math.sin(t * 1.3 + i) * 0.05, -14 - (i % 2) * 3); s2.rotation.set(0, Math.PI, Math.sin(t + i) * 0.02); s2.userData.gun.rotation.y = aim * (0.3 - i * 0.3); }); }

window.draw = (j) => {
  const t = j / FPS; const sh = SH.find((s) => t >= s.t[0] && t < s.t[1]) || SH[SH.length - 1];
  const q = (t - sh.t[0]) / (sh.t[1] - sh.t[0]), u = ease(q), s = t - sh.t[0], kk = Math.floor(j / 2), X = zones[sh.z].position.x;
  let C = lerp3(sh.cam[0], sh.cam[1], u), Lk = lerp3(sh.look[0], sh.look[1], u), fov = sh.fov, shake = 0;
  resetAll(); C = [C[0] + X, C[1], C[2]]; Lk = [Lk[0] + X, Lk[1], Lk[2]];
  L.key.target.position.set(X, 0, 0); L.key.position.set(X + 6, 12, 9); RIM.position.set(X - 6, 6, -8); RIM.target.position.set(X, 0, 0);
  S.background.setHex({ isl: 0xa8dcf0, hall: 0xe8dcc0, off: 0xd8d0b8 }[sh.z]);
  const at = (p, x, z, ry = 0) => { p.g.position.set(X + x, 0, z); p.g.rotation.y = ry; blink(p, kk, p.seed % 7); p.body.scale.y = 1 + Math.sin(t * 2.2 + p.seed) * 0.012; };
  zFlag.geometry.attributes.position.needsUpdate = false;

  if (sh.id === 'hook' || sh.id === 'throne') { throne.position.set(X, 0, -0.6); const sit = (p) => { p.g.position.set(X, 0.48, -0.45); p.legs.forEach((l) => l.rotation.set(-1.45, 0, 0)); if (p.hem) p.hem.rotation.x = -0.6; };
    if (sh.id === 'hook') { at(SULTAN, 0, -0.45); sit(SULTAN); const wake = s > 3.55; if (!wake) { SULTAN.lids.forEach((l) => (l.position.y = 0.08)); SULTAN.head.rotation.set(0.25 + Math.sin(t * 2) * 0.05, 0, 0.25); mouthShape(SULTAN, 0.9, 0.9 + Math.sin(t * 2) * 0.3); SULTAN.arms.forEach((a, k) => a.rotation.set(-0.5, 0, (k ? 1 : -1) * 0.3));
        zzz.forEach((z, i) => { const ph = ((t * 0.6 + i / 3) % 1); z.position.set(X + 0.25 + ph * 0.3, 1.75 + ph * 0.7, -0.3); z.scale.setScalar(0.05 + i * 0.02 + ph * 0.03); z.material.opacity = 0.85 * (1 - ph); }); }
      else { const d = s - 3.55; SULTAN.head.rotation.set(-0.05, 0, 0); browDown(SULTAN, -0.9); mouthShape(SULTAN, 1.2, 2.0); SULTAN.g.position.y += Math.max(0, 0.12 - d * 0.3) * (d < 0.4 ? 1 : 0); SULTAN.arms.forEach((a, k) => a.rotation.set(-0.4, 0, (k ? 1 : -1) * (0.3 + backOut(d / 0.3) * 1.1))); look(SULTAN, 0.7, 0.1); SULTAN.head.rotation.y = 0.5 * backOut(Math.min(1, (d - 0.3) / 0.3)); }
      // ships through the window, guns turning toward the palace
    }
    else { const sat = s > 2.95; if (sat) { at(SULTAN, 0, -0.45); sit(SULTAN); const d = s - 2.95; SULTAN.g.position.y = 0.48 + Math.max(0, 0.4 - d * 1.5); mouthShape(SULTAN, 1.5, 0.5); SULTAN.mouth.rotation.z = 0.2; browDown(SULTAN, -0.3); SULTAN.arms.forEach((a, k) => a.rotation.set(-0.6, 0, (k ? 1 : -1) * 0.4)); }
      else { at(SULTAN, lerp(-2.5, -1.0, Math.min(1, s / 2.5)), 0.6, 0.6); walk(SULTAN, t, 7, 0.35); look(SULTAN, 0.7, 0); browDown(SULTAN, 0.4); mouthShape(SULTAN, 1.4, 0.4); SULTAN.mouth.rotation.z = 0.2; }
      GUARDS.slice(0, 2).forEach((p, i) => { at(p, i ? 1.2 : -1.2, -0.2, 0); if (sat && s > 3.3) p.arms[1].rotation.set(-0.3, 0, 2.35); }); } }
  if (sh.id === 'island') { placeShips(X, t); }
  if (sh.id === 'brit') { at(BRIT, 0.3, 0.35, -0.15); browDown(BRIT, 0.6); lidsDown(BRIT, 0.35); BRIT.head.rotation.x = -0.12; talkMouth(BRIT, t, s < 3.0); if (s > 2.4) { BRIT.arms[1].rotation.set(-1.4, 0.6, 1.0); } else BRIT.arms[1].rotation.set(-0.3, 0, 0.2); BRIT.arms[0].rotation.set(-0.4, 0, -0.3); }
  if (sh.id === 'refuse') { at(SULTAN, 0, 1.0, Math.PI); browDown(SULTAN, 0.9); mouthShape(SULTAN, 1.0, 0.4); SULTAN.arms.forEach((a, k) => a.rotation.set(-1.4, 0, (k ? 1 : -1) * -1.0)); if (s > 1.6) { SULTAN.g.position.z = lerp(1.0, 2.2, Math.min(1, (s - 1.6) / 0.8)); walk(SULTAN, t, 7, 0.3); }
    const cl = Math.max(0, (s - 2.2) / 0.7); gate.forEach((g2, i) => (g2.rotation.y = (i ? -1 : 1) * lerp(1.4, 0, backOut(cl)))); if (cl > 0.95 && cl < 1.2) shake = 0.02; GUARDS.forEach((p, i) => { if (i === 1) return; at(p, i ? 1.8 : -1.8, 1.1, Math.PI); }); }
  if (sh.id === 'ultimatum') { setClock(tClock, 8, lerp(55, 59.6, q)); placeShips(X, t); }
  if (sh.id === 'fire') setClock(tClock, 9, Math.min(2, s));
  if (sh.id === 'fire') { placeShips(X, t, 1); ships.forEach((s2, i) => { const d = s - 0.15 - i * 0.25; s2.userData.fl.visible = d > 0 && (d % 0.6) < 0.12; if (s2.userData.fl.visible) shake = 0.035; }); smoke.forEach((m, i) => { const d = s - 0.3; if (d < 0) return; const r = rng(i + 4); m.position.set(X - 7 + (i % 3) * 6 + r() - 0.5, 1.0 + d * 0.6 + r(), -13 - (i % 2) * 3); m.scale.setScalar(0.4 + d * 0.3); }); }
  if (sh.id === 'fall') { placeShips(X, t, 1); const d = s; const c2 = ease(Math.min(1, Math.max(0, (d - 0.6) / 1.4))); tower.rotation.z = c2 * 0.5; tower.position.y = 3.2 - c2 * 1.6; palaceParts[0].scale.y = 1 - c2 * 0.35; palaceParts[0].position.y = 1.6 - c2 * 0.55;
    debris.forEach((m, i) => { const r = rng(i + 9); const dd = Math.max(0, d - 0.6); m.position.set(X + (r() - 0.5) * 4, Math.max(0.1, 4 + r() * 2 - dd * 3 * (1 + r())), 3 - 1.5 + r() * 0.5); m.rotation.set(dd * 3 + i, dd * 2, 0); });
    smoke.forEach((m, i) => { const r = rng(i + 1); m.position.set(X + (r() - 0.5) * 6, 1 + r() * 4 + d * 0.3, 1.2 + r()); m.scale.setScalar(0.5 + r() * 0.6 + d * 0.15); m.material.opacity = 0.85; });
    zFlag.position.y = lerp(2.3, 0.4, ease(Math.min(1, Math.max(0, (d - 2.6) / 1.0)))); if (d > 0.6 && d < 1.5) shake = 0.03;
    if (d > 1.2) { at(SULTAN, lerp(1.0, 6.0, Math.min(1, (d - 1.2) / 1.6)), -1.0, Math.PI / 2); walk(SULTAN, t, 14, 0.8); browDown(SULTAN, -0.8); mouthShape(SULTAN, 1.2, 1.8); SULTAN.arms.forEach((a) => (a.rotation.z = 0)); } }
  if (sh.id === 'bill') { at(BRIT, 0.6, 0.4, -0.6); at(CLERK, -0.65, 0.55, 0.6); BRIT.arms[1].rotation.set(-1.4, 0, 0.3); BRIT.g.updateMatrixWorld(true); const h = handPos(BRIT, 1); const un = backOut(Math.min(1, s / 0.8)); bill.position.set(h.x - 0.05, h.y - 0.45 * un + 0.05, h.z + 0.12); bill.scale.y = un; bill.rotation.set(0, -0.3, 0);
    mouthShape(BRIT, 1.4, 0.5); BRIT.mouth.rotation.z = -0.2; lidsDown(BRIT, 0.3); browDown(CLERK, -0.9); mouthShape(CLERK, 1.0, 2.0); CLERK.head.rotation.y = 0.0; look(CLERK, 0.4, 0.1); if (s > 3.5) { CLERK.arms.forEach((a, k) => a.rotation.set(-0.3, 0, (k ? 1 : -1) * 1.2)); } }
  if (sh.id === 'end') { placeShips(X, t); smoke.forEach((m, i) => { const r = rng(i + 1); m.position.set(X + (r() - 0.5) * 7, 0.5 + r() * 2 + t * 0.05, 1.8 + r()); m.scale.setScalar(0.4 + r() * 0.5); m.material.opacity = 0.6; }); tower.rotation.z = 0.5; tower.position.y = 1.6; palaceParts[0].scale.y = 0.65; palaceParts[0].position.y = 1.05; zFlag.position.y = 0.4; }

  if (shake) { const r = rng(j * 97 + 3); C = [C[0] + (r() - 0.5) * shake, C[1] + (r() - 0.5) * shake, C[2]]; }
  { const hh = 0.012; C = [C[0] + Math.sin(t * 1.3) * hh + Math.sin(t * 2.9) * hh * 0.5, C[1] + Math.sin(t * 1.7 + 1) * hh * 0.8, C[2]]; }
  { const dv = [C[0] - Lk[0], C[1] - Lk[1], C[2] - Lk[2]]; const dl = Math.hypot(...dv); if (dl < 3.5) { const kf = 1 + 0.4 * (1 - dl / 3.5); C = [Lk[0] + dv[0] * kf, Lk[1] + dv[1] * kf, Lk[2] + dv[2] * kf]; } }
  cam.position.set(...C); cam.lookAt(...Lk); cam.fov = Math.min(88, fov * FOVK); cam.updateProjectionMatrix();
  bokeh.uniforms.focus.value = cam.position.distanceTo(new THREE.Vector3(...Lk)); bokeh.uniforms.aperture.value = sh.ap;
  composer.render(); return true;
};
window.ready = true;
