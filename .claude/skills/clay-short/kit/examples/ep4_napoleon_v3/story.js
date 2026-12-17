// نابليون والأرانب 1807 (TOON v3, 24 fps). window.draw(j), t = j / 24.
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { SSAOPass } from 'three/addons/postprocessing/SSAOPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { THREE, rng, ease, lerp, lerp3, clay, mesh, roundedBox, blob, capsule, person, look, browDown, lidsDown, mouthShape, blink, talkMouth, lights, rifle } from './clay_lib.js';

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
function walk(p, t, sp = 8, amp = 0.45) { const s = Math.sin(t * sp); p.legs[0].rotation.x = s * amp; p.legs[1].rotation.x = -s * amp; p.arms[0].rotation.x = -s * amp * 0.8; p.arms[1].rotation.x = s * amp * 0.8; p.g.position.y += Math.abs(Math.cos(t * sp)) * 0.03; }
const handPos = (p, i = 1) => { const v = new THREE.Vector3(); p.arms[i].userData.hand.getWorldPosition(v); return v; };
const catchlights = (p) => { const CL = new THREE.MeshBasicMaterial({ color: 0xffffff }); p.pupils.forEach((pp) => { const c = new THREE.Mesh(SPHg, CL); c.scale.setScalar(0.32); c.position.set(-0.35, 0.4, 1.05); c.userData.ink = true; pp.add(c); }); };

const S = new THREE.Scene(); S.background = new THREE.Color(0xb8e0f4);
const L = lights(S, { sky: 0xfff4e0, ground: 0x6a8a4a, key: 0xfff0d8, keyI: 2.5, pos: [6, 12, 9], fill: 1.3 });
L.key.shadow.camera.left = -12; L.key.shadow.camera.right = 12; L.key.shadow.camera.top = 12; L.key.shadow.camera.bottom = -10; L.key.shadow.camera.far = 90;
const RIM = new THREE.DirectionalLight(0xffe0b0, 1.1); RIM.position.set(-6, 6, -8); S.add(RIM); S.add(RIM.target);
const zones = {}; const zone = (n, x) => { const g = new THREE.Group(); g.position.set(x, 0, 0); S.add(g); zones[n] = g; return g; };

// ---------- Napoleon & co ----------
const bicorne = (p, plume = false) => { const h = new THREE.Group(); h.position.set(0, 0.19, -0.02); p.head.add(h); blob(0.4, F(0x141418), 0, 0.08, 0, h, 1.0, 0.42, 0.26); const tr = mesh(new THREE.TorusGeometry(0.4, 0.014, 6, 28, Math.PI), F(0xd6a83f), 0, 0.0, 0.0, h); tr.scale.set(1, 0.42, 1); blob(0.05, F(0x1f3a8a), 0.12, 0.17, 0.06, h); if (plume) blob(0.08, F(0xf4f0e6), 0.0, 0.25, 0.0, h, 1.6, 0.7, 0.7); return h; };
const NAP = person({ shirt: 0x1f2f6a, pants: 0xf2efe6, skin: 0xf4cbb0, hair: 0x2a1e16 }); catchlights(NAP); const napHat = bicorne(NAP); S.add(NAP.g);
mesh(roundedBox(0.2, 0.34, 0.05, 0.02), F(0xf2efe6), 0, 0.6, 0.16, NAP.g); for (const sx of [-1, 1]) blob(0.08, F(0xd6a83f, { rough: 0.3 }), sx * 0.2, 0.78, 0, NAP.g, 1.3, 0.4, 1); NAP.legs.forEach((l) => blob(0.1, F(0x141418), 0, -0.25, 0.03, l, 1, 1.4, 1.2));
const napGun = rifle(); S.add(napGun); napGun.scale.setScalar(1.3);
const AIDE = person({ shirt: 0x1f2f6a, pants: 0xf2efe6, skin: 0xf0c4a4, hair: 0x6a4a2a, mustache: true }); catchlights(AIDE); bicorne(AIDE, true); S.add(AIDE.g);
const GREN = [0, 1, 2].map((i) => { const p = person({ shirt: 0x1f2f6a, pants: 0xf2efe6, skin: [0xf0c4a4, 0xe8b890, 0xf4cbb0][i], hair: 0x3a2a1e, mustache: true }); const h = new THREE.Group(); h.position.set(0, 0.2, 0); p.head.add(h); blob(0.24, F(0x15100c), 0, 0.2, 0, h, 1, 1.6, 1); blob(0.05, F(0xc8102e), 0.14, 0.12, 0.12, h); catchlights(p); S.add(p.g); return p; });
const FARMER = person({ shirt: 0x8a6a3a, pants: 0x5a4a32, skin: 0xe8b090, hair: 0x6a4a2a, beard: true, beardColor: 0x6a4a2a, hat: 'field', hatColor: 0xd8c08a }); catchlights(FARMER); S.add(FARMER.g);

