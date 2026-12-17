// معركة لوس أنجلوس 1942 (TOON v3, 24 fps). window.draw(j), t = j / 24.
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
function poseReset(p) { p.g.rotation.set(0, 0, 0); p.head.rotation.set(0, 0, 0); p.arms.forEach((a) => a.rotation.set(0, 0, 0)); p.legs.forEach((l) => l.rotation.set(0, 0, 0)); look(p, 0, 0); browDown(p, 0); lidsDown(p, 0); mouthShape(p, 1.1, 0.6); p.mouth.rotation.z = 0; }
const catchlights = (p) => { const CL = new THREE.MeshBasicMaterial({ color: 0xffffff }); p.pupils.forEach((pp) => { const c = new THREE.Mesh(SPHg, CL); c.scale.setScalar(0.32); c.position.set(-0.35, 0.4, 1.05); c.userData.ink = true; pp.add(c); }); };

const S = new THREE.Scene(); S.background = new THREE.Color(0x0e1830);
const L = lights(S, { sky: 0x8aa0d8, ground: 0x30304a, key: 0xb8c8ff, keyI: 1.6, pos: [6, 12, 9], fill: 1.0 });
L.key.shadow.camera.left = -12; L.key.shadow.camera.right = 12; L.key.shadow.camera.top = 12; L.key.shadow.camera.bottom = -10; L.key.shadow.camera.far = 80;
const RIM = new THREE.DirectionalLight(0xffc890, 1.0); RIM.position.set(-6, 6, -8); S.add(RIM); S.add(RIM.target);
const zones = {}; const zone = (n, x) => { const g = new THREE.Group(); g.position.set(x, 0, 0); S.add(g); zones[n] = g; return g; };

// ---------- people ----------
const helmet = (p) => { const h = new THREE.Group(); h.position.set(0, 0.14, 0); p.head.add(h); blob(0.25, F(0x4a5a3a), 0, 0.03, 0, h, 1, 0.55, 1); mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.03, 28), F(0x4a5a3a), 0, -0.02, 0, h); };
const GI = (i) => ({ shirt: 0x6a6a4a, pants: 0x5a5a3e, skin: [0xf0c0a0, 0xd8a078, 0xe8b890, 0xc89060][i % 4], hair: 0x3a2a1e, mustache: i % 3 === 0 });
const gis = []; for (let i = 0; i < 6; i++) { const p = person(GI(i)); helmet(p); catchlights(p); S.add(p.g); gis.push(p); }
const OFFC = person({ shirt: 0x6a5a3e, pants: 0x5a4a32, skin: 0xf0c4a4, hair: 0x6a4a2a, mustache: true }); { const c = new THREE.Group(); c.position.set(0, 0.16, 0); OFFC.head.add(c); mesh(new THREE.CylinderGeometry(0.22, 0.2, 0.12, 24), F(0x5a4a32), 0, 0.02, 0, c); blob(0.13, F(0x2a2018), 0, -0.04, 0.18, c, 1.3, 0.18, 0.8); blob(0.04, F(0xd6a83f), 0, 0.03, 0.2, c); } catchlights(OFFC); S.add(OFFC.g);
const MIN = person({ shirt: 0x1a2440, pants: 0x1a2440, skin: 0xf0c8a8, hair: 0xc8c8c8, glasses: true }); catchlights(MIN); S.add(MIN.g); mesh(roundedBox(0.06, 0.3, 0.02, 0.01), F(0xb02a22), 0, 0.6, 0.16, MIN.g);
const CIV = [0, 1, 2, 3].map((i) => { const p = person({ shirt: [0x8a3a3a, 0x3a5a8a, 0xd8b85a, 0x5a7a5a][i], pants: [0x3a3a40, 0x4a3a2a][i % 2], robe: i % 2 ? null : [0x8a3a3a, 0x3a5a8a, 0xd8b85a, 0x5a7a5a][i], skin: [0xf0c0a0, 0xe8b890, 0xd8a078, 0xf2c8a8][i], hat: i % 2 ? 'fez' : null, hair: [0x6a3a1a, 0x2a1e16, 0xb08a4a, 0x1a120c][i] }); catchlights(p); S.add(p.g); return p; });
CIV.forEach((p, i) => { if (i % 2) { const h = p.hatG; if (h) h.visible = false; const f = new THREE.Group(); f.position.set(0, 0.16, 0); p.head.add(f); mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.025, 24), F(0x5a4a3a), 0, 0, 0, f); mesh(new THREE.CylinderGeometry(0.17, 0.19, 0.16, 20), F(0x5a4a3a), 0, 0.08, 0, f); mesh(new THREE.CylinderGeometry(0.195, 0.195, 0.035, 20), F(0x1a1a1a), 0, 0.03, 0, f); } });

