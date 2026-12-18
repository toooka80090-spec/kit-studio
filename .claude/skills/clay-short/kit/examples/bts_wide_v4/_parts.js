// ورا الكواليس — 16:9 (TOON v4 motion: pose-to-pose + springs + audio lip-sync). window.draw(j), t = j / 24.
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { SSAOPass } from 'three/addons/postprocessing/SSAOPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { THREE, rng, ease, lerp, lerp3, clay, mesh, roundedBox, blob, capsule, person, look, browDown, lidsDown, mouthShape, blink, talkMouth, lights, rifle } from './clay_lib.js';

const VERT = new URLSearchParams(location.search).has('v'); const FOVK = VERT ? 1.85 : 1.0, W = VERT ? 1080 : 1920, H = VERT ? 1920 : 1080, FPS = 24;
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
const flatM = F;
//BEAR
function makeBear() { const g = new THREE.Group(); const B = flatM(0x7a4a2a), Bl = flatM(0xc8956a), Dk = flatM(0x1a120c), Wt = flatM(0xfbf7ee, { rough: 0.4 });
  const body = new THREE.Group(); body.position.y = 0.62; g.add(body); blob(0.42, B, 0, 0, 0, body, 1.0, 1.15, 0.9); blob(0.28, Bl, 0, -0.04, 0.24, body, 0.95, 1.05, 0.45);
  const head = new THREE.Group(); head.position.set(0, 0.62, 0.02); body.add(head); blob(0.3, B, 0, 0, 0, head, 1.05, 0.95, 0.95);
  blob(0.14, Bl, 0, -0.08, 0.24, head, 1.15, 0.85, 0.75); blob(0.055, Dk, 0, -0.03, 0.34, head, 1.25, 0.85, 0.7);
  const mouth = blob(0.05, flatM(0x5a1e1a), 0, -0.15, 0.3, head, 1.2, 0.4, 0.5);
  const pupils = [], lids = []; for (const sx of [-1, 1]) { blob(0.07, Wt, sx * 0.11, 0.07, 0.24, head, 1, 1.15, 0.6); pupils.push(blob(0.038, Dk, sx * 0.11, 0.065, 0.285, head, 1, 1.2, 0.6)); lids.push(blob(0.075, B, sx * 0.11, 0.18, 0.235, head, 1.05, 0.5, 0.62));
    blob(0.1, B, sx * 0.24, 0.22, -0.02, head, 1, 1, 0.55); blob(0.06, Bl, sx * 0.24, 0.22, 0.02, head, 1, 1, 0.4); }
  const brows = []; for (const sx of [-1, 1]) { const b = blob(0.06, Dk, sx * 0.11, 0.17, 0.27, head, 1.3, 0.3, 0.4); b.rotation.z = -sx * 0.15; brows.push(b); }
  const arms = []; for (const sx of [-1, 1]) { const pv = new THREE.Group(); pv.position.set(sx * 0.36, 0.22, 0.02); body.add(pv); capsule(0.11, 0.32, B, pv).position.y = -0.22; const paw = blob(0.12, B, 0, -0.45, 0.02, pv, 1, 0.9, 1); pv.userData.paw = paw; arms.push(pv);
    const st = new THREE.Group(); st.position.set(sx * 0.1, -0.12, 0.05); pv.add(st); for (let i = 0; i < 2; i++) { const s = mesh(roundedBox(0.2, 0.035, 0.03, 0.01), flatM(0xe8c23a), 0, -i * 0.06, 0, st); s.rotation.z = sx * 0.25; } st.visible = false; pv.userData.stripes = st; }
  const legs = []; for (const sx of [-1, 1]) { const pv = new THREE.Group(); pv.position.set(sx * 0.2, -0.3, 0.02); body.add(pv); capsule(0.13, 0.14, B, pv).position.y = -0.12; blob(0.14, B, 0, -0.27, 0.07, pv, 1, 0.6, 1.3); legs.push(pv); }
  const cap = new THREE.Group(); cap.position.set(0, 0.25, -0.02); head.add(cap); const CM = flatM(0x5a6a34); mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.14, 24), CM, 0, 0, 0, cap); blob(0.13, CM, 0, -0.06, 0.2, cap, 1.25, 0.2, 0.8); blob(0.035, flatM(0xd6a83f, { rough: 0.3 }), 0, 0.01, 0.22, cap, 1, 1, 0.4); cap.rotation.x = -0.12;
  return { g, body, head, mouth, pupils, lids, brows, arms, legs, cap };
}
function bearReset(b) { b.g.rotation.set(0, 0, 0); b.g.scale.setScalar(1); b.body.rotation.set(0, 0, 0); b.body.position.y = 0.62; b.head.rotation.set(0, 0, 0); b.arms.forEach((a, i) => { a.rotation.set(0, 0, (i ? 1 : -1) * 0.15); a.userData.stripes.visible = false; }); b.legs.forEach((l) => l.rotation.set(0, 0, 0)); b.lids.forEach((l) => (l.position.y = 0.18)); b.pupils.forEach((p, i) => { p.position.x = (i ? 1 : -1) * 0.11; p.position.y = 0.065; }); b.mouth.scale.set(0.06, 0.02, 0.025); b.brows.forEach((br, i) => { br.position.y = 0.17; br.rotation.z = -(i ? 1 : -1) * 0.15; }); b.cap.visible = true; }
const bLook = (b, x, y) => b.pupils.forEach((p, i) => { p.position.x = (i ? 1 : -1) * 0.11 + x * 0.03; p.position.y = 0.065 + y * 0.025; });
const bBlink = (b, k, seed = 1) => { const per = 30 + (seed * 7) % 11; if (((k + seed * 3) % per) < 2) b.lids.forEach((l) => (l.position.y = 0.08)); };
const bHappy = (b) => { b.mouth.scale.set(0.09, 0.045, 0.03); b.brows.forEach((br) => (br.position.y = 0.2)); };
//EMU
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
//RABBIT
function makeRabbit(col) { const g = new THREE.Group(); const B = F(col), Pk = F(0xf0a8b8), Wt = F(0xfbf7ee, { rough: 0.4 }), Dk = F(0x15100c);
  const body = new THREE.Group(); body.position.y = 0.12; g.add(body); blob(0.13, B, 0, 0, 0, body, 0.9, 0.85, 1.15); blob(0.06, F(0xfbf7ee), 0, 0.02, -0.15, body);
  const head = new THREE.Group(); head.position.set(0, 0.1, 0.12); body.add(head); blob(0.09, B, 0, 0, 0, head, 1, 0.95, 1); blob(0.02, Pk, 0, -0.01, 0.09, head);
  const pupils = []; for (const sx of [-1, 1]) { blob(0.03, Wt, sx * 0.045, 0.025, 0.065, head, 1, 1.1, 0.6); const p = blob(0.018, Dk, sx * 0.05, 0.022, 0.08, head, 1, 1.2, 0.6); const c = new THREE.Mesh(SPHg, new THREE.MeshBasicMaterial({ color: 0xffffff })); c.scale.setScalar(0.35); c.position.set(-0.3, 0.4, 1.0); c.userData.ink = true; p.add(c); pupils.push(p); }
  const ears = []; for (const sx of [-1, 1]) { const e = new THREE.Group(); e.position.set(sx * 0.035, 0.07, -0.02); head.add(e); blob(0.03, B, 0, 0.09, 0, e, 0.9, 3.2, 0.6); blob(0.018, Pk, 0, 0.09, 0.012, e, 0.8, 2.8, 0.4); e.rotation.z = sx * 0.2; ears.push(e); }
  const teeth = mesh(roundedBox(0.03, 0.025, 0.01, 0.004), Wt, 0, -0.045, 0.085, head); pupils.forEach((p) => (p.userData.base = p.scale.clone())); return { g, body, head, ears, pupils, teeth }; }