// ---------- rabbits ----------
function makeRabbit(col) { const g = new THREE.Group(); const B = F(col), Pk = F(0xf0a8b8), Wt = F(0xfbf7ee, { rough: 0.4 }), Dk = F(0x15100c);
  const body = new THREE.Group(); body.position.y = 0.12; g.add(body); blob(0.13, B, 0, 0, 0, body, 0.9, 0.85, 1.15); blob(0.06, F(0xfbf7ee), 0, 0.02, -0.15, body);
  const head = new THREE.Group(); head.position.set(0, 0.1, 0.12); body.add(head); blob(0.09, B, 0, 0, 0, head, 1, 0.95, 1); blob(0.02, Pk, 0, -0.01, 0.09, head);
  const pupils = []; for (const sx of [-1, 1]) { blob(0.03, Wt, sx * 0.045, 0.025, 0.065, head, 1, 1.1, 0.6); const p = blob(0.018, Dk, sx * 0.05, 0.022, 0.08, head, 1, 1.2, 0.6); const c = new THREE.Mesh(SPHg, new THREE.MeshBasicMaterial({ color: 0xffffff })); c.scale.setScalar(0.35); c.position.set(-0.3, 0.4, 1.0); c.userData.ink = true; p.add(c); pupils.push(p); }
  const ears = []; for (const sx of [-1, 1]) { const e = new THREE.Group(); e.position.set(sx * 0.035, 0.07, -0.02); head.add(e); blob(0.03, B, 0, 0.09, 0, e, 0.9, 3.2, 0.6); blob(0.018, Pk, 0, 0.09, 0.012, e, 0.8, 2.8, 0.4); e.rotation.z = sx * 0.2; ears.push(e); }
  const teeth = mesh(roundedBox(0.03, 0.025, 0.01, 0.004), Wt, 0, -0.045, 0.085, head); pupils.forEach((p) => (p.userData.base = p.scale.clone())); return { g, body, head, ears, pupils, teeth }; }
function hop(r, t, ph = 0, amp = 1) { const c = Math.max(0, Math.sin(t * 12 + ph)); r.body.position.y = 0.12 + c * 0.14 * amp; r.body.rotation.x = -c * 0.3; r.ears.forEach((e, i) => (e.rotation.x = -c * 0.5)); }
const RCOLS = [0xf4f0e6, 0xc8a07a, 0x8a6a4a, 0xd8d0c4, 0xa88a6a];
const rabbits = []; for (let i = 0; i < 40; i++) { const r = makeRabbit(RCOLS[i % 5]); S.add(r.g); rabbits.push(r); }
function rReset(r) { r.pupils.forEach((p) => p.scale.copy(p.userData.base)); r.teeth.scale.set(1, 1, 1); r.g.rotation.set(0, 0, 0); r.g.scale.setScalar(1); r.body.position.y = 0.12; r.body.rotation.set(0, 0, 0); r.head.rotation.set(0, 0, 0); r.ears.forEach((e, i) => e.rotation.set(0, 0, (i ? 1 : -1) * 0.2)); }

// ---------- props ----------
function cage() { const g = new THREE.Group(); const Wd = F(0x8a6a3a); mesh(roundedBox(0.8, 0.06, 0.5, 0.02), Wd, 0, 0.03, 0, g); mesh(roundedBox(0.8, 0.06, 0.5, 0.02), Wd, 0, 0.5, 0, g); for (let i = 0; i < 7; i++) mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.44, 5), F(0x6a4a2a), -0.36 + i * 0.12, 0.27, 0.24, g); const door = new THREE.Group(); door.position.set(0, 0.03, 0.25); g.add(door); mesh(roundedBox(0.78, 0.46, 0.03, 0.01), F(0x9a7a4a, { opacity: 0.0001 }), 0, 0.24, 0, door); g.userData.door = door; return g; }
const cages = []; for (let i = 0; i < 6; i++) { const c = cage(); S.add(c); cages.push(c); }
const carriage = new THREE.Group(); S.add(carriage); { const B = F(0x1f2f6a), G = F(0xd6a83f, { rough: 0.3 }); mesh(roundedBox(1.6, 1.1, 1.1, 0.15), B, 0, 1.05, 0, carriage); mesh(roundedBox(1.65, 0.08, 1.15, 0.03), G, 0, 1.62, 0, carriage); mesh(roundedBox(0.45, 0.4, 0.02, 0.04), F(0x9ac8d8, { rough: 0.1 }), -0.4, 1.2, 0.56, carriage);
  const door = new THREE.Group(); door.position.set(0.15, 0.55, 0.56); carriage.add(door); mesh(roundedBox(0.5, 0.95, 0.04, 0.04), B, 0.25, 0.48, 0, door); blob(0.04, G, 0.42, 0.45, 0.03, door); carriage.userData.door = door;
  carriage.userData.wheels = []; for (const [x, z] of [[-0.6, 0.6], [0.6, 0.6], [-0.6, -0.6], [0.6, -0.6]]) { const w = mesh(new THREE.TorusGeometry(0.36, 0.05, 8, 20), F(0x6a3a1e), x, 0.38, z, carriage); carriage.userData.wheels.push(w); for (let k = 0; k < 4; k++) { const sp = mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.7, 5), F(0x6a3a1e), 0, 0, 0, w); sp.rotation.z = k * Math.PI / 4; } } }
const desk = new THREE.Group(); S.add(desk); mesh(roundedBox(1.4, 0.08, 0.8, 0.03), F(0x6a4a2e), 0, 0.76, 0, desk); for (const [x, z] of [[-0.6, -0.3], [0.6, -0.3], [-0.6, 0.3], [0.6, 0.3]]) mesh(roundedBox(0.06, 0.76, 0.06, 0.02), F(0x5a3a22), x, 0.38, z, desk); const treaty = mesh(new THREE.PlaneGeometry(0.35, 0.45), F(0xf3ead2), 0, 0.81, 0.05, desk); treaty.rotation.x = -Math.PI / 2; const quill = capsule(0.01, 0.25, F(0xf4f0e6), desk); quill.position.set(0.25, 0.95, 0.1); quill.rotation.z = 0.5;
const carrots = []; for (let i = 0; i < 8; i++) { const c = mesh(new THREE.ConeGeometry(0.03, 0.16, 8), F(0xe8782a), 0, -300, 0, S); c.rotation.x = Math.PI / 2; carrots.push(c); }
const flash = blob(1, new THREE.MeshBasicMaterial({ color: 0xffd060, transparent: true, opacity: 0.9 }), 0, -300, 0, S); flash.userData.ink = true;
const smoke = []; for (let i = 0; i < 10; i++) smoke.push(blob(1, F(0x6a6a6a, { opacity: 0.9 }), 0, -300, 0, S));

// ---------- field ----------
const fld = zone('fld', 0); mesh(roundedBox(120, 0.4, 120, 0.1), F(0x7ab04a), 0, -0.2, -20, fld);
{ const r = rng(5); for (let i = 0; i < 18; i++) { const tr = new THREE.Group(); tr.position.set((r() - 0.5) * 40, 0, -10 - r() * 14); fld.add(tr); mesh(new THREE.CylinderGeometry(0.15, 0.22, 2, 10), F(0x6a4a2e), 0, 1, 0, tr); blob(1.3, F([0x3f7a3a, 0x4a8a42, 0x356a30][i % 3]), 0, 2.6, 0, tr, 1, 1.15, 1); }
  for (let i = 0; i < 60; i++) blob(0.06, F([0xf2e04a, 0xf4f0e6, 0xd87aa8][i % 3], { bump: 0.2 }), (r() - 0.5) * 14, 0.02, -6 + r() * 10, fld, 1, 0.6, 1); for (let L2 = 0; L2 < 2; L2++) for (let i = 0; i < 7; i++) blob(4 + r() * 3, new THREE.MeshBasicMaterial({ color: [0x9ac87a, 0x8ab86a][L2] }), (i - 3) * 11 + r() * 4, -1.5, -32 - L2 * 8, fld, 2.2, 0.8, 1); }
const chateau = new THREE.Group(); chateau.position.set(6, 0, -24); fld.add(chateau); mesh(roundedBox(6, 3, 2, 0.1), F(0xf0e6d0), 0, 1.5, 0, chateau); for (const x of [-3, 3]) { mesh(new THREE.CylinderGeometry(0.8, 0.8, 4, 16), F(0xf0e6d0), x, 2, 0, chateau); mesh(new THREE.ConeGeometry(0.95, 1.4, 16), F(0x3a4a6a), x, 4.7, 0, chateau); }
for (let i = 0; i < 4; i++) { const r = rng(i + 40); const c = new THREE.Group(); c.position.set((r() - 0.5) * 40, 11 + r() * 4, -45); fld.add(c); for (let j = 0; j < 4; j++) blob(1.5 + r(), new THREE.MeshBasicMaterial({ color: 0xffffff }), (j - 1.5) * 1.7, r() * 0.6, 0, c, 1.3, 0.7, 0.6); }
// farm (flashback, warm tint) & tent
const farm = zone('farm', 120); mesh(roundedBox(30, 0.4, 30, 0.1), F(0xa8c86a), 0, -0.2, 0, farm); { const fc = new THREE.Group(); farm.add(fc); for (let i = 0; i < 10; i++) mesh(roundedBox(0.08, 0.6, 0.08, 0.02), F(0x8a6a44), -2 + i * 0.45, 0.3, -1.2, fc); mesh(roundedBox(4.2, 0.06, 0.04, 0.02), F(0x8a6a44), 0, 0.45, -1.2, fc); mesh(roundedBox(2.4, 1.8, 2, 0.1), F(0xa64b2a), 2.6, 0.9, -3, farm); const rf = mesh(new THREE.ConeGeometry(1.9, 1.0, 4), F(0x5a3a26), 2.6, 2.3, -3, farm); rf.rotation.y = Math.PI / 4; }
const tent = zone('tent', 160); mesh(roundedBox(14, 0.4, 14, 0.1), F(0x9ab06a), 0, -0.2, 0, tent); { const tn = new THREE.Group(); tent.add(tn); tn.position.z = -3.2; const tm = mesh(new THREE.ConeGeometry(3, 3.6, 8, 1, true), F(0xf4ead8), 0, 1.8, -1.5, tn); tm.material.side = THREE.DoubleSide; for (let i = 0; i < 8; i++) { const st = mesh(roundedBox(0.04, 3.4, 0.6, 0.02), F(0x1f3a8a), Math.sin(i / 8 * Math.PI * 2) * 1.6, 1.6, -1.5 + Math.cos(i / 8 * Math.PI * 2) * 1.6, tn); st.rotation.y = i / 8 * Math.PI * 2; } const frT = canvasTex(96, 64, (g) => { ['#1f3a8a', '#f4f0e8', '#c8102e'].forEach((c, i) => { g.fillStyle = c; g.fillRect(i * 32, 0, 32, 64); }); }); mesh(new THREE.PlaneGeometry(0.9, 0.6), new THREE.MeshStandardMaterial({ map: frT, side: THREE.DoubleSide }), 1.5, 2.6, -0.3, tn); }
// waterloo flash zone
const wl = zone('wl', 200); mesh(roundedBox(60, 0.4, 60, 0.1), F(0x6a5a4a), 0, -0.2, -10, wl);