// ---------- props ----------
function aaGun() { const g = new THREE.Group(); const M = F(0x3a4a34, { rough: 0.45 }); mesh(new THREE.CylinderGeometry(0.5, 0.6, 0.25, 16), M, 0, 0.12, 0, g); const tur = new THREE.Group(); tur.position.y = 0.4; g.add(tur); mesh(roundedBox(0.7, 0.35, 0.5, 0.06), M, 0, 0, 0, tur);
  const el = new THREE.Group(); el.position.set(0, 0.15, 0); tur.add(el); const b = mesh(new THREE.CylinderGeometry(0.06, 0.08, 2.0, 12), F(0x2a2e30, { rough: 0.35 }), 0, 0, 1.0, el); b.rotation.x = Math.PI / 2; mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.3, 12), F(0x2a2e30), 0, 0, 0.2, el).rotation.x = Math.PI / 2;
  const fl = blob(0.18, new THREE.MeshBasicMaterial({ color: 0xffd060 }), 0, 0, 2.1, el, 1, 1, 1.6); fl.userData.ink = true; g.userData = { tur, el, fl }; return g; }
const aas = [aaGun(), aaGun(), aaGun()]; aas.forEach((a) => S.add(a));
function searchlight() { const g = new THREE.Group(); mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.9, 8), F(0x3a3e40), 0, 0.45, 0, g); const hd = new THREE.Group(); hd.position.y = 0.95; g.add(hd); const dr = mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.5, 20), F(0x4a4e50), 0, 0, 0, hd); dr.rotation.x = Math.PI / 2; const lens = mesh(new THREE.CircleGeometry(0.3, 20), new THREE.MeshBasicMaterial({ color: 0xfffbe6 }), 0, 0, 0.26, hd); lens.userData.ink = true;
  const cone = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 0.28, 60, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff6d0, transparent: true, opacity: 0.11, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); cone.rotation.x = Math.PI / 2; cone.position.z = 30.2; cone.userData.ink = true; hd.add(cone); g.userData = { hd, cone }; return g; }
const lights2 = [searchlight(), searchlight(), searchlight(), searchlight()]; lights2.forEach((l) => S.add(l));
const flak = []; for (let i = 0; i < 26; i++) { const g = new THREE.Group(); const p = blob(1, F(0x2a2a30, { opacity: 0.9 }), 0, 0, 0, g); const fl = blob(0.6, new THREE.MeshBasicMaterial({ color: 0xffb040 }), 0, 0, 0, g); fl.userData.ink = true; g.userData = { p, fl }; S.add(g); flak.push(g); }
const frags = []; for (let i = 0; i < 18; i++) { const m = mesh(new THREE.TetrahedronGeometry(0.05), F(0x5a5a5a), 0, -300, 0, S); frags.push(m); }
const clock = new THREE.Group(); S.add(clock); { mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.08, 40), F(0xf2ead8), 0, 0, 0, clock).rotation.x = Math.PI / 2; mesh(new THREE.TorusGeometry(0.5, 0.04, 8, 40), F(0x5a3a22), 0, 0, 0.0, clock); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; mesh(roundedBox(0.03, 0.08, 0.02, 0.01), F(0x29231f), Math.sin(a) * 0.4, Math.cos(a) * 0.4, 0.05, clock).rotation.z = -a; }
  const hh = new THREE.Group(); hh.position.z = 0.06; clock.add(hh); mesh(roundedBox(0.04, 0.25, 0.02, 0.01), F(0x29231f), 0, 0.11, 0, hh); const mh = new THREE.Group(); mh.position.z = 0.07; clock.add(mh); mesh(roundedBox(0.03, 0.36, 0.02, 0.01), F(0x29231f), 0, 0.17, 0, mh); clock.userData = { hh, mh }; }
const siren = new THREE.Group(); S.add(siren); mesh(new THREE.CylinderGeometry(0.06, 0.08, 4, 8), F(0x5a4a3a), 0, 2, 0, siren); for (const a of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) { const h = mesh(new THREE.ConeGeometry(0.25, 0.6, 16, 1, true), F(0x8a8a8a), Math.sin(a) * 0.3, 4.0, Math.cos(a) * 0.3, siren); h.rotation.set(Math.cos(a) * Math.PI / 2, 0, -Math.sin(a) * Math.PI / 2); h.material.side = THREE.DoubleSide; }
const podium = new THREE.Group(); S.add(podium); mesh(roundedBox(0.9, 0.62, 0.5, 0.05), F(0x5a3a22), 0, 0.31, 0, podium); for (let i = 0; i < 4; i++) { const m = new THREE.Group(); m.position.set(-0.3 + i * 0.2, 0.62, 0.1); podium.add(m); capsule(0.012, 0.16, F(0x2a2a2a), m).position.y = 0.08; blob(0.04, F(0x1a1a1a), 0, 0.2, 0.02, m); m.rotation.x = -0.4; }
const paperT = canvasTex(512, 700, (g, w, h) => { g.fillStyle = '#efe6cf'; g.fillRect(0, 0, w, h); g.fillStyle = '#29231f'; g.fillRect(30, 30, w - 60, 10); g.fillStyle = '#c8c0a8'; g.fillRect(60, 170, w - 120, 280); g.fillStyle = '#3a3a40'; g.beginPath(); g.moveTo(150, 330); g.lineTo(370, 300); g.lineTo(380, 320); g.lineTo(160, 350); g.fill(); g.fillRect(240, 260, 30, 120); g.fillStyle = '#c8102e'; g.beginPath(); g.arc(255, 318, 12, 0, 7); g.fill(); g.fillStyle = '#3a3026'; for (let y = 490; y < h - 30; y += 24) { g.fillRect(40, y, 200, 8); g.fillRect(272, y, 200, 8); } });
const paperM = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.55), new THREE.MeshStandardMaterial({ map: paperT, side: THREE.DoubleSide })); paperM.userData.ink = true; S.add(paperM);
function car(col) { const g = new THREE.Group(); mesh(roundedBox(1.6, 0.45, 0.75, 0.2), F(col), 0, 0.4, 0, g); const roof = mesh(roundedBox(0.85, 0.4, 0.68, 0.18), F(col), -0.1, 0.78, 0, g); for (const [x, z] of [[-0.5, 0.38], [0.5, 0.38], [-0.5, -0.38], [0.5, -0.38]]) { const w = mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.1, 14), F(0x1a1a1a), x, 0.18, z, g); w.rotation.x = Math.PI / 2; } g.userData.roof = roof; return g; }
const cars = [car(0x8a2a2a), car(0x2a4a6a)]; cars.forEach((c) => S.add(c));

// ---------- CITY ----------
const city = zone('city', 0); mesh(roundedBox(120, 0.4, 120, 0.1), F(0x4a4a52), 0, -0.2, -20, city); mesh(roundedBox(4, 0.42, 120, 0.1), F(0x3a3a40), 0, -0.19, -20, city);
const windows = []; const winOn = new THREE.MeshBasicMaterial({ color: 0xffd890 }), winOff = new THREE.MeshBasicMaterial({ color: 0x1a2030 });
{ const r = rng(4); for (let i = 0; i < 16; i++) { const sx = i % 2 ? 1 : -1, z = 2 - Math.floor(i / 2) * 3.2, h = 2.5 + r() * 3.5, x = sx * (3.6 + r() * 0.6); const col = [0xd8b890, 0xc8a880, 0xe0c8a0, 0xb8a090][i % 4];
  mesh(roundedBox(2.6, h, 2.6, 0.06), F(col), x, h / 2, z, city); for (let fy = 0.8; fy < h - 0.4; fy += 0.9) for (const dz of [-0.7, 0, 0.7]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(0.35, 0.45), winOn); w.position.set(x - sx * 1.31, fy, z + dz); w.rotation.y = -sx * Math.PI / 2; w.userData = { ink: true, ph: r() }; city.add(w); windows.push(w); } } }
for (let i = 0; i < 10; i++) palm(city, (i % 2 ? 1 : -1) * 2.3, 3 - i * 2.6, 3.6, 1, true);
{ const r = rng(12); for (let L2 = 0; L2 < 2; L2++) for (let i = 0; i < 6; i++) blob(5 + r() * 3, new THREE.MeshBasicMaterial({ color: [0x223050, 0x1a2540][L2] }), (i - 2.5) * 14 + r() * 4, -1.5, -48 - L2 * 8, city, 2.2, 0.9, 1); }
const stars = []; { const r = rng(2); for (let i = 0; i < 60; i++) { const m = blob(0.06, new THREE.MeshBasicMaterial({ color: 0xffffff }), (r() - 0.5) * 80, 14 + r() * 20, -55 - r() * 10, city); m.userData.ink = true; stars.push(m); } }
const moon = blob(1.4, new THREE.MeshBasicMaterial({ color: 0xfff6d8 }), 14, 22, -60, city); moon.userData.ink = true;
const house = new THREE.Group(); house.position.set(-1.6, 0, 6); city.add(house); mesh(roundedBox(2.4, 1.8, 2.0, 0.08), F(0xe8d8b8), 0, 0.9, 0, house); const hroof = mesh(new THREE.ConeGeometry(1.9, 1.0, 4), F(0xa64b2a), 0, 2.3, 0, house); hroof.rotation.y = Math.PI / 4; const holeR = blob(0.18, F(0x1a1a1a), 0.3, 2.35, 0.55, house, 1, 0.5, 0.3);
// office/press zone
const press = zone('press', 140); mesh(roundedBox(14, 0.4, 14, 0.1), F(0x5a4a3a), 0, -0.2, 0, press); mesh(roundedBox(10, 4, 0.2, 0.05), F(0x8a9aa8), 0, 2, -1.8, press); const usFlagT = canvasTex(256, 160, (g, w, h) => { for (let i = 0; i < 13; i++) { g.fillStyle = i % 2 ? '#f4f0e8' : '#b22234'; g.fillRect(0, i * h / 13, w, h / 13 + 1); } g.fillStyle = '#2b3d7a'; g.fillRect(0, 0, w * 0.42, h * 0.54); });
mesh(new THREE.PlaneGeometry(1.4, 0.88), new THREE.MeshStandardMaterial({ map: usFlagT }), -1.6, 2.4, -1.69, press);

// ---------- toon + post ----------
const gradMap = (() => { const d = new Uint8Array([70, 70, 70, 255, 160, 160, 160, 255, 255, 255, 255, 255]); const t = new THREE.DataTexture(d, 3, 1, THREE.RGBAFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const INK = new THREE.MeshBasicMaterial({ color: 0x0c0a10, side: THREE.BackSide }); const toonCache = new Map();
function toToon(m) { if (toonCache.has(m)) return toonCache.get(m); const keepMap = m.map && m.map.image && m.map.image.width > 64; const n = new THREE.MeshToonMaterial({ color: m.color, map: keepMap ? m.map : null, gradientMap: gradMap, side: m.side, emissive: m.emissive || new THREE.Color(0), emissiveIntensity: m.emissiveIntensity ?? 1, transparent: m.transparent, opacity: m.opacity }); toonCache.set(m, n); return n; }
function inkify(root) { const list = []; root.traverse((o) => { if (o.isMesh && !o.userData.ink) list.push(o); });
  for (const o of list) { if (o.material.isMeshBasicMaterial || o.material.isMeshToonMaterial) continue; o.material = toToon(o.material); const gp = o.geometry.parameters || {};
    if (o.geometry.type === 'PlaneGeometry' || o.geometry.type === 'CircleGeometry' || (gp.width || 0) > 30) continue; o.geometry.computeBoundingSphere(); const ws = new THREE.Vector3(); o.getWorldScale(ws); const r = o.geometry.boundingSphere.radius * Math.max(ws.x, ws.y, ws.z); if (r < 0.012 || r > 14) continue;
    const ol = new THREE.Mesh(o.geometry, INK); ol.userData.ink = true; ol.castShadow = false; ol.scale.setScalar(1 + Math.min(0.12, 0.018 / Math.max(r, 0.05))); o.add(ol); } }
inkify(S);
const composer = new EffectComposer(renderer); composer.setSize(W, H); composer.addPass(new RenderPass(S, cam));
const ssao = new SSAOPass(S, cam, W, H); ssao.kernelRadius = 0.18; ssao.minDistance = 0.001; ssao.maxDistance = 0.06; composer.addPass(ssao);
const bokeh = new BokehPass(S, cam, { focus: 2.0, aperture: 0.0016, maxblur: 0.008 }); composer.addPass(bokeh);
composer.addPass(new UnrealBloomPass(new THREE.Vector2(W, H), 0.45, 0.55, 0.78)); composer.addPass(new OutputPass());
composer.addPass(new ShaderPass({ uniforms: { tDiffuse: { value: null } }, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }', fragmentShader: 'uniform sampler2D tDiffuse; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); vec3 x = c.rgb; x = mix(vec3(dot(x, vec3(0.299,0.587,0.114))), x, 1.12); x = x * vec3(1.02, 1.0, 1.0) + vec3(0.01, 0.01, 0.02); float v = smoothstep(1.15, 0.35, length(vUv - 0.5) * 1.4); x *= mix(0.84, 1.0, v); gl_FragColor = vec4(x, c.a); }' }));

// ---------- SHOTS ----------
const NIGHT = { bg: 0x0e1830, key: 0xb8c8ff, keyI: 1.5, sky: 0x8aa0d8, fill: 1.0 }, DAY = { bg: 0xa8d0ec, key: 0xfff0d8, keyI: 2.5, sky: 0xeaf4ff, fill: 1.35 };
const SH = [
  { t: [0.00, 6.21], z: 'city', id: 'hook', m: NIGHT, cam: [[0.6, 1.4, 6.5], [0.3, 1.5, 6.8]], look: [[0, 3.5, -4], [0, 6.0, -8]], fov: 40, ap: 0.0006 },
  { t: [6.21, 8.11], z: 'city', id: 'la', m: DAY, cam: [[0, 9, 16], [0, 6.5, 12]], look: [[0, 1.5, -6], [0, 1.5, -6]], fov: 40, ap: 0.0004 },
  { t: [8.11, 12.55], z: 'city', id: 'fear', m: DAY, cam: [[0.7, 1.5, 4.2], [0.4, 1.45, 3.6]], look: [[0, 1.2, 0.6], [0, 1.2, 0.6]], fov: 36, ap: 0.0016 },
  { t: [12.55, 15.74], z: 'city', id: 'setup', m: DAY, cam: [[2.8, 2.0, 5.5], [2.2, 1.8, 4.6]], look: [[0, 1.2, 0], [0, 1.3, -1]], fov: 40, ap: 0.0008 },
  { t: [15.74, 19.39], z: 'city', id: 'alarm', m: NIGHT, cam: [[0.0, 1.6, 2.2], [0.0, 2.6, 4.2]], look: [[0, 1.6, 0], [0, 3.6, 0]], fov: 36, ap: 0.0014 },
  { t: [19.39, 23.30], z: 'city', id: 'blackout', m: NIGHT, cam: [[0, 4.5, 10], [0, 3.8, 8.5]], look: [[0, 2.5, -6], [0, 3.5, -8]], fov: 42, ap: 0.0004 },
  { t: [23.30, 25.61], z: 'city', id: 'fire', m: NIGHT, cam: [[1.8, 1.0, 3.0], [1.5, 0.9, 2.6]], look: [[0, 1.4, -1], [0, 2.0, -2]], fov: 40, ap: 0.0012 },
  { t: [25.61, 31.58], z: 'city', id: 'hour', m: NIGHT, cam: [[-1.0, 1.3, 4.0], [-0.7, 1.35, 3.4]], look: [[0.2, 2.4, -3], [0.2, 3.2, -4]], fov: 42, ap: 0.0008 },
  { t: [31.58, 36.40], z: 'city', id: 'morning', m: DAY, cam: [[0.8, 1.4, 3.8], [0.5, 1.4, 3.2]], look: [[0, 1.4, 0], [0, 1.6, 0]], fov: 38, ap: 0.0014 },
  { t: [36.40, 41.13], z: 'press', id: 'minister', m: DAY, cam: [[0.5, 1.5, 3.2], [0.3, 1.45, 2.5]], look: [[0, 1.05, 0], [0, 1.1, 0]], fov: 36, ap: 0.002 },
  { t: [41.13, 45.50], z: 'city', id: 'frag', m: NIGHT, cam: [[2.6, 1.8, 9.6], [2.0, 1.6, 9.0]], look: [[-0.8, 1.2, 6], [-0.8, 1.0, 6]], fov: 40, ap: 0.0008 },
  { t: [45.50, 49.20], z: 'city', id: 'end', m: NIGHT, cam: [[0.3, 1.5, 7.0], [0.6, 1.4, 6.5]], look: [[0, 2.5, -3], [0, 3.5, -4]], fov: 40, ap: 0.0006 },
];
const PEOPLE = [...gis, OFFC, MIN, ...CIV]; let sh_id_now = '';
function resetAll() { PEOPLE.forEach((p) => { poseReset(p); away(p.g); }); [...aas, ...lights2, ...flak, ...frags, clock, siren, podium, paperM, ...cars].forEach(away); aas.forEach((a) => (a.userData.fl.visible = false)); flak.forEach((f) => f.userData.fl.visible = false); windows.forEach((w) => (w.material = winOn)); holeR.visible = false; house.visible = sh_id_now === 'frag'; cars.forEach((c) => (c.userData.roof.scale.set(1, 1, 1))); }
function placeGuns(X, t, firing, spread = 2.4, z0 = -1.5) { aas.forEach((a, i) => { a.position.set(X + (i - 1) * spread, 0, z0 - Math.abs(i - 1) * 0.8); const u = a.userData; u.tur.rotation.y = (i - 1) * -0.25 + Math.sin(t * 0.7 + i) * 0.35; u.el.rotation.x = -0.9 - Math.sin(t * 1.1 + i) * 0.25; if (firing) { u.fl.visible = Math.sin(t * 22 + i * 2) > 0.3; u.el.position.z = u.fl.visible ? -0.08 : 0; } }); }
function placeLights(X, t, on = 1) { lights2.forEach((l, i) => { l.position.set(X + (i - 1.5) * 3.2, 0, -3 - (i % 2) * 2); l.userData.hd.rotation.x = -0.9 - Math.sin(t * 0.5 + i * 1.7) * 0.25; l.userData.hd.rotation.y = Math.sin(t * 0.4 + i * 2.1) * 0.6; l.userData.cone.material.opacity = 0.11 * on; }); }
function placeFlak(X, t, n = 26, zc = -14) { flak.forEach((f, i) => { if (i >= n) return; const r = rng(i * 13 + 1); const ph = (t * (0.35 + r() * 0.2) + r()) % 1; f.position.set(X + (r() - 0.5) * 22, 9 + r() * 14, zc - r() * 10); f.userData.p.scale.setScalar(0.3 + ph * 1.3); f.userData.p.material.opacity = 0.9 * (1 - ph); f.userData.fl.visible = ph < 0.12; f.userData.fl.scale.setScalar(0.6 + ph * 3); }); }

window.draw = (j) => {
  const t = j / FPS; const sh = SH.find((s) => t >= s.t[0] && t < s.t[1]) || SH[SH.length - 1];
  const q = (t - sh.t[0]) / (sh.t[1] - sh.t[0]), u = ease(q), s = t - sh.t[0], kk = Math.floor(j / 2), X = zones[sh.z].position.x;
  let C = lerp3(sh.cam[0], sh.cam[1], u), Lk = lerp3(sh.look[0], sh.look[1], u), fov = sh.fov, shake = 0;
  sh_id_now = sh.id; resetAll(); C = [C[0] + X, C[1], C[2]]; Lk = [Lk[0] + X, Lk[1], Lk[2]];
  const M = sh.m; S.background.setHex(M.bg); L.key.color.setHex(M.key); L.key.intensity = M.keyI; L.hemi.color.setHex(M.sky); L.hemi.intensity = M.fill;
  L.key.target.position.set(X, 0, 0); L.key.position.set(X + 6, 12, 9); RIM.position.set(X - 6, 6, -8); RIM.target.position.set(X, 0, 0);
  const night = M === NIGHT; stars.forEach((s2) => (s2.visible = night)); moon.visible = night;
  const at = (p, x, z, ry = 0) => { p.g.position.set(X + x, 0, z); p.g.rotation.y = ry; blink(p, kk, p.seed % 7); p.body.scale.y = 1 + Math.sin(t * 2.2 + p.seed) * 0.012; };

  if (sh.id === 'hook' || sh.id === 'end') { placeLights(X, t); placeGuns(X, t, sh.id === 'hook' ? s < 4.3 : true, 2.4, -1.0); placeFlak(X, t, sh.id === 'hook' && s > 4.3 ? 0 : 26); if (sh.id === 'hook' && s < 4.3) shake = 0.01;
    gis.slice(0, 3).forEach((p, i) => { at(p, (i - 1) * 2.4 + 0.6, -0.4, Math.PI - 0.3); p.head.rotation.x = -0.5; look(p, 0, 1); browDown(p, 0.6); p.arms.forEach((a) => a.rotation.set(-1.2, 0, 0)); });
    if (sh.id === 'hook' && s > 4.3) gis.slice(0, 3).forEach((p) => { browDown(p, -0.7); mouthShape(p, 1.0, 1.4); p.arms.forEach((a, k) => a.rotation.set(-0.3, 0, (k ? 1 : -1) * 0.6)); });
    if (sh.id === 'end') { gis.slice(0, 3).forEach((p, i) => { p.g.rotation.y = 0.2 * (i - 1); p.head.rotation.x = 0; look(p, 0, 0); browDown(p, -0.5); mouthShape(p, 1.0, 0.8); }); } }
  if (sh.id === 'la') { cars[0].position.set(X - 0.6, 0, lerp(4, -4, q)); cars[0].rotation.y = Math.PI / 2; cars[1].position.set(X + 0.6, 0, lerp(-6, 3, q)); cars[1].rotation.y = -Math.PI / 2; CIV.forEach((p, i) => { at(p, (i % 2 ? 1.7 : -1.7), 3 - i * 2.3 + (i % 2 ? q : -q), i % 2 ? 0 : Math.PI); }); }
  if (sh.id === 'fear') { CIV.slice(0, 3).forEach((p, i) => { at(p, -0.9 + i * 0.9, 0.4, 0); browDown(p, -0.6); look(p, 0, 0.9); p.head.rotation.x = -0.35; mouthShape(p, 1.0, 1.2); }); const p = CIV[1]; p.arms.forEach((a, k) => a.rotation.set(-1.25, 0, (k ? 1 : -1) * 0.2)); p.g.updateMatrixWorld(true); const v = new THREE.Vector3(); p.arms[1].userData.hand.getWorldPosition(v); paperM.position.set(X + 0.0, v.y + 0.12, v.z + 0.1); paperM.rotation.set(-0.2, 0, 0); p.head.rotation.x = 0.2; look(p, 0, -0.6); }
  if (sh.id === 'setup') { placeGuns(X, 0, false, 2.6, -1.5); gis.forEach((p, i) => { if (i > 3) return; at(p, (i - 1.5) * 1.3, 0.2 + (i % 2) * 0.4, Math.PI - 0.2); p.arms.forEach((a) => a.rotation.set(-1.0, 0, 0)); p.head.rotation.x = -0.3; }); OFFC.g.position.set(X + 1.8, 0, 1.0); OFFC.g.rotation.y = -0.6; OFFC.arms[1].rotation.set(-1.5, 0, 0.3); talkMouth(OFFC, t, true); }
  if (sh.id === 'alarm') { clock.position.set(X, 1.6, 0); const ang = lerp(2.4, 2.5, q); clock.userData.hh.rotation.z = -(2.5 / 12) * Math.PI * 2; clock.userData.mh.rotation.z = -Math.PI - s * 0.2; siren.position.set(X + 1.2, 0, -1.2); siren.rotation.y = t * 2; shake = s > 1.9 ? 0.008 : 0; }
  if (sh.id === 'blackout') { const off = Math.max(0, (s - 0.2) / 1.6); windows.forEach((w) => { if (w.userData.ph < off) w.material = winOff; }); placeLights(X, t, Math.max(0, Math.min(1, (s - 1.7) / 0.6))); }
  if (sh.id === 'fire') { placeGuns(X, t, s > 0.55, 2.2, -1.0); placeLights(X, t); placeFlak(X, t, s > 0.7 ? 14 : 0); if (s > 0.55) shake = 0.02; gis.slice(0, 3).forEach((p, i) => { at(p, (i - 1) * 2.2 + 0.55, -0.4, Math.PI - 0.3); p.arms.forEach((a) => a.rotation.set(-1.3, 0, 0)); mouthShape(p, 1.2, 1.5); browDown(p, 0.7); }); }
  if (sh.id === 'hour') { placeGuns(X, t, true, 2.4, -1.2); placeLights(X, t); placeFlak(X, t, 26); shake = 0.01; OFFC.g.position.set(X + 0.2, 0, 1.6); OFFC.g.rotation.y = Math.PI; OFFC.arms.forEach((a, k) => a.rotation.set(-2.2, 0, (k ? 1 : -1) * 0.35)); OFFC.head.rotation.x = -0.5; look(OFFC, Math.sin(t * 2) * 0.8, 1); browDown(OFFC, 0.8);
    gis.slice(3, 5).forEach((p, i) => { at(p, -1.2 + i * 2.6, 0.8, Math.PI); p.arms[1].rotation.set(-2.7, 0, 0.3); p.head.rotation.x = -0.5; mouthShape(p, 1.2, 1.4); }); }
  if (sh.id === 'morning') { placeGuns(X, 0.5, false, 2.6, -2.2); OFFC.g.position.set(X, 0, 0.4); OFFC.arms.forEach((a, k) => a.rotation.set(-2.0, 0, (k ? 1 : -1) * 0.3)); OFFC.head.rotation.x = -0.35; look(OFFC, Math.sin(t * 1.5) * 0.9, 0.9); if (s > 2.8) { OFFC.arms.forEach((a, k) => a.rotation.set(-0.4, 0, (k ? 1 : -1) * 1.2)); OFFC.head.rotation.x = 0; look(OFFC, 0, 0); browDown(OFFC, -0.6); mouthShape(OFFC, 1.4, 0.4); OFFC.mouth.rotation.z = 0.2; }
    gis.slice(0, 2).forEach((p, i) => { at(p, (i ? 1.0 : -1.0), -0.3, 0); p.head.rotation.x = -0.4; look(p, 0, 1); }); }
  if (sh.id === 'minister') { podium.position.set(X, 0, 0.45); MIN.g.position.set(X, 0, 0.0); talkMouth(MIN, t, s > 0.3 && s < 1.7 || s > 2.4 && s < 4.4); MIN.arms[1].rotation.set(-1.3 + Math.sin(t * 3) * 0.2, 0, 0.3); browDown(MIN, s > 2.3 ? -0.3 : 0.4); lidsDown(MIN, s > 2.3 ? 0.35 : 0); if (s > 2.3) { MIN.head.rotation.z = 0.1; }
    gis.slice(0, 2).forEach((p, i) => { at(p, (i ? 1.0 : -1.0), -0.9, 0); browDown(p, -0.4); lidsDown(p, 0.3); p.head.rotation.y = (i ? -1 : 1) * 0.4 * (s > 2.4 ? 1 : 0); }); }
  if (sh.id === 'frag') { placeLights(X, t, 0.6); cars[0].position.set(X + 0.8, 0, 5.4); cars[0].rotation.y = 0.3; frags.forEach((m, i) => { const r = rng(i + 7); const ph = ((t * 0.7 + r()) % 1); m.position.set(X - 2.2 + r() * 4, 6 - ph * 6, 4.6 + r() * 2.4); m.rotation.set(t * 5 + i, t * 3, 0); });
    const hit = s > 1.6; holeR.visible = hit; if (s > 2.6) cars[0].userData.roof.scale.set(1, 0.7, 1); if ((s > 1.6 && s < 1.75) || (s > 2.6 && s < 2.75)) shake = 0.02; CIV.slice(0, 2).forEach((p, i) => { at(p, -0.4 + i * 1.3, 7.6, Math.PI + (i ? -0.3 : 0.3)); browDown(p, -0.8); mouthShape(p, 1.0, 1.8); p.arms.forEach((a) => a.rotation.set(-2.6, 0, 0)); }); }

  if (shake) { const r = rng(j * 97 + 3); C = [C[0] + (r() - 0.5) * shake, C[1] + (r() - 0.5) * shake, C[2]]; }
  { const hh = 0.012; C = [C[0] + Math.sin(t * 1.3) * hh + Math.sin(t * 2.9) * hh * 0.5, C[1] + Math.sin(t * 1.7 + 1) * hh * 0.8, C[2]]; }
  { const dv = [C[0] - Lk[0], C[1] - Lk[1], C[2] - Lk[2]]; const dl = Math.hypot(...dv); if (dl < 3.5) { const kf = 1 + 0.4 * (1 - dl / 3.5); C = [Lk[0] + dv[0] * kf, Lk[1] + dv[1] * kf, Lk[2] + dv[2] * kf]; } }
  cam.position.set(...C); cam.lookAt(...Lk); cam.fov = Math.min(88, fov * FOVK); cam.updateProjectionMatrix();
  bokeh.uniforms.focus.value = cam.position.distanceTo(new THREE.Vector3(...Lk)); bokeh.uniforms.aperture.value = sh.ap;
  composer.render(); return true;
};
window.ready = true;