function hop(r, t, ph = 0, amp = 1) { const c = Math.max(0, Math.sin(t * 12 + ph)); r.body.position.y = 0.12 + c * 0.14 * amp; r.body.rotation.x = -c * 0.3; r.ears.forEach((e, i) => (e.rotation.x = -c * 0.5)); }
function rReset(r) { r.pupils.forEach((p) => p.scale.copy(p.userData.base)); r.teeth.scale.set(1, 1, 1); r.g.rotation.set(0, 0, 0); r.g.scale.setScalar(1); r.body.position.y = 0.12; r.body.rotation.set(0, 0, 0); r.head.rotation.set(0, 0, 0); r.ears.forEach((e, i) => e.rotation.set(0, 0, (i ? 1 : -1) * 0.2)); }
const bicorne = (p, plume = false) => { const h = new THREE.Group(); h.position.set(0, 0.19, -0.02); p.head.add(h); blob(0.4, F(0x141418), 0, 0.08, 0, h, 1.0, 0.42, 0.26); const tr = mesh(new THREE.TorusGeometry(0.4, 0.014, 6, 28, Math.PI), F(0xd6a83f), 0, 0.0, 0.0, h); tr.scale.set(1, 0.42, 1); blob(0.05, F(0x1f3a8a), 0.12, 0.17, 0.06, h); if (plume) blob(0.08, F(0xf4f0e6), 0.0, 0.25, 0.0, h, 1.6, 0.7, 0.7); return h; };
//POST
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