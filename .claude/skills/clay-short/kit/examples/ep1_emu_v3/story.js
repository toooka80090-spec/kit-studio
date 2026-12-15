// حرب الإيمو — Emu War 1932 (TOON v3, 24 fps). window.draw(j), t = j / 24 (voice timeline).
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
const F = (c, o = {}) => clay(c, o); const SPHg = new THREE.SphereGeometry(1, 20, 14);
const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
const away = (o) => o.position.set(0, -300, 0);
const backOut = (x) => { x = Math.max(0, Math.min(1, x)); const c1 = 1.7, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
function poseReset(p) { p.g.rotation.set(0, 0, 0); p.head.rotation.set(0, 0, 0); p.arms.forEach((a) => a.rotation.set(0, 0, 0)); p.legs.forEach((l) => l.rotation.set(0, 0, 0)); look(p, 0, 0); browDown(p, 0); lidsDown(p, 0); mouthShape(p, 1.1, 0.6); p.mouth.rotation.z = 0; }
function walk(p, t, sp = 8, amp = 0.45) { const s = Math.sin(t * sp); p.legs[0].rotation.x = s * amp; p.legs[1].rotation.x = -s * amp; p.arms[0].rotation.x = -s * amp * 0.8; p.arms[1].rotation.x = s * amp * 0.8; p.g.position.y += Math.abs(Math.cos(t * sp)) * 0.03; }
const handPos = (p, i = 1) => { const v = new THREE.Vector3(); p.arms[i].userData.hand.getWorldPosition(v); return v; };
const catchlights = (p) => { const CL = new THREE.MeshBasicMaterial({ color: 0xffffff }); p.pupils.forEach((pp) => { const c = new THREE.Mesh(SPHg, CL); c.scale.setScalar(0.32); c.position.set(-0.35, 0.4, 1.05); c.userData.ink = true; pp.add(c); }); };

const S = new THREE.Scene(); S.background = new THREE.Color(0xf4c98a);
const L = lights(S, { sky: 0xfff0d8, ground: 0xa06040, key: 0xffe8c8, keyI: 2.5, pos: [6, 12, 9], fill: 1.3 });
L.key.shadow.camera.left = -12; L.key.shadow.camera.right = 12; L.key.shadow.camera.top = 12; L.key.shadow.camera.bottom = -10; L.key.shadow.camera.far = 80;
const RIM = new THREE.DirectionalLight(0xffd0a0, 1.2); RIM.position.set(-6, 6, -8); S.add(RIM); S.add(RIM.target);
const zones = {}; const zone = (n, x) => { const g = new THREE.Group(); g.position.set(x, 0, 0); S.add(g); zones[n] = g; return g; };

// ================= EMU =================
function makeEmu() { const g = new THREE.Group(); const Bd = F(0x6a5a4a), Bd2 = F(0x5a4a3c), Nk = F(0x6a8aa8), Bk = F(0x2a2420), Lg = F(0x8a7a6a), Wt = F(0xfbf7ee, { rough: 0.4 }), Dk = F(0x15100c);
  const body = new THREE.Group(); body.position.y = 1.0; g.add(body); blob(0.42, Bd, 0, 0, 0, body, 0.85, 0.8, 1.2);
  { const r = rng(7); for (let i = 0; i < 18; i++) { const a = r() * Math.PI * 2, b = r() * Math.PI - 1.2; const c = mesh(new THREE.ConeGeometry(0.07, 0.2, 5), i % 2 ? Bd : Bd2, Math.cos(a) * 0.33, Math.sin(b) * 0.22 - 0.1, Math.sin(a) * 0.45, body); c.rotation.set(Math.PI + Math.sin(a) * 0.5, 0, Math.cos(a) * 0.6); } }
  const tail = blob(0.18, Bd2, 0, 0.05, -0.48, body, 0.9, 0.8, 1);
  const neck = new THREE.Group(); neck.position.set(0, 0.18, 0.38); body.add(neck); const nk = capsule(0.07, 0.55, Nk, neck); nk.position.set(0, 0.33, 0.06); nk.rotation.x = 0.15; for (let i = 0; i < 5; i++) blob(0.075, Bd2, 0, 0.05 + i * 0.07, 0.0, neck, 1.1, 0.6, 1.05);
  const head = new THREE.Group(); head.position.set(0, 0.68, 0.14); neck.add(head); blob(0.12, Nk, 0, 0, 0, head, 0.9, 1, 1.15); const beak = blob(0.06, Bk, 0, -0.03, 0.15, head, 0.8, 0.55, 1.4);
  const pupils = [], lids = []; for (const sx of [-1, 1]) { blob(0.05, Wt, sx * 0.075, 0.03, 0.06, head, 1, 1.15, 0.7); const p = blob(0.027, Dk, sx * 0.09, 0.03, 0.08, head, 1, 1.2, 0.6); const c = new THREE.Mesh(SPHg, new THREE.MeshBasicMaterial({ color: 0xffffff })); c.scale.setScalar(0.35); c.position.set(-0.3, 0.4, 1.0); c.userData.ink = true; p.add(c); pupils.push(p); lids.push(blob(0.053, Nk, sx * 0.075, 0.09, 0.06, head, 1.05, 0.5, 0.72)); }
  for (let i = 0; i < 4; i++) blob(0.03, Bd2, (i - 1.5) * 0.02, 0.12, -0.02 - i * 0.02, head, 1, 1.6, 1); // crest feathers
  const legs = []; for (const sx of [-1, 1]) { const pv = new THREE.Group(); pv.position.set(sx * 0.14, -0.15, 0.05); body.add(pv); capsule(0.055, 0.32, Bd, pv).position.y = -0.18; const sh = new THREE.Group(); sh.position.y = -0.4; pv.add(sh); capsule(0.035, 0.36, Lg, sh).position.y = -0.2; for (let k = -1; k <= 1; k++) { const toe = capsule(0.02, 0.12, Lg, sh); toe.position.set(k * 0.05, -0.42, 0.07); toe.rotation.set(1.4, 0, -k * 0.4); } pv.userData.shin = sh; legs.push(pv); }
  return { g, body, neck, head, beak, pupils, lids, legs, tail };
}
function emuRun(e, t, sp = 14, amp = 0.75) { const s = Math.sin(t * sp); e.legs[0].rotation.x = s * amp; e.legs[1].rotation.x = -s * amp; e.legs.forEach((l, i) => (l.userData.shin.rotation.x = Math.max(0, (i ? -s : s)) * 0.9)); e.body.position.y = 1.0 + Math.abs(Math.cos(t * sp)) * 0.07; e.neck.rotation.x = 0.35 + Math.sin(t * sp * 2) * 0.08; e.body.rotation.x = 0.12; }
function emuReset(e) { e.g.rotation.set(0, 0, 0); e.g.scale.setScalar(1); e.body.rotation.set(0, 0, 0); e.body.position.y = 1.0; e.neck.rotation.set(0, 0, 0); e.head.rotation.set(0, 0, 0); e.legs.forEach((l) => { l.rotation.set(0, 0, 0); l.userData.shin.rotation.set(0, 0, 0); }); e.lids.forEach((l) => (l.position.y = 0.09)); }
const emus = []; for (let i = 0; i < 16; i++) { const e = makeEmu(); S.add(e.g); emus.push(e); }

// ================= PEOPLE =================
const slouch = (p, col = 0x7a6a44) => { const h = new THREE.Group(); h.position.set(0, 0.16, 0); p.head.add(h); mesh(new THREE.CylinderGeometry(0.34, 0.36, 0.03, 28), F(col), 0, 0, 0, h); mesh(new THREE.CylinderGeometry(0.17, 0.2, 0.17, 20), F(col), 0, 0.09, 0, h); mesh(new THREE.CylinderGeometry(0.205, 0.205, 0.04, 20), F(0x3a2a1a), 0, 0.03, 0, h); const up = mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.03, 16, 1, false, 0, Math.PI), F(col), 0.2, 0.12, 0, h); up.rotation.z = Math.PI / 2; blob(0.035, F(0xd6a83f), 0.3, 0.13, 0, h); };
const SOLD = (i) => ({ shirt: 0x8a7a4a, pants: 0x7a6a40, skin: [0xf0c0a0, 0xe8b890, 0xf2c8a8][i % 3], hair: 0x6a4a2a, mustache: i === 0 });
const MAJOR = person({ ...SOLD(0), mustache: true, glasses: false }); slouch(MAJOR); catchlights(MAJOR); S.add(MAJOR.g); for (const sx of [-1, 1]) blob(0.07, F(0xb02a22), sx * 0.2, 0.78, 0, MAJOR.g, 1.3, 0.4, 1); blob(0.035, F(0xd6a83f), -0.1, 0.62, 0.15, MAJOR.g);
const SOLDS = [1, 2].map((i) => { const p = person(SOLD(i)); slouch(p); catchlights(p); S.add(p.g); return p; });
const FARM = [0, 1, 2].map((i) => { const p = person({ shirt: [0x5a7aa0, 0xb07a4a, 0x8aa06a][i], pants: 0x4a4038, skin: [0xe8b090, 0xf0c0a0, 0xd8a078][i], hair: 0x5a3a22, beard: i === 1, beardColor: 0x6a4a2a, mustache: i !== 1 }); slouch(p, [0xc8a86a, 0x8a6a44, 0xd8c08a][i]); catchlights(p); blob(0.03, F(0xd6a83f), -0.1, 0.66, 0.15, p.g); S.add(p.g); return p; });
const CLERK = person({ shirt: 0x2a2a34, pants: 0x2a2a34, skin: 0xf0c4a4, hair: 0x8a8a8a, glasses: true, mustache: true }); catchlights(CLERK); S.add(CLERK.g);

// ================= PROPS =================
function lewis() { const g = new THREE.Group(); const M = F(0x2a2e30, { rough: 0.4 }), Wd = F(0x6a4a2a);
  const sh = mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.7, 18), M, 0, 0, 0.25, g); sh.rotation.x = Math.PI / 2; for (let i = 0; i < 6; i++) { const f = mesh(new THREE.TorusGeometry(0.075, 0.012, 6, 16), F(0x3a3e40), 0, 0, -0.05 + i * 0.1, g); }
  const br = mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.25, 10), M, 0, 0, 0.72, g); br.rotation.x = Math.PI / 2;
  mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.05, 24), M, 0, 0.1, -0.05, g); mesh(roundedBox(0.09, 0.1, 0.35, 0.02), M, 0, 0, -0.2, g); const st = mesh(roundedBox(0.07, 0.11, 0.35, 0.03), Wd, 0, -0.03, -0.5, g); st.rotation.x = 0.15;
  for (const sx of [-1, 1]) { const lg = capsule(0.012, 0.35, M, g); lg.position.set(sx * 0.1, -0.18, 0.45); lg.rotation.set(-0.3, 0, sx * 0.35); }
  const flash = blob(0.2, new THREE.MeshBasicMaterial({ color: 0xffd040 }), 0, 0, 0.98, g, 1, 1, 1.8); flash.userData.ink = true; g.userData.flash = flash; return g; }
const guns = [lewis(), lewis()]; guns.forEach((gn) => S.add(gn));
const tracers = []; for (let i = 0; i < 14; i++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.9, 6), new THREE.MeshBasicMaterial({ color: 0xffe060 })); m.userData.ink = true; S.add(m); tracers.push(m); }
const ammo = []; for (let i = 0; i < 4; i++) { const b = mesh(roundedBox(0.5, 0.28, 0.3, 0.03), F(0x5a6a3a), 0, -300, 0, S); ammo.push(b); }
const jamPuff = []; for (let i = 0; i < 6; i++) jamPuff.push(blob(1, F(0xb8b4ac, { opacity: 0.9 }), 0, -300, 0, S));
const truck = new THREE.Group(); S.add(truck); { const B = F(0x4a5a3a), Dk = F(0x1a1a1a); mesh(roundedBox(1.0, 0.9, 1.3, 0.12), B, 0, 1.0, 1.0, truck); mesh(roundedBox(1.0, 0.55, 0.8, 0.12), B, 0, 0.8, 1.95, truck); mesh(roundedBox(0.9, 0.4, 0.05, 0.04), F(0x9ac8d8, { rough: 0.1 }), 0, 1.15, 1.66, truck); mesh(roundedBox(1.3, 0.12, 2.2, 0.04), F(0x6a4a2a), 0, 0.62, -0.75, truck); for (const sx of [-1, 1]) mesh(roundedBox(0.06, 0.35, 2.2, 0.02), F(0x6a4a2a), sx * 0.62, 0.85, -0.75, truck);
  truck.userData.wheels = []; for (const [x, z] of [[-0.62, 1.7], [0.62, 1.7], [-0.62, -1.2], [0.62, -1.2]]) { const w = mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.18, 18), Dk, x, 0.32, z, truck); w.rotation.z = Math.PI / 2; truck.userData.wheels.push(w); for (const sx2 of [-1, 1]) blob(0.1, F(0x8a8a8a), x + sx2 * 0.095, 0.32, z, truck, 0.3, 1, 1); } }
const dust = []; for (let i = 0; i < 14; i++) dust.push(blob(1, F(0xd8a878, { opacity: 0.85 }), 0, -300, 0, S));
const paperT = canvasTex(512, 720, (g, w, h) => { g.fillStyle = '#efe6cf'; g.fillRect(0, 0, w, h); g.fillStyle = '#29231f'; g.fillRect(30, 30, w - 60, 8); g.fillRect(30, 150, w - 60, 4);
  g.fillStyle = '#d8cdb0'; g.fillRect(60, 180, w - 120, 300); g.fillStyle = '#6a5a4a'; g.beginPath(); g.ellipse(250, 360, 90, 60, 0, 0, 7); g.fill(); g.fillStyle = '#6a8aa8'; g.fillRect(310, 230, 26, 110); g.beginPath(); g.arc(330, 228, 26, 0, 7); g.fill(); g.fillStyle = '#2a2420'; g.fillRect(352, 222, 28, 12); g.fillStyle = '#8a7a6a'; g.fillRect(220, 410, 10, 60); g.fillRect(270, 410, 10, 60);
  g.fillStyle = '#3a3026'; for (let y = 510; y < h - 40; y += 24) { g.fillRect(40, y, 200, 8); g.fillRect(272, y, 200, 8); } });
const paper = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.4), new THREE.MeshStandardMaterial({ map: paperT, side: THREE.DoubleSide, roughness: 0.9 })); paper.userData.ink = true; S.add(paper);