// ---------- toon + post ----------
const gradMap = (() => { const d = new Uint8Array([70, 70, 70, 255, 160, 160, 160, 255, 255, 255, 255, 255]); const t = new THREE.DataTexture(d, 3, 1, THREE.RGBAFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const INK = new THREE.MeshBasicMaterial({ color: 0x15100c, side: THREE.BackSide }); const toonCache = new Map();
function toToon(m) { if (toonCache.has(m)) return toonCache.get(m); const keepMap = m.map && m.map.image && m.map.image.width > 64; const n = new THREE.MeshToonMaterial({ color: m.color, map: keepMap ? m.map : null, gradientMap: gradMap, side: m.side, emissive: m.emissive || new THREE.Color(0), emissiveIntensity: m.emissiveIntensity ?? 1, transparent: m.transparent, opacity: m.opacity }); toonCache.set(m, n); return n; }
function inkify(root) { const list = []; root.traverse((o) => { if (o.isMesh && !o.userData.ink) list.push(o); });
  for (const o of list) { if (o.material.isMeshBasicMaterial || o.material.isMeshToonMaterial) continue; o.material = toToon(o.material); const gp = o.geometry.parameters || {};
    if (o.geometry.type === 'PlaneGeometry' || o.geometry.type === 'CircleGeometry' || (gp.width || 0) > 30 || o.material.opacity < 0.01) continue; o.geometry.computeBoundingSphere(); const ws = new THREE.Vector3(); o.getWorldScale(ws); const r = o.geometry.boundingSphere.radius * Math.max(ws.x, ws.y, ws.z); if (r < 0.012 || r > 14) continue;
    const ol = new THREE.Mesh(o.geometry, INK); ol.userData.ink = true; ol.castShadow = false; ol.scale.setScalar(1 + Math.min(0.12, 0.018 / Math.max(r, 0.05))); o.add(ol); } }
inkify(S);
const composer = new EffectComposer(renderer); composer.setSize(W, H); composer.addPass(new RenderPass(S, cam));
const ssao = new SSAOPass(S, cam, W, H); ssao.kernelRadius = 0.18; ssao.minDistance = 0.001; ssao.maxDistance = 0.06; composer.addPass(ssao);
const bokeh = new BokehPass(S, cam, { focus: 2.0, aperture: 0.0016, maxblur: 0.008 }); composer.addPass(bokeh);
const bloomP = new UnrealBloomPass(new THREE.Vector2(W, H), 0.25, 0.5, 0.86); composer.addPass(bloomP); window.__bloom = bloomP; window.__ssao = ssao; window.__bokeh = bokeh; composer.addPass(new OutputPass());
const grade = new ShaderPass({ uniforms: { tDiffuse: { value: null }, red: { value: 0 } }, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }', fragmentShader: 'uniform sampler2D tDiffuse; uniform float red; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); vec3 x = c.rgb; x = mix(vec3(dot(x, vec3(0.299,0.587,0.114))), x, 1.12); x = x * vec3(1.03, 1.0, 0.97) + vec3(0.01, 0.0, 0.015); x = mix(x, vec3(dot(x, vec3(0.4,0.4,0.2))) * vec3(1.35, 0.55, 0.4), red); float v = smoothstep(1.15, 0.35, length(vUv - 0.5) * 1.4); x *= mix(0.84 - red * 0.3, 1.0, v); gl_FragColor = vec4(x, c.a); }' });
composer.addPass(grade);

// ---------- SHOTS ----------
const SH = [
  { t: [0.00, 2.42], z: 'fld', id: 'hook', cam: [[0.4, 1.3, 3.2], [0.2, 1.25, 2.6]], look: [[0, 1.2, 0], [0, 1.25, 0]], fov: 36, ap: 0.0018 },
  { t: [2.42, 3.78], z: 'wl', id: 'waterloo', cam: [[0.5, 1.6, 3.4], [0.4, 1.6, 3.0]], look: [[0, 1.3, -2], [0, 1.4, -2]], fov: 40, ap: 0.0008 },
  { t: [3.78, 6.31], z: 'tent', id: 'treaty', cam: [[0.7, 2.15, 2.5], [0.4, 2.05, 2.1]], look: [[0, 1.0, -0.2], [0, 1.05, -0.2]], fov: 36, ap: 0.0018 },
  { t: [6.31, 12.01], z: 'tent', id: 'happy', cam: [[0.6, 1.4, 3.6], [0.3, 1.35, 3.0]], look: [[0, 1.0, 0.6], [0, 1.05, 0.6]], fov: 38, ap: 0.0016 },
  { t: [12.01, 16.55], z: 'tent', id: 'order', cam: [[0.9, 1.45, 2.8], [0.6, 1.4, 2.3]], look: [[-0.2, 1.25, 0.6], [-0.2, 1.3, 0.6]], fov: 36, ap: 0.002 },
  { t: [16.55, 21.89], z: 'fld', id: 'cages', cam: [[0.2, 1.6, 5.6], [-0.1, 1.5, 4.8]], look: [[-0.2, 0.7, 0], [-0.2, 0.6, 0]], fov: 38, ap: 0.0014 },
  { t: [21.89, 27.78], z: 'farm', id: 'farm', cam: [[0.8, 1.3, 3.0], [0.5, 1.2, 2.5]], look: [[0, 0.6, 0], [0, 0.6, 0]], fov: 38, ap: 0.0016 },
  { t: [27.78, 32.80], z: 'fld', id: 'open', cam: [[2.2, 1.4, 4.6], [1.8, 1.35, 4.0]], look: [[0, 0.9, 0.2], [0, 0.9, 0.2]], fov: 38, ap: 0.0012 },
  { t: [32.80, 36.49], z: 'fld', id: 'stare', cam: [[0.0, 0.35, 1.7], [0.0, 0.3, 1.2]], look: [[0, 0.25, -0.6], [0, 0.25, -0.6]], fov: 34, ap: 0.0024 },
  { t: [36.49, 43.79], z: 'fld', id: 'attack', cam: [[1.6, 1.3, 3.4], [1.2, 1.2, 2.8]], look: [[0, 0.9, 0.6], [0, 0.9, 0.8]], fov: 38, ap: 0.0012 },
  { t: [43.79, 51.04], z: 'fld', id: 'run', cam: [[3.5, 1.5, 3.0], [3.0, 1.5, 0.5]], look: [[0, 1.0, 1.0], [0, 1.0, -1.6]], fov: 40, ap: 0.0010 },
  { t: [51.04, 55.28], z: 'fld', id: 'jump', cam: [[1.4, 1.4, 1.6], [1.2, 1.35, 1.3]], look: [[0, 1.1, -1.8], [0, 1.1, -1.8]], fov: 38, ap: 0.0014 },
  { t: [55.28, 59.30], z: 'fld', id: 'end', cam: [[0.6, 1.6, 3.6], [0.3, 1.5, 4.6]], look: [[0, 1.2, -1.6], [0, 1.4, -2.6]], fov: 40, ap: 0.0010 },
];
const PEOPLE = [NAP, AIDE, ...GREN, FARMER];
function resetAll() { PEOPLE.forEach((p) => { poseReset(p); away(p.g); }); rabbits.forEach((r) => { rReset(r); away(r.g); }); [napGun, ...cages, carriage, desk, ...carrots, flash, ...smoke].forEach(away); cages.forEach((c) => (c.userData.door.rotation.x = 0)); carriage.userData.door.rotation.y = 0; carriage.rotation.set(0, 0, 0); napHat.rotation.set(0, 0, 0); napHat.position.set(0, 0.19, -0.02); grade.uniforms.red.value = 0; }
const holdGun = (p, aim = 0) => { p.arms[1].rotation.set(-1.25 - aim * 0.3, 0, 0.15); p.arms[0].rotation.set(-1.05 - aim * 0.3, 0, -0.45); p.g.updateMatrixWorld(true); const h = handPos(p, 1); napGun.position.copy(h); napGun.rotation.set(-aim * 0.3, p.g.rotation.y, 0); };

window.draw = (j) => {
  const t = j / FPS; const sh = SH.find((s) => t >= s.t[0] && t < s.t[1]) || SH[SH.length - 1];
  const q = (t - sh.t[0]) / (sh.t[1] - sh.t[0]), u = ease(q), s = t - sh.t[0], kk = Math.floor(j / 2), X = zones[sh.z].position.x;
  let C = lerp3(sh.cam[0], sh.cam[1], u), Lk = lerp3(sh.look[0], sh.look[1], u), fov = sh.fov, shake = 0;
  resetAll(); C = [C[0] + X, C[1], C[2]]; Lk = [Lk[0] + X, Lk[1], Lk[2]];
  L.key.target.position.set(X, 0, 0); L.key.position.set(X + 6, 12, 9); RIM.position.set(X - 6, 6, -8); RIM.target.position.set(X, 0, 0);
  S.background.setHex({ fld: 0xb8e0f4, wl: 0x5a4a4a, tent: 0xb8e0f4, farm: 0xf4dca8 }[sh.z]);
  const at = (p, x, z, ry = 0) => { p.g.position.set(X + x, 0, z); p.g.rotation.y = ry; blink(p, kk, p.seed % 7); p.body.scale.y = 1 + Math.sin(t * 2.2 + p.seed) * 0.012; };
  const rAt = (r, x, z, ry = 0) => { r.g.position.set(X + x, 0, z); r.g.rotation.y = ry; };

  if (sh.id === 'hook') { at(NAP, 0, 0, -0.15); NAP.g.position.z = lerp(-0.6, 0.0, ease(Math.min(1, s / 1.2))); walk(NAP, t, 7, 0.35 * (1 - Math.min(1, s / 1.4))); holdGun(NAP, 0); napGun.rotation.set(-1.3, 0, 0.3); NAP.arms[1].rotation.set(-2.6, 0, 0.5); NAP.g.updateMatrixWorld(true); const h = handPos(NAP, 1); napGun.position.copy(h); napGun.position.y += 0.15;
    browDown(NAP, 0.6); mouthShape(NAP, 1.2, 0.4); NAP.mouth.rotation.z = 0.15; look(NAP, 0, 0); NAP.head.rotation.x = -0.1; GREN.slice(0, 2).forEach((p, i) => { at(p, i ? 1.3 : -1.3, -1.4, 0); p.arms[1].rotation.set(-0.3, 0, 2.35); }); }
  if (sh.id === 'waterloo') { grade.uniforms.red.value = 0.8; shake = s < 0.5 ? 0.07 : 0.03; flash.position.set(X + 0.3, 1.8, -7); flash.scale.setScalar(0.4 + Math.min(1, s * 3) * 1.2); flash.material.opacity = Math.max(0, 0.9 - s * 0.9);
    smoke.forEach((m, i) => { const r = rng(i + 3); m.position.set(X + (r() - 0.5) * 8, 0.6 + r() * 2 + s, -6 - r() * 4); m.scale.setScalar(0.5 + r() * 0.6 + s * 0.3); });
    GREN.forEach((p, i) => { at(p, -1.6 + i * 1.6, -1.2 - (i % 2) * 0.6, 0); browDown(p, -0.8); mouthShape(p, 1.2, 2.0); p.arms.forEach((a, k) => a.rotation.set(-0.3, 0, (k ? 1 : -1) * 1.4)); }); }
  if (sh.id === 'treaty') { desk.position.set(X, -0.22, 0); at(NAP, 0, -0.55, 0); NAP.arms[1].rotation.set(-1.1, 0, 0.1); NAP.head.rotation.x = 0.35; look(NAP, 0, -1); quill.position.set(0.15 + Math.sin(t * 14) * 0.05, 0.92, 0.1); if (s > 1.6) { NAP.head.rotation.x = 0; look(NAP, 0.3, 0.2); mouthShape(NAP, 1.5, 0.5); NAP.mouth.rotation.z = 0.2; } }
  if (sh.id === 'happy') { at(NAP, 0, 0.6, 0); const jmp = Math.max(0, Math.sin(t * 7)); NAP.g.position.y = jmp * 0.25; NAP.arms.forEach((a, k) => a.rotation.set(-0.3, 0, (k ? 1 : -1) * (2.2 + Math.sin(t * 7) * 0.3))); mouthShape(NAP, 1.5, 1.2); browDown(NAP, -0.5); napHat.rotation.z = Math.sin(t * 7) * 0.15; NAP.legs.forEach((l, i) => (l.rotation.x = Math.sin(t * 7 + i * Math.PI) * 0.4));
    GREN.slice(0, 2).forEach((p, i) => { at(p, i ? 1.4 : -1.4, -0.4, i ? -0.4 : 0.4); look(p, i ? -0.7 : 0.7, 0); lidsDown(p, 0.3); browDown(p, -0.2); }); }
  if (sh.id === 'order') { at(NAP, -0.3, 0.6, 0.5); talkMouth(NAP, t, s < 3.8); NAP.arms[1].rotation.set(-1.3 + Math.sin(t * 4) * 0.2, 0, 0.3); browDown(NAP, -0.3); look(NAP, 0.7, 0); at(AIDE, 0.8, 0.5, -0.6); AIDE.arms[1].rotation.set(-0.3, 0, s > 4.0 ? 2.35 : 0.1); look(AIDE, -0.6, 0); }
  if (sh.id === 'cages') { at(AIDE, -1.3, 0.5, 0.6); AIDE.arms[1].rotation.set(-0.3, 0, s < 2.9 ? 2.35 : 0.1); talkMouth(AIDE, t, s < 2.9); if (s > 3.2) { AIDE.arms[0].rotation.set(-1.4, 0, -0.5); mouthShape(AIDE, 1.5, 0.5); }
    cages.forEach((c, i) => { const pop = backOut(Math.max(0, (s - 3.3 - i * 0.12) / 0.3)); c.position.set(X - 0.55 + (i % 3) * 0.85, Math.floor(i / 3) * 0.52, -0.4 - Math.floor(i / 3) * 0.01); c.scale.setScalar(Math.max(0.001, pop)); });
    rabbits.slice(0, 18).forEach((r, i) => { const c = cages[i % 6]; const pop = backOut(Math.max(0, (s - 3.3 - (i % 6) * 0.12) / 0.3)); rAt(r, c.position.x - X - 0.25 + Math.floor(i / 6) * 0.25, c.position.z, 0); r.g.position.y = c.position.y + 0.06; r.g.scale.setScalar(Math.max(0.001, pop) * 0.8); r.head.rotation.y = Math.sin(t * 3 + i) * 0.3; }); }
  if (sh.id === 'farm') { at(FARMER, 0.2, 0.0, -0.3); FARMER.arms[1].rotation.set(-1.2, 0, 0.2); FARMER.g.updateMatrixWorld(true); const h = handPos(FARMER, 1); carrots.forEach((c, i) => { if (i < 3) { c.position.set(h.x + (i - 1) * 0.05, h.y, h.z + 0.08); } }); mouthShape(FARMER, 1.4, 0.4); FARMER.mouth.rotation.z = 0.2;
    rabbits.slice(0, 12).forEach((r, i) => { const a = i / 12 * Math.PI * 2; const d = lerp(2.4, 0.45, ease(Math.min(1, s / 2.0 + (i % 3) * 0.05))); rAt(r, 0.2 + Math.cos(a) * d, Math.sin(a) * d * 0.6 + 0.2, Math.PI / 2 - a + Math.PI); hop(r, t, i, d > 0.5 ? 1 : 0.2); r.head.rotation.x = d < 0.6 ? -0.4 : 0; }); }
  if (sh.id === 'open') { at(NAP, 0, 1.2, Math.PI); holdGun(NAP, 0.2); browDown(NAP, 0.7); look(NAP, 0, -0.4); NAP.head.rotation.x = 0.1; NAP.g.rotation.y = Math.PI; GREN.slice(0, 2).forEach((p, i) => { at(p, i ? 1.3 : -1.3, 0.9, Math.PI); });
    cages.forEach((c, i) => { c.position.set(X - 1.2 + (i % 3) * 0.9 + (i > 2 ? 0.45 : 0), 0, -0.8 - (i > 2 ? 0.7 : 0)); c.userData.door.rotation.x = s > 1.0 ? lerp(0, 1.5, backOut(Math.min(1, (s - 1.0) / 0.4))) : 0; });
    rabbits.slice(0, 18).forEach((r, i) => { const c = cages[i % 6]; rAt(r, c.position.x - X - 0.2 + Math.floor(i / 6) * 0.2, c.position.z + (s > 1.4 ? Math.min(0.6, (s - 1.4) * 0.5) : 0), 0); r.head.rotation.y = Math.sin(t * 3 + i) * 0.3; }); }
  if (sh.id === 'stare') { rabbits.slice(0, 7).forEach((r, i) => { rAt(r, -0.75 + i * 0.25, -0.5 - Math.abs(i - 3) * 0.08, 0); r.g.scale.setScalar(1.3); r.head.rotation.x = -0.15; r.pupils.forEach((p) => p.scale.copy(p.userData.base).multiplyScalar(s > 1.7 ? 1.7 : 1.2)); if (s > 1.8) { r.teeth.scale.set(1.3, 1.6, 1); r.ears.forEach((e) => (e.rotation.x = -0.3)); } }); }
  if (sh.id === 'attack') { at(NAP, 0, 0.6, 0.2); NAP.arms.forEach((a, k) => a.rotation.set(-0.3 + Math.sin(t * 12 + k) * 0.4, 0, (k ? 1 : -1) * 1.3)); browDown(NAP, -0.9); mouthShape(NAP, 1.2, 2.0); NAP.g.rotation.z = Math.sin(t * 10) * 0.06; napHat.rotation.z = Math.sin(t * 9) * 0.25;
    rabbits.slice(0, 30).forEach((r, i) => { const climb = i < 6 && s > 2.6; if (climb) { r.g.position.set(X + (i % 2 ? 0.15 : -0.15), 0.25 + (i % 3) * 0.3 + Math.sin(t * 8 + i) * 0.02, 0.75); r.g.rotation.set(-1.2, 0, 0); return; } const ph = (s * 0.35 + i * 0.07) % 1; const a = i * 2.3; const d = lerp(3.5, 0.4, Math.min(1, s * 0.5 + (i % 5) * 0.06)); rAt(r, Math.cos(a) * d, 0.6 + Math.sin(a) * d * 0.7, -a - Math.PI / 2); hop(r, t, i); });
    GREN.slice(0, 2).forEach((p, i) => { at(p, i ? 1.1 : -1.1, 0.4, i ? -0.5 : 0.5); p.arms[1].rotation.set(-1.8 + Math.sin(t * 9 + i) * 0.8, 0, 0.3); p.g.rotation.x = 0.1; browDown(p, 0.7); mouthShape(p, 1.1, 1.4); }); shake = 0.006; }
  if (sh.id === 'run') { carriage.position.set(X, 0, -1.8); carriage.rotation.y = 0; const z = lerp(2.0, -1.2, ease(Math.min(1, q * 1.1))); at(NAP, 0.35, z, Math.PI); walk(NAP, t, 14, 0.8); NAP.arms.forEach((a, k) => a.rotation.set(-0.6 + Math.sin(t * 14 + k * 3) * 0.6, 0, (k ? 1 : -1) * 1.0)); mouthShape(NAP, 1.2, 2.0); browDown(NAP, -0.9);
    if (s > 5.25) { NAP.head.rotation.y = 0.8; mouthShape(NAP, 1.4, 2.4); carriage.userData.door.rotation.y = -backOut(Math.min(1, (s - 5.4) / 0.4)) * 1.4; }
    rabbits.slice(0, 26).forEach((r, i) => { const zz = z + 0.6 + (i % 5) * 0.3 + Math.floor(i / 5) * 0.35; rAt(r, (i % 5 - 2) * 0.35, zz, Math.PI); hop(r, t, i * 0.8); }); }
  if (sh.id === 'jump') { carriage.position.set(X, 0, -1.8); carriage.userData.door.rotation.y = -1.4; NAP.g.position.set(X - 0.35, 0.55, -1.75); NAP.g.rotation.y = 0.3; NAP.legs.forEach((l) => l.rotation.set(-1.4, 0, 0)); browDown(NAP, -0.9); mouthShape(NAP, 1.2, 2.2); look(NAP, 0.7, -0.3); blink(NAP, kk, 3);
    rabbits.slice(0, 8).forEach((r, i) => { const d = s - i * 0.35; if (d < 0) { rAt(r, 0.4 + (i % 3) * 0.2, -0.6, Math.PI); hop(r, t, i); return; } const a = Math.min(1, d / 0.45); r.g.position.set(X + lerp(0.4, 0.1 - (i % 3) * 0.15, a), Math.sin(a * Math.PI) * 0.7 + a * 0.55, lerp(-0.6, -1.7, a)); r.g.rotation.set(-0.4, Math.PI, 0); }); }
  if (sh.id === 'end') { carriage.position.set(X + lerp(0, -1.2, q), Math.abs(Math.sin(t * 10)) * 0.03, -1.8 - q * 1.5); carriage.rotation.y = q * 0.4; carriage.userData.wheels.forEach((w) => (w.rotation.z = t * 8)); NAP.g.position.set(carriage.position.x - 0.4, 0.75, carriage.position.z + 0.2); NAP.g.rotation.y = 0.2; NAP.legs.forEach((l) => l.rotation.set(-1.4, 0, 0)); mouthShape(NAP, 1.2, 2.0); browDown(NAP, -0.9);
    napHat.position.set(0, 0.19, -0.02); rabbits.slice(0, 12).forEach((r, i) => { rAt(r, -1.4 + i * 0.25, 0.4 + (i % 2) * 0.3, Math.PI); r.head.rotation.x = -0.2; if (i === 0) { r.g.position.set(NAP.g.position.x, 1.82, NAP.g.position.z); r.g.scale.setScalar(0.8); } }); }

  if (shake) { const r = rng(j * 97 + 3); C = [C[0] + (r() - 0.5) * shake, C[1] + (r() - 0.5) * shake, C[2]]; }
  { const hh = 0.012; C = [C[0] + Math.sin(t * 1.3) * hh + Math.sin(t * 2.9) * hh * 0.5, C[1] + Math.sin(t * 1.7 + 1) * hh * 0.8, C[2]]; }
  { const dv = [C[0] - Lk[0], C[1] - Lk[1], C[2] - Lk[2]]; const dl = Math.hypot(...dv); if (dl < 3.5 && sh.id !== 'stare') { const kf = 1 + 0.4 * (1 - dl / 3.5); C = [Lk[0] + dv[0] * kf, Lk[1] + dv[1] * kf, Lk[2] + dv[2] * kf]; } }
  cam.position.set(...C); cam.lookAt(...Lk); cam.fov = Math.min(88, fov * FOVK); cam.updateProjectionMatrix();
  bokeh.uniforms.focus.value = cam.position.distanceTo(new THREE.Vector3(...Lk)); bokeh.uniforms.aperture.value = sh.ap;
  if (window.DBG) window.DBG(); composer.render(); return true;
};
window.ready = true;
window.__S = S; window.__cam = cam;
window.__probe = (x = 0, y = 0) => { const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(x, y), cam); const hits = rc.intersectObjects(S.children, true).filter((h) => h.object.visible); return hits.slice(0, 4).map((h) => { const o = h.object; const wp = new THREE.Vector3(); o.getWorldPosition(wp); return [o.geometry.type, JSON.stringify(o.geometry.parameters || {}).slice(0, 80), o.userData.ink ? 'ink' : '', '#' + (o.material.color ? o.material.color.getHexString() : ''), wp.toArray().map((v) => v.toFixed(2)).join(','), h.distance.toFixed(2)].join(' | '); }); };