// ================= OUTBACK =================
const out = zone('out', 0); mesh(roundedBox(120, 0.4, 120, 0.1), F(0xc8804a), 0, -0.2, -20, out);
const wheatM = F(0xe8c45a); const wheat = []; { const r = rng(3); for (let i = 0; i < 260; i++) { const x = -9 + r() * 18, z = -12 + r() * 9; const g = new THREE.Group(); g.position.set(x, 0, z); out.add(g); const st = mesh(new THREE.CylinderGeometry(0.012, 0.016, 0.8, 4), wheatM, 0, 0.4, 0, g); blob(0.035, F(0xd8a83f), 0, 0.82, 0, g, 1, 2.2, 1); g.rotation.z = (r() - 0.5) * 0.2; wheat.push(g); } }
{ const r = rng(9); for (let i = 0; i < 26; i++) blob(0.4 + r() * 0.5, F([0x7a8a4a, 0x8a9a5a, 0x6a7a3a][i % 3]), (r() - 0.5) * 30, 0.05, 2 + r() * 8 - 30 * (i % 2), out, 1.4, 0.7, 1.2); for (let L2 = 0; L2 < 3; L2++) for (let i = 0; i < 7; i++) blob(4 + r() * 3, new THREE.MeshBasicMaterial({ color: [0xd89a6a, 0xcc8a5a, 0xbf7c50][L2] }), (i - 3) * 11 + r() * 4, -1.5, -30 - L2 * 8, out, 2.2, 0.8, 1); }
for (let i = 0; i < 5; i++) { const r = rng(i + 40); const c = new THREE.Group(); c.position.set((r() - 0.5) * 40, 12 + r() * 4, -50); out.add(c); for (let j = 0; j < 4; j++) blob(1.6 + r(), new THREE.MeshBasicMaterial({ color: 0xfff4e4 }), (j - 1.5) * 1.8, r() * 0.6, 0, c, 1.3, 0.7, 0.6); }
const fence = new THREE.Group(); out.add(fence); for (let i = 0; i < 14; i++) mesh(new THREE.CylinderGeometry(0.04, 0.05, 1.0, 6), F(0x6a4a2a), -9 + i * 1.4, 0.5, -2.6, fence); for (const y of [0.4, 0.8]) { const wr = mesh(new THREE.CylinderGeometry(0.008, 0.008, 18.4, 4), F(0x8a8a8a), 0, y, -2.6, fence); wr.rotation.z = Math.PI / 2; }
// office
const office = zone('office', 120); mesh(roundedBox(14, 0.4, 14, 0.1), F(0x7a5a3a), 0, -0.2, 0, office); mesh(roundedBox(10, 4, 0.2, 0.05), F(0xd8c8a0), 0, 2, -1.8, office); for (const x of [-3.2, 3.2]) mesh(roundedBox(0.2, 4, 8, 0.05), F(0xccbc94), x, 2, 2, office);
mesh(roundedBox(1.8, 0.08, 0.8, 0.03), F(0x5a3a22), 0, 0.76, -0.8, office); mesh(roundedBox(1.7, 0.72, 0.7, 0.04), F(0x4a2e1a), 0, 0.36, -0.85, office);
const auFlagT = canvasTex(192, 96, (g) => { g.fillStyle = '#1f2f6a'; g.fillRect(0, 0, 192, 96); g.fillStyle = '#f4f0e8'; for (const [x, y, r] of [[140, 30, 7], [160, 55, 6], [130, 70, 6], [175, 25, 5], [50, 75, 9]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } g.fillStyle = '#c8102e'; g.fillRect(0, 20, 96, 8); g.fillRect(44, 0, 8, 48); });
mesh(new THREE.PlaneGeometry(0.9, 0.45), new THREE.MeshStandardMaterial({ map: auFlagT }), 1.6, 2.4, -1.69, office);
// news desk
const news = zone('news', 160); mesh(roundedBox(10, 0.4, 10, 0.1), F(0x5a4030), 0, -0.2, 0, news);

// ================= toon + ink + post =================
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
composer.addPass(new ShaderPass({ uniforms: { tDiffuse: { value: null } }, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }', fragmentShader: 'uniform sampler2D tDiffuse; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); vec3 x = c.rgb; x = mix(vec3(dot(x, vec3(0.299,0.587,0.114))), x, 1.12); x = x * vec3(1.03, 1.0, 0.96) + vec3(0.01, 0.0, 0.02); float v = smoothstep(1.15, 0.35, length(vUv - 0.5) * 1.4); x *= mix(0.84, 1.0, v); gl_FragColor = vec4(x, c.a); }' }));

// ================= SHOTS (voice timeline; raw recording times - 0.05) =================
const T = (a, b) => [a - 0.05, b - 0.05];
const SH = [
  { t: T(0.00, 4.21), z: 'out', id: 'hook', cam: [[1.6, 1.05, 3.2], [1.9, 1.15, 3.9]], look: [[0, 1.1, 0], [0, 1.15, 0]], fov: 38, ap: 0.0018 },
  { t: T(4.21, 6.77), z: 'out', id: 'year', cam: [[0, 6.5, 10], [0, 4.2, 7.5]], look: [[0, 0.5, -7], [0, 0.6, -7]], fov: 40, ap: 0.0005 },
  { t: T(6.77, 11.78), z: 'out', id: 'invade', cam: [[3.5, 1.4, 1.0], [2.6, 1.3, 0.2]], look: [[0, 0.9, -6], [-0.5, 0.9, -7]], fov: 40, ap: 0.0008 },
  { t: T(11.78, 15.21), z: 'out', id: 'farmers', cam: [[0.8, 1.5, 4.0], [0.5, 1.45, 3.4]], look: [[0, 1.1, 0.5], [0, 1.1, 0.5]], fov: 38, ap: 0.0016 },
  { t: T(15.21, 18.41), z: 'office', id: 'ask', cam: [[2.4, 1.7, 1.0], [2.1, 1.65, 0.7]], look: [[0, 1.2, -0.7], [0, 1.2, -0.7]], fov: 38, ap: 0.0016 },
  { t: T(18.41, 24.30), z: 'out', id: 'send', cam: [[0, 1.4, 4.6], [0, 1.35, 4.0]], look: [[0, 1.0, 0.6], [0, 1.0, 0.6]], fov: 38, ap: 0.0012 },
  { t: T(24.30, 29.20), z: 'out', id: 'attack1', cam: [[2.4, 2.0, 4.2], [1.8, 2.3, 3.6]], look: [[-0.5, 1.2, -4], [-0.5, 1.6, -4]], fov: 42, ap: 0.0006 },
  { t: T(29.20, 31.77), z: 'out', id: 'jam', cam: [[0.9, 1.0, 2.2], [0.8, 0.95, 1.9]], look: [[0, 0.6, 0.2], [0, 0.6, 0.2]], fov: 36, ap: 0.002 },
  { t: T(31.77, 36.83), z: 'out', id: 'truck', cam: [[4.0, 2.2, 3.5], [4.0, 2.2, -5.0]], look: [[0, 0.9, -0.5], [0, 0.9, -8.0]], fov: 42, ap: 0.0006 },
  { t: T(36.83, 39.26), z: 'out', id: 'retreat', cam: [[0.4, 1.4, 4.4], [0.2, 1.4, 4.9]], look: [[0, 1.0, 0], [0, 1.0, 0.4]], fov: 40, ap: 0.0012 },
  { t: T(39.26, 41.55), z: 'news', id: 'news', cam: [[0.1, 1.55, 1.7], [0.05, 1.5, 1.35]], look: [[0, 1.2, 0], [0, 1.2, 0]], fov: 36, ap: 0.0015 },
  { t: T(41.55, 48.85), z: 'out', id: 'quote', cam: [[0.6, 1.5, 3.0], [0.35, 1.45, 2.3]], look: [[0, 1.3, 0.4], [0, 1.35, 0.4]], fov: 34, ap: 0.0022 },
  { t: T(48.85, 52.0), z: 'out', id: 'final', cam: [[1.8, 1.2, 4.6], [1.6, 1.1, 3.4]], look: [[0, 1.1, 0], [0, 1.1, 0]], fov: 38, ap: 0.0016 },
];
const PEOPLE = [MAJOR, ...SOLDS, ...FARM, CLERK];
function resetAll() { PEOPLE.forEach((p) => { poseReset(p); away(p.g); }); emus.forEach((e) => { emuReset(e); away(e.g); }); [...guns, ...tracers, ...ammo, ...jamPuff, truck, ...dust, paper].forEach(away); guns.forEach((g) => { g.userData.flash.visible = false; g.rotation.set(0, 0, 0); }); wheat.forEach((w) => (w.visible = true)); fence.visible = true; }
function fire(gn, t, on, seed = 0) { gn.userData.flash.visible = on && Math.sin(t * 60 + seed) > 0; }
function shootTracers(origin, dir, t, n = 7, off = 0) { for (let i = 0; i < n; i++) { const m = tracers[i + off]; const ph = ((t * 3 + i / n) % 1); const p = origin.clone().addScaledVector(dir, 1 + ph * 9); m.position.copy(p); m.lookAt(p.clone().add(dir)); m.rotateX(Math.PI / 2); } }

window.draw = (j) => {
  const t = j / FPS; const sh = SH.find((s) => t >= s.t[0] && t < s.t[1]) || SH[SH.length - 1];
  const q = (t - sh.t[0]) / (sh.t[1] - sh.t[0]), u = ease(q), s = t - sh.t[0], kk = Math.floor(j / 2), X = zones[sh.z].position.x;
  let C = lerp3(sh.cam[0], sh.cam[1], u), Lk = lerp3(sh.look[0], sh.look[1], u), fov = sh.fov, shake = 0;
  resetAll(); C = [C[0] + X, C[1], C[2]]; Lk = [Lk[0] + X, Lk[1], Lk[2]];
  L.key.target.position.set(X, 0, 0); L.key.position.set(X + 6, 12, 9); RIM.position.set(X - 6, 6, -8); RIM.target.position.set(X, 0, 0);
  S.background.setHex({ out: 0xf4c98a, office: 0xd8c8a0, news: 0x5a4030 }[sh.z]);
  const at = (p, x, z, ry = 0) => { p.g.position.set(X + x, 0, z); p.g.rotation.y = ry; blink(p, kk, p.seed % 7); p.body.scale.y = 1 + Math.sin(t * 2.2 + p.seed) * 0.012; };
  const eAt = (e, x, z, ry = 0) => { e.g.position.set(X + x, 0, z); e.g.rotation.y = ry; };

  if (sh.id === 'hook' || sh.id === 'final') { const gn = guns[0]; gn.position.set(X + 0.55, 0.55, 0.3); gn.rotation.set(0, Math.PI - 0.35, 0); gn.position.x += Math.sin(t * 50) * 0.006 * (sh.id === 'hook' && s < 1.9 ? 1 : 0); for (const sx of [-1, 1]) {}
    if (sh.id === 'hook') { fire(gn, t, s < 1.9, 0); if (s < 1.9) { shake = 0.012; shootTracers(new THREE.Vector3(X + 0.3, 0.58, -0.4), new THREE.Vector3(-0.34, 0.06, -1).normalize(), t); }
      const e0 = emus[0]; eAt(e0, -0.35, 0.1, 0.5); e0.neck.rotation.x = 0.1; e0.head.rotation.y = Math.sin(t * 9) * 0.35 - 0.3; e0.head.rotation.z = Math.sin(t * 7) * 0.12; e0.neck.rotation.x = 0.1 + Math.sin(t * 6) * 0.08; if (s > 2.1) { e0.head.rotation.y = 0.6; e0.head.rotation.x = -0.2; }
      for (let i = 1; i < 8; i++) { const e = emus[i]; const ph = ((s * 0.35 + i * 0.13) % 1); eAt(e, lerp(-6, 6, ph) + (i % 2) * 0.5, -2.5 - (i % 4) * 1.3, Math.PI / 2); emuRun(e, t + i, 15); } }
    else { gn.rotation.z = 0.15; const e0 = emus[0]; eAt(e0, -0.35, 0.1, 0.5); e0.head.rotation.y = -0.4; e0.neck.rotation.x = -0.05; e0.body.position.y = 1.0 + Math.sin(t * 3) * 0.01;
      [MAJOR, ...SOLDS].forEach((p, i) => { at(p, 1.6 + i * 0.6, -1.0 - q * 2.4 - i * 0.3, Math.PI - 0.3); walk(p, t + i, 7, 0.35); p.head.rotation.y = 0.6; browDown(p, -0.5); lidsDown(p, 0.3); });
      for (let i = 1; i < 6; i++) { const e = emus[i]; eAt(e, -2.6 + i * 0.6, -1.4 - (i % 2) * 0.8, 0.4); e.neck.rotation.x = Math.sin(t * 2 + i) * 0.1; } } }
  if (sh.id === 'year') { for (let i = 0; i < 12; i++) { const e = emus[i]; eAt(e, -8 + i * 1.2 + q * 1.5, 2 + Math.sin(i * 2) * 1.5, Math.PI + 0.2); emuRun(e, t + i, 9, 0.4); } }
  if (sh.id === 'invade') { for (let i = 0; i < 14; i++) { const e = emus[i]; const z = lerp(4, -10, ((q * 0.9 + i * 0.06) % 1)); eAt(e, -3 + (i % 5) * 1.3 + Math.sin(i) * 0.4, z, Math.PI); emuRun(e, t + i * 0.3, 13); if (z < -3 && i % 3 === 0) { e.neck.rotation.x = 1.0; e.head.rotation.x = 0.6; } }
    wheat.forEach((w, i) => { const hit = emus.slice(0, 14).some((e) => Math.abs(e.g.position.x - w.position.x - X) < 0.5 && Math.abs(e.g.position.z - w.position.z) < 0.5); if (hit) w.rotation.x = 1.2; }); }
  if (sh.id === 'farmers') { FARM.forEach((p, i) => { at(p, -0.9 + i * 0.9, 0.4 - (i === 1 ? 0.3 : 0), 0); browDown(p, 0.8); mouthShape(p, 1.0, 0.4); p.arms.forEach((a, k) => a.rotation.set(-0.1, 0, (k ? 1 : -1) * 0.2)); }); FARM[1].arms[1].rotation.set(-1.6, 0, 0.3); talkMouth(FARM[1], t, true);
    for (let i = 0; i < 4; i++) { const e = emus[i]; eAt(e, -2 + i * 1.3, -3.5, 0.2); e.neck.rotation.x = 0.9 + Math.sin(t * 4 + i) * 0.2; e.head.rotation.x = 0.5; } }
  if (sh.id === 'ask') { at(CLERK, 0, -1.4, 0); CLERK.arms.forEach((a, k) => a.rotation.set(-1.1, 0, (k ? 1 : -1) * 0.3)); look(CLERK, 0.3, 0); browDown(CLERK, -0.3); FARM.forEach((p, i) => { at(p, -0.9 + i * 0.9, 0.5, Math.PI); });
    const pound = Math.max(0, Math.sin(t * 6)); FARM[1].arms[1].rotation.set(-1.8 + pound * 0.6, 0, 0.2); if (s > 1.3) { FARM[0].arms[1].rotation.set(-2.6, 0, 0.3); FARM[2].arms[0].rotation.set(-2.6, 0, -0.3); } }
  if (sh.id === 'send') { const in1 = s > 1.32, in2 = s > 2.32, in3 = s > 3.35; const pop = (d) => backOut(Math.min(1, d / 0.3));
    if (in1) { at(MAJOR, 0, 0.6, 0); MAJOR.g.scale.setScalar(pop(s - 1.32)); MAJOR.arms[1].rotation.set(-0.3, 0, 2.4); browDown(MAJOR, 0.5); mouthShape(MAJOR, 1.2, 0.4); }
    SOLDS.forEach((p, i) => { if (in2) { at(p, (i ? 0.8 : -0.8), 0.2, 0); p.g.scale.setScalar(pop(s - 2.32 - i * 0.1)); p.arms[1].rotation.set(-0.3, 0, 2.35); } });
    if (in3) { guns.forEach((g2, i) => { g2.position.set(X + (i ? 1.3 : -1.3), 0.35, 0.9); g2.rotation.y = i ? -0.3 : 0.3; g2.scale.setScalar(pop(s - 3.35)); }); ammo.forEach((b, i) => { b.position.set(X - 0.75 + i * 0.5, 0.1, 1.1); b.scale.setScalar(0.6 * pop(s - 3.6 - i * 0.08)); }); }
    if (!in1) { FARM.forEach((p, i) => { at(p, -0.8 + i * 0.8, 0.2, 0); browDown(p, -0.5); mouthShape(p, 1.0, 1.0); look(p, 0, 0.3); }); } else FARM.forEach((p) => away(p.g)); }
  if (sh.id === 'attack1') { const gn = guns[0]; gn.position.set(X + 0.3, 0.55, 0.6); gn.rotation.set(-0.15 - Math.sin(t * 3) * 0.25, Math.sin(t * 2) * 0.6, 0); fire(gn, t, true); shake = 0.01;
    const dir = new THREE.Vector3(0, 0, -1).applyEuler(gn.rotation); shootTracers(gn.position.clone(), dir.normalize(), t);
    at(SOLDS[0], 0.3, 1.25, Math.PI); SOLDS[0].legs.forEach((l) => l.rotation.set(-1.2, 0, 0)); SOLDS[0].arms.forEach((a) => a.rotation.set(-1.5, 0, 0)); at(MAJOR, 1.4, 1.2, Math.PI - 0.4); MAJOR.arms[1].rotation.set(-1.9, 0, 0.3);
    for (let i = 0; i < 14; i++) { const e = emus[i]; const a = i / 14 * Math.PI * 2; const d = 1.5 + Math.min(1, s * 0.6) * 6; eAt(e, Math.cos(a) * d * 0.9, -5 + Math.sin(a) * d * 0.6, Math.PI / 2 - a); emuRun(e, t + i, 15); } }
  if (sh.id === 'jam') { const gn = guns[0]; gn.position.set(X, 0.5, 0.2); gn.rotation.set(0, 0.5, 0); fire(gn, t, s < 0.55); const jam = s > 0.95; if (s < 0.55) shake = 0.012;
    at(SOLDS[0], -0.55, 0.0, 0.7); SOLDS[0].arms[1].rotation.set(-1.3, 0, 0.3); if (jam) { SOLDS[0].arms[1].rotation.set(-1.0 - Math.abs(Math.sin(t * 10)) * 0.6, 0, 0.3); browDown(SOLDS[0], -0.7); mouthShape(SOLDS[0], 1.0, 1.6); look(SOLDS[0], 0.6, -0.4);
      jamPuff.forEach((m, i) => { const d = s - 0.95; m.position.set(X + 0.15 + Math.sin(i) * 0.1, 0.6 + d * 0.5 + i * 0.03, 0.4 + Math.cos(i) * 0.08); m.scale.setScalar(0.05 + Math.min(0.12, d * 0.15)); }); }
    at(MAJOR, 0.75, -0.5, -0.5); if (jam) { MAJOR.arms[1].rotation.set(-2.6, 0, -0.6); lidsDown(MAJOR, 0.7); browDown(MAJOR, 0.8); } }
  if (sh.id === 'truck') { fence.visible = false; wheat.forEach((w) => (w.visible = false)); const tz = lerp(1.5, -8.5, q); truck.position.set(X, Math.abs(Math.sin(t * 9)) * 0.05, tz); truck.rotation.set(Math.sin(t * 7) * 0.03, Math.PI, Math.sin(t * 5) * 0.03); truck.userData.wheels.forEach((w) => (w.rotation.x = t * 12));
    const gn = guns[1]; gn.position.set(X, 1.15, tz + 0.9); gn.rotation.set(-0.05 + Math.sin(t * 9) * 0.06, Math.PI, 0); fire(gn, t, q < 0.6); at(SOLDS[1], 0, tz + 1.4, Math.PI); SOLDS[1].g.position.y = 0.68; SOLDS[1].arms.forEach((a) => a.rotation.set(-1.4, 0, 0)); browDown(SOLDS[1], 0.8);
    for (let i = 0; i < 8; i++) { const e = emus[i]; eAt(e, (i % 4 - 1.5) * 0.9, tz - 2.4 - Math.floor(i / 4) * 1.0 - q * 3.0, Math.PI); emuRun(e, t + i * 0.4, 17, 0.85); }
    dust.forEach((m, i) => { const ph = ((t * 1.5 + i / 14) % 1); m.position.set(X + (i % 2 ? 0.6 : -0.6) + (Math.random ? 0 : 0), 0.3 + ph * 0.6, tz + 2.2 + ph * 2); m.scale.setScalar(0.2 + ph * 0.5); }); }
  if (sh.id === 'retreat') { [MAJOR, ...SOLDS].forEach((p, i) => { at(p, -0.7 + i * 0.7, lerp(-0.4, 1.4, q) - (i % 2) * 0.3, 0); walk(p, t + i, 6, 0.3); lidsDown(p, 0.5); browDown(p, -0.6); mouthShape(p, 0.8, 0.3); p.head.rotation.x = 0.25; });
    guns.forEach((g2, i) => { g2.position.set(X + (i ? 0.7 : -0.7), 1.25, lerp(-0.2, 1.6, q)); g2.rotation.set(0, Math.PI / 2, 0); });
    for (let i = 0; i < 6; i++) { const e = emus[i]; eAt(e, -2.4 + i * 1.0, -3.2 - (i % 2) * 0.6, 0); e.neck.rotation.x = -0.1; e.head.rotation.z = Math.sin(t * 2 + i) * 0.1; } }
  if (sh.id === 'news') { paper.position.set(X, 1.2 + Math.sin(t * 1.5) * 0.01, 0); paper.rotation.set(0, lerp(-0.25, 0, backOut(Math.min(1, s / 0.5))), lerp(0.35, -0.04, backOut(Math.min(1, s / 0.5)))); }
  if (sh.id === 'quote') { at(MAJOR, 0, 0.4, 0.1); talkMouth(MAJOR, t, true); MAJOR.arms[1].rotation.set(-1.2 + Math.sin(t * 3) * 0.25, 0, 0.4); browDown(MAJOR, 0.6); look(MAJOR, 0.2, 0.1);
    const e = emus[0]; eAt(e, 0.85, -0.6, -0.3); const peek = backOut(Math.min(1, Math.max(0, s - 1.5) / 0.6)); e.g.position.x = X + lerp(2.2, 0.85, peek); e.head.rotation.y = -0.5; e.neck.rotation.x = 0.05; if (s > 5.8) { MAJOR.head.rotation.y = 0.6; look(MAJOR, 0.9, 0); browDown(MAJOR, -0.6); mouthShape(MAJOR, 1.1, 1.5); } }
  emus.forEach((e, i) => { if (e.g.position.y > -50) e.lids.forEach((l) => (l.position.y = (Math.floor(t * 12 + i * 7) % 37) < 2 ? 0.03 : 0.09)); });

  if (shake) { const r = rng(j * 97 + 3); C = [C[0] + (r() - 0.5) * shake, C[1] + (r() - 0.5) * shake, C[2]]; }
  { const hh = 0.012; C = [C[0] + Math.sin(t * 1.3) * hh + Math.sin(t * 2.9) * hh * 0.5, C[1] + Math.sin(t * 1.7 + 1) * hh * 0.8, C[2]]; }
  { const dv = [C[0] - Lk[0], C[1] - Lk[1], C[2] - Lk[2]]; const dl = Math.hypot(...dv); if (dl < 3.5) { const kf = 1 + 0.4 * (1 - dl / 3.5); C = [Lk[0] + dv[0] * kf, Lk[1] + dv[1] * kf, Lk[2] + dv[2] * kf]; } }
  cam.position.set(...C); cam.lookAt(...Lk); cam.fov = Math.min(88, fov * FOVK); cam.updateProjectionMatrix();
  bokeh.uniforms.focus.value = cam.position.distanceTo(new THREE.Vector3(...Lk)); bokeh.uniforms.aperture.value = sh.ap;
  composer.render(); return true;
};
window.ready = true;
