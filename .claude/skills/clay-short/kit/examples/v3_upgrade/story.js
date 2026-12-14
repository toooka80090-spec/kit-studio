const FOVK = 1.85;
// The Bear Who Joined the Army — Wojtek (TOON style, 12 fps). window.draw(k), t = k / 12.
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { SSAOPass } from 'three/addons/postprocessing/SSAOPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { THREE, rng, ease, lerp, lerp3, clay, mesh, roundedBox, blob, capsule, person, look, browDown, lidsDown, mouthShape, blink, talkMouth, lights, boil } from './clay_lib.js';

const W = 1080, H = 1920, FPS = 12;
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H); renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.25;
document.body.appendChild(renderer.domElement);
const cam = new THREE.PerspectiveCamera(40, W / H, 0.05, 300);

const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
const shakeOf = (k, a) => { const r = rng(Math.floor(k) * 97 + 3); return [(r() - 0.5) * a, (r() - 0.5) * a, 0]; };
function poseReset(p) { p.g.rotation.set(0, 0, 0); p.head.rotation.set(0, 0, 0); p.arms.forEach((a) => a.rotation.set(0, 0, 0)); p.legs.forEach((l) => l.rotation.set(0, 0, 0)); look(p, 0, 0); browDown(p, 0); lidsDown(p, 0); mouthShape(p, 1.1, 0.6); }
function walk(p, t, sp = 8, amp = 0.45) { const s = Math.sin(t * sp); p.legs[0].rotation.x = s * amp; p.legs[1].rotation.x = -s * amp; p.arms[0].rotation.x = -s * amp * 0.8; p.arms[1].rotation.x = s * amp * 0.8; }
const away = (o) => o.position.set(0, -200, 0);
const handPos = (p, i = 1) => { const v = new THREE.Vector3(); p.arms[i].userData.hand.getWorldPosition(v); return v; };
const flatM = (c, o = {}) => clay(c, { ...o });

const S = new THREE.Scene(); S.background = new THREE.Color(0xf2d9a8);
const L = lights(S, { sky: 0xfff4e0, ground: 0x8a7050, key: 0xfff0d8, keyI: 2.4, pos: [6, 12, 9], fill: 1.3 });
L.key.shadow.camera.left = -8; L.key.shadow.camera.right = 8; L.key.shadow.camera.top = 10; L.key.shadow.camera.bottom = -6; L.key.shadow.camera.far = 60;
const RIM = new THREE.DirectionalLight(0xffe0b0, 1.0); RIM.position.set(-6, 6, -8); S.add(RIM); S.add(RIM.target);
const zones = {}; function zone(name, x) { const g = new THREE.Group(); g.position.set(x, 0, 0); S.add(g); zones[name] = g; return g; }
const ground = (g, col, w = 40, d = 40) => mesh(roundedBox(w, 0.4, d, 0.1), flatM(col), 0, -0.2, 0, g);

// ---------- the bear ----------
const SPHg = new THREE.SphereGeometry(1, 20, 14);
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
  const CL = new THREE.MeshBasicMaterial({ color: 0xffffff }); pupils.forEach((pp) => { const c1 = new THREE.Mesh(SPHg, CL); c1.scale.setScalar(0.32); c1.position.set(-0.35, 0.4, 1.05); pp.add(c1); const c2 = new THREE.Mesh(SPHg, CL); c2.scale.setScalar(0.14); c2.position.set(0.3, -0.35, 1.05); pp.add(c2); c1.userData.ink = c2.userData.ink = true; });
  pupils.forEach((pp) => { const ir = new THREE.Mesh(SPHg, flatM(0x4a2a12)); ir.scale.set(1.18, 1.18, 0.8); ir.position.z = -0.15; pp.add(ir); });
  { const r = rng(17); for (let i = 0; i < 14; i++) { const a = -1.2 + i * 0.17; const tf = mesh(new THREE.ConeGeometry(0.045, 0.13, 6), B, Math.sin(a) * 0.3, Math.cos(a) * 0.27 - 0.03, -0.02 - r() * 0.04, head); tf.rotation.z = -a + Math.PI; tf.rotation.x = 0.2; if (Math.abs(a) < 0.5) tf.visible = false; }
  }
  arms.forEach((a) => { for (let i = 0; i < 3; i++) { const c = mesh(new THREE.ConeGeometry(0.018, 0.06, 6), flatM(0xf2ead8), (i - 1) * 0.05, -0.53, 0.1, a); c.rotation.x = 2.6; } });
  blob(0.08, B, 0, -0.3, -0.36, body, 1, 1, 1);
  return { g, body, head, mouth, pupils, lids, brows, arms, legs, cap };
}
function bearReset(b) { b.g.rotation.set(0, 0, 0); b.g.scale.setScalar(1); b.body.rotation.set(0, 0, 0); b.body.position.y = 0.62; b.head.rotation.set(0, 0, 0); b.arms.forEach((a, i) => { a.rotation.set(0, 0, (i ? 1 : -1) * 0.15); a.userData.stripes.visible = false; }); b.legs.forEach((l) => l.rotation.set(0, 0, 0)); b.lids.forEach((l) => (l.position.y = 0.18)); b.pupils.forEach((p, i) => { p.position.x = (i ? 1 : -1) * 0.11; p.position.y = 0.065; }); b.mouth.scale.set(0.06, 0.02, 0.025); b.brows.forEach((br, i) => { br.position.y = 0.17; br.rotation.z = -(i ? 1 : -1) * 0.15; }); b.cap.visible = true; }
const bLook = (b, x, y) => b.pupils.forEach((p, i) => { p.position.x = (i ? 1 : -1) * 0.11 + x * 0.03; p.position.y = 0.065 + y * 0.025; });
const bBlink = (b, k, seed = 1) => { const per = 30 + (seed * 7) % 11; if (((k + seed * 3) % per) < 2) b.lids.forEach((l) => (l.position.y = 0.08)); };
const bHappy = (b) => { b.mouth.scale.set(0.09, 0.045, 0.03); b.brows.forEach((br) => (br.position.y = 0.2)); };
const bear = makeBear(); S.add(bear.g);
const cub = makeBear(); S.add(cub.g); cub.cap.visible = false;

// ---------- props ----------
const bottle = new THREE.Group(); S.add(bottle); mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.24, 14), flatM(0x3a6a2a, { rough: 0.2 }), 0, 0, 0, bottle); mesh(new THREE.CylinderGeometry(0.02, 0.04, 0.1, 10), flatM(0x3a6a2a, { rough: 0.2 }), 0, 0.16, 0, bottle);
const cig = new THREE.Group(); S.add(cig); capsule(0.012, 0.1, flatM(0xf6f2ea), cig).rotation.z = Math.PI / 2; const cigTip = blob(0.014, flatM(0xd07a3a), 0.07, 0, 0, cig);
const crate = new THREE.Group(); S.add(crate); mesh(roundedBox(0.6, 0.32, 0.36, 0.03), flatM(0x8a6a3a), 0, 0, 0, crate); for (const x of [-0.25, 0.25]) mesh(roundedBox(0.05, 0.34, 0.38, 0.01), flatM(0x6a4a2a), x, 0, 0, crate);
const shell = () => { const g = new THREE.Group(); mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.26, 14), flatM(0xb08a3a, { rough: 0.3 }), 0, 0, 0, g); blob(0.06, flatM(0x5a5a5a), 0, 0.14, 0, g, 1, 1.6, 1); return g; };

// ---------- people ----------
const beret = (p, col = 0x3a4a24) => { blob(0.2, flatM(col), 0.03, 0.17, -0.02, p.head, 1.15, 0.38, 1.1); blob(0.025, flatM(0xd6a83f), -0.1, 0.18, 0.15, p.head); };
const POL = (i) => ({ shirt: [0x8a8a5a, 0x7a7a4a, 0x8f8456][i % 3], pants: 0x6a6a42, skin: [0xf0c0a0, 0xe8b890, 0xd8a078][i % 3], hair: [0x5a3a22, 0x2a1e16, 0x8a6a3a][i % 3], mustache: i % 2 === 0 });
const sold = []; for (let i = 0; i < 8; i++) { const p = person(POL(i)); beret(p); S.add(p.g); sold.push(p); }
const OFF = person({ shirt: 0x6a6a42, pants: 0x5a5a38, skin: 0xf0c0a0, hair: 0x3a2a1e, mustache: true, glasses: true }); { const c = new THREE.Group(); c.position.set(0, 0.16, 0); OFF.head.add(c); mesh(new THREE.CylinderGeometry(0.22, 0.2, 0.1, 24), flatM(0x4a5a2a), 0, 0, 0, c); blob(0.13, flatM(0x2a2a20), 0, -0.04, 0.18, c, 1.3, 0.18, 0.8); mesh(new THREE.CylinderGeometry(0.225, 0.225, 0.03, 24), flatM(0xb02a22), 0, -0.02, 0, c); } S.add(OFF.g);
const THIEF = person({ shirt: 0x2a2a30, pants: 0x2a2a30, skin: 0xc89060, hair: 0x1a120c }); blob(0.2, flatM(0x1a1a20), 0, 0.05, 0, THIEF.head, 1.08, 0.9, 1.08); S.add(THIEF.g); // masked head
const VET = person({ shirt: 0x4a4a42, pants: 0x3a3a34, skin: 0xf0c8a8, hair: 0xe8e8e8, mustache: true, glasses: true }); beret(VET, 0x5a2a2a); S.add(VET.g);

// ================= ZONES =================
// CAMP (Iran 1942)
const camp = zone('camp', 0); ground(camp, 0xe2c28a);
{ const tentT = canvasTex(128, 128, (g) => { g.fillStyle = '#9a9a62'; g.fillRect(0, 0, 128, 128); g.fillStyle = 'rgba(0,0,0,0.12)'; for (let x = 0; x < 128; x += 16) g.fillRect(x, 0, 3, 128); });
  for (const [x, z, r] of [[-3.5, -4, 0.3], [0.5, -6, -0.2], [4, -4.5, 0.5], [-6, -8, 0], [6.5, -9, 0.2]]) { const t = new THREE.Group(); t.position.set(x, 0, z); t.rotation.y = r; camp.add(t); const m = mesh(new THREE.ConeGeometry(1.6, 1.8, 4), new THREE.MeshStandardMaterial({ map: tentT }), 0, 0.9, 0, t); m.rotation.y = Math.PI / 4; mesh(roundedBox(0.4, 0.8, 0.05, 0.02), flatM(0x3a3a24), 0, 0.4, 1.12, t); }
  for (let i = 0; i < 12; i++) { const r = rng(i + 4); blob(0.8 + r() * 0.8, flatM(0xc8a46a), (r() - 0.5) * 30, -0.1, -12 - r() * 10, camp, 2.5, 0.8, 1); }
  for (const [x, z] of [[-2, -2], [2.2, -2.4]]) { const c = new THREE.Group(); c.position.set(x, 0, z); camp.add(c); for (let i = 0; i < 3; i++) mesh(roundedBox(0.5, 0.35, 0.4, 0.03), flatM(0x8a6a3a), 0, 0.18 + i * 0.36, 0, c); } }
// SHOWER (night)
const showerZ = zone('shower', 40); ground(showerZ, 0x8a7a5a);
{ mesh(roundedBox(2.6, 2.4, 2.2, 0.06), flatM(0xa8a878), 0, 1.2, -1.4, showerZ); mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.6, 8), flatM(0x8a8f92), -0.6, 1.6, 0.0, showerZ); blob(0.12, flatM(0x8a8f92), -0.6, 2.4, 0.08, showerZ, 1, 0.5, 1); mesh(roundedBox(0.9, 0.06, 0.9, 0.03), flatM(0x6a6a6a), -0.6, 0.03, 0.2, showerZ); }
const moon = blob(0.6, flatM(0xfff6d0, { glow: 0xfff0b0, glowI: 1.2 }), 2.5, 6, -8, showerZ);
const drops = []; for (let i = 0; i < 10; i++) drops.push(blob(0.02, flatM(0xbfe6ff, { glow: 0x9fd0ff, glowI: 0.5 }), 0, -200, 0, S));
// DOCK
const dock = zone('dock', 80); mesh(new THREE.PlaneGeometry(80, 80), flatM(0x1f7a8c, { rough: 0.3 }), 0, -0.05, -20, dock).rotation.x = -Math.PI / 2; mesh(roundedBox(6, 0.3, 4, 0.05), flatM(0x9a7a52), 0, -0.05, 1.0, dock);
{ const sh = new THREE.Group(); sh.position.set(0.5, 0, -4.5); dock.add(sh); mesh(roundedBox(12, 2.2, 3, 0.4), flatM(0x6a7478), 0, 0.8, 0, sh); mesh(roundedBox(3, 1.4, 2, 0.1), flatM(0xe8e0d0), -1, 2.5, 0, sh); mesh(new THREE.CylinderGeometry(0.35, 0.4, 1.6, 16), flatM(0x29231f), 1.5, 3.0, 0, sh); for (let i = 0; i < 8; i++) blob(0.12, flatM(0x1d3138), -5 + i * 1.4, 1.3, 1.52, sh, 1, 1, 0.3); }
const sign = new THREE.Group(); sign.position.set(-1.6, 0, 1.6); dock.add(sign); mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.8, 8), flatM(0x6a4a2a), 0, 0.9, 0, sign);
const signT = canvasTex(256, 256, (g) => { g.fillStyle = '#f6f2ea'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#29231f'; g.lineWidth = 10; g.strokeRect(5, 5, 246, 246);
  g.fillStyle = '#7a4a2a'; g.beginPath(); g.arc(128, 140, 62, 0, 7); g.fill(); g.beginPath(); g.arc(80, 85, 26, 0, 7); g.arc(176, 85, 26, 0, 7); g.fill(); g.fillStyle = '#c8956a'; g.beginPath(); g.ellipse(128, 165, 30, 22, 0, 0, 7); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(105, 128, 8, 0, 7); g.arc(151, 128, 8, 0, 7); g.fill();
  g.strokeStyle = '#c8102e'; g.lineWidth = 22; g.beginPath(); g.moveTo(35, 35); g.lineTo(221, 221); g.moveTo(221, 35); g.lineTo(35, 221); g.stroke(); });
mesh(new THREE.PlaneGeometry(0.8, 0.8), new THREE.MeshStandardMaterial({ map: signT, side: THREE.DoubleSide }), 0, 1.6, 0.06, sign);
// OFFICE
const office = zone('office', 120); ground(office, 0x6a5038, 14, 14); mesh(roundedBox(10, 4, 0.2, 0.05), flatM(0xc8b88a), 0, 2, -1.6, office); for (const x of [-3.2, 3.2]) mesh(roundedBox(0.2, 4, 8, 0.05), flatM(0xbcac80), x, 2, 2, office);
{ mesh(roundedBox(1.6, 0.08, 0.8, 0.03), flatM(0x6a4a2e), 0, 0.76, -0.4, office); mesh(roundedBox(1.5, 0.72, 0.7, 0.04), flatM(0x5a3e26), 0, 0.36, -0.45, office); const pf = canvasTex(256, 160, (g) => { g.fillStyle = '#f3ead2'; g.fillRect(0, 0, 256, 160); g.fillStyle = '#c8102e'; g.fillRect(0, 0, 256, 80); }); mesh(new THREE.PlaneGeometry(0.9, 0.56), new THREE.MeshStandardMaterial({ map: pf }), -2.2, 2.4, -1.49, office); }
const form = mesh(new THREE.PlaneGeometry(0.3, 0.4), flatM(0xf3ead2), 0.15, 0.805, -0.3, office); form.rotation.x = -Math.PI / 2;
const stamp = new THREE.Group(); S.add(stamp); mesh(new THREE.CylinderGeometry(0.035, 0.05, 0.12, 16), flatM(0xa64b2a), 0, 0.12, 0, stamp); blob(0.05, flatM(0xa64b2a), 0, 0.2, 0, stamp); mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.03, 24), flatM(0x29231f), 0, 0.03, 0, stamp);
const inkT = canvasTex(128, 128, (g) => { g.strokeStyle = '#b0281e'; g.lineWidth = 9; g.beginPath(); g.arc(64, 64, 52, 0, 7); g.stroke(); g.lineWidth = 12; g.beginPath(); g.moveTo(36, 66); g.lineTo(56, 88); g.lineTo(94, 40); g.stroke(); });
const ink = mesh(new THREE.PlaneGeometry(0.15, 0.15), new THREE.MeshBasicMaterial({ map: inkT, transparent: true, opacity: 0 }), 0.15, 0.808, -0.3, office); ink.rotation.x = -Math.PI / 2;
const chair = new THREE.Group(); chair.position.set(0, 0, 0.6); office.add(chair); mesh(roundedBox(0.7, 0.08, 0.6, 0.03), flatM(0x6a4a2e), 0, 0.45, 0, chair); for (const [x, z] of [[-0.3, -0.25], [0.3, -0.25], [-0.3, 0.25], [0.3, 0.25]]) mesh(roundedBox(0.06, 0.45, 0.06, 0.02), flatM(0x5a3e26), x, 0.22, z, chair);
// ID CARD (pay book)
const cardZ = zone('card', 160); mesh(roundedBox(4, 0.2, 3, 0.05), flatM(0x6a4a2e), 0, -0.1, 0, cardZ);
const cardT = canvasTex(512, 360, (g, w, h) => { g.fillStyle = '#d8cfa8'; g.fillRect(0, 0, w, h); g.strokeStyle = '#6a5a3a'; g.lineWidth = 8; g.strokeRect(10, 10, w - 20, h - 20); g.fillStyle = '#b02a22'; g.fillRect(10, 10, w - 20, 40);
  g.fillStyle = '#f6f2ea'; g.fillRect(36, 80, 170, 220); g.fillStyle = '#7a4a2a'; g.beginPath(); g.arc(121, 200, 62, 0, 7); g.fill(); g.beginPath(); g.arc(78, 150, 24, 0, 7); g.arc(164, 150, 24, 0, 7); g.fill(); g.fillStyle = '#c8956a'; g.beginPath(); g.ellipse(121, 228, 30, 22, 0, 0, 7); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(100, 190, 7, 0, 7); g.arc(142, 190, 7, 0, 7); g.arc(121, 215, 9, 0, 7); g.fill();
  g.fillStyle = '#5a6a34'; g.fillRect(70, 118, 102, 26); g.fillStyle = '#3a3026'; for (let y = 100; y < 300; y += 34) g.fillRect(240, y, 200 + (y % 3) * 20, 12); });
const card = mesh(new THREE.PlaneGeometry(1.4, 0.98), new THREE.MeshStandardMaterial({ map: cardT, roughness: 0.9 }), 0, 0.12, 0, cardZ); card.rotation.x = -Math.PI / 2;
// MONTE CASSINO
const cass = zone('cass', 200); ground(cass, 0x7a7a5a, 60, 60);
{ mesh(new THREE.ConeGeometry(9, 8, 8), flatM(0x6a6a52), 0, 3.6, -22, cass); mesh(new THREE.ConeGeometry(6, 5, 7), flatM(0x5a5a44), -9, 2.4, -18, cass); mesh(new THREE.ConeGeometry(7, 6, 7), flatM(0x62624a), 10, 2.8, -20, cass);
  for (let i = 0; i < 5; i++) mesh(roundedBox(1.0 + (i % 2) * 0.6, 0.8 + (i % 3) * 0.4, 1.0, 0.05), flatM(0xb8b0a0), -2 + i * 1.0, 7.4 + (i % 2) * 0.3, -21, cass);
  for (let i = 0; i < 14; i++) { const r = rng(i + 30); blob(0.5 + r() * 0.5, flatM(0x8a8a7a), (r() - 0.5) * 12, -0.1, -4 - r() * 8, cass, 1.6, 0.5, 1.2); } }
const smoke = []; for (let i = 0; i < 12; i++) smoke.push(blob(1, flatM(0xb8b4ac, { opacity: 0.85 }), 0, -200, 0, S));
const flashes = []; for (let i = 0; i < 4; i++) flashes.push(blob(0.5, flatM(0xffd060, { glow: 0xffb030, glowI: 2 }), 0, -200, 0, S));
// BADGE (truck door)
const badgeZ = zone('badge', 240); ground(badgeZ, 0x7a7a5a, 20, 20); mesh(roundedBox(3.2, 1.8, 1.8, 0.2), flatM(0x5a6a34), 0, 1.1, -0.9, badgeZ); for (const x of [-1, 1]) { const w = mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.3, 20), flatM(0x1a1a1a), x, 0.45, 0.0, badgeZ); w.rotation.x = Math.PI / 2; }
const badgeT = canvasTex(256, 256, (g) => { g.fillStyle = '#f6f2ea'; g.beginPath(); g.arc(128, 128, 120, 0, 7); g.fill(); g.strokeStyle = '#b02a22'; g.lineWidth = 12; g.stroke();
  g.fillStyle = '#4a2e1a'; g.beginPath(); g.ellipse(120, 160, 46, 52, 0, 0, 7); g.fill(); g.beginPath(); g.arc(132, 96, 30, 0, 7); g.fill(); g.beginPath(); g.arc(112, 72, 11, 0, 7); g.arc(150, 70, 11, 0, 7); g.fill();
  g.fillRect(70, 200, 22, 34); g.fillRect(140, 200, 22, 34); g.save(); g.translate(150, 120); g.rotate(-0.6); g.fillStyle = '#d6a83f'; g.fillRect(-12, -70, 24, 70); g.beginPath(); g.arc(0, -70, 12, Math.PI, 0); g.fill(); g.restore();
  g.fillStyle = '#4a2e1a'; g.beginPath(); g.ellipse(150, 100, 14, 30, -0.6, 0, 7); g.fill(); });
const badge = mesh(new THREE.CircleGeometry(0.55, 48), new THREE.MeshStandardMaterial({ map: badgeT, roughness: 0.7 }), 0, 1.15, 0.01, badgeZ);
// ZOO (Edinburgh)
const zoo = zone('zoo', 280); ground(zoo, 0x6aa84a, 30, 30); mesh(roundedBox(1.6, 1.0, 1.2, 0.4), flatM(0x9a9a92), -1.5, 0.4, -1.6, zoo);
{ for (let i = 0; i < 16; i++) mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.4, 8), flatM(0x2a3a3e), -3 + i * 0.4, 0.7, 1.6, zoo); mesh(roundedBox(6.4, 0.06, 0.06, 0.02), flatM(0x2a3a3e), 0.0, 1.38, 1.6, zoo);
  for (let i = 0; i < 10; i++) { const r = rng(i + 70); const tr = new THREE.Group(); tr.position.set((r() - 0.5) * 22, 0, -6 - r() * 8); zoo.add(tr); mesh(new THREE.CylinderGeometry(0.12, 0.18, 1.6, 10), flatM(0x6a4a2e), 0, 0.8, 0, tr); blob(1.0, flatM([0x3f7a3a, 0x4a8a42][i % 2]), 0, 2.0, 0, tr, 1, 1.1, 1); } }
const flyCig = new THREE.Group(); S.add(flyCig); capsule(0.012, 0.1, flatM(0xf6f2ea), flyCig).rotation.z = Math.PI / 2;

// ================= TOON CONVERSION + INK OUTLINES =================
const gradMap = (() => { const d = new Uint8Array([70, 70, 70, 255, 160, 160, 160, 255, 255, 255, 255, 255]); const t = new THREE.DataTexture(d, 3, 1, THREE.RGBAFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const INK = new THREE.MeshBasicMaterial({ color: 0x15100c, side: THREE.BackSide });
const toonCache = new Map();
function toToon(m) { if (toonCache.has(m)) return toonCache.get(m); const keepMap = m.map && m.map.image && m.map.image.width > 64;
  const n = new THREE.MeshToonMaterial({ color: m.color, map: keepMap ? m.map : null, gradientMap: gradMap, side: m.side, emissive: m.emissive || new THREE.Color(0), emissiveIntensity: m.emissiveIntensity ?? 1, transparent: m.transparent, opacity: m.opacity });
  toonCache.set(m, n); return n; }
function inkify(root) { const list = []; root.traverse((o) => { if (o.isMesh && !o.userData.ink) list.push(o); });
  for (const o of list) { if (o.material.isMeshBasicMaterial || o.material.isMeshToonMaterial) continue; o.material = toToon(o.material);
    const gp = o.geometry.parameters || {}; if (o.geometry.type === 'PlaneGeometry' || o.geometry.type === 'CircleGeometry') continue; if ((gp.width || 0) > 30) continue;
    o.geometry.computeBoundingSphere(); const ws = new THREE.Vector3(); o.getWorldScale(ws); const r = o.geometry.boundingSphere.radius * Math.max(ws.x, ws.y, ws.z); if (r < 0.012 || r > 12) continue;
    const ol = new THREE.Mesh(o.geometry, INK); ol.userData.ink = true; ol.castShadow = false; const th = Math.min(0.12, 0.018 / Math.max(r, 0.05)); ol.scale.setScalar(1 + th); o.add(ol); } }
{ const CL = new THREE.MeshBasicMaterial({ color: 0xffffff }); [...sold, OFF, THIEF, VET].forEach((p) => p.pupils.forEach((pp) => { const c = new THREE.Mesh(SPHg, CL); c.scale.setScalar(0.32); c.position.set(-0.35, 0.4, 1.05); c.userData.ink = true; pp.add(c); })); }
{ const cz = zones.camp; const r = rng(91);
  for (let i = 0; i < 9; i++) { const c = new THREE.Group(); c.position.set((r() - 0.5) * 40, 9 + r() * 5, -30 - r() * 10); cz.add(c); for (let j = 0; j < 4; j++) blob(1.4 + r(), new THREE.MeshBasicMaterial({ color: 0xfff6ea }), (j - 1.5) * 1.6, r() * 0.6, 0, c, 1.3, 0.7, 0.6); }
  for (let L2 = 0; L2 < 3; L2++) for (let i = 0; i < 8; i++) blob(3 + r() * 3, new THREE.MeshBasicMaterial({ color: [0xe8cf9e, 0xdcbf88, 0xd0b07a][L2] }), (i - 4) * 8 + r() * 4, -1.2, -22 - L2 * 7, cz, 2.2, 0.9, 1);
  for (let i = 0; i < 40; i++) blob(0.04 + r() * 0.05, flatM(0x9a8a6a), (r() - 0.5) * 8, 0.0, (r() - 0.5) * 6, cz, 1.3, 0.6, 1);
  for (let i = 0; i < 14; i++) { const g2 = new THREE.Group(); g2.position.set((r() - 0.5) * 10, 0, -1 - r() * 6); cz.add(g2); for (let j = 0; j < 5; j++) { const b2 = mesh(new THREE.ConeGeometry(0.025, 0.22, 5), flatM(0x8a9a4a), (j - 2) * 0.03, 0.1, 0, g2); b2.rotation.z = (j - 2) * 0.25; } }
}
const dust = []; { const r = rng(5); for (let i = 0; i < 60; i++) { const m = new THREE.Mesh(SPHg, new THREE.MeshBasicMaterial({ color: 0xfff4d8, transparent: true, opacity: 0.55 })); m.scale.setScalar(0.008 + r() * 0.01); m.userData = { ink: true, x: (r() - 0.5) * 3, y: r() * 2.4, z: (r() - 0.5) * 3 + 0.5, s: 0.1 + r() * 0.15, ph: r() * 6 }; S.add(m); dust.push(m); } }
inkify(S);
const composer = new EffectComposer(renderer); composer.setSize(W, H); composer.addPass(new RenderPass(S, cam));
const ssao = new SSAOPass(S, cam, W, H); ssao.kernelRadius = 0.18; ssao.minDistance = 0.001; ssao.maxDistance = 0.06; composer.addPass(ssao);
const bokeh = new BokehPass(S, cam, { focus: 2.0, aperture: 0.0016, maxblur: 0.008 }); composer.addPass(bokeh);
const bloom = new UnrealBloomPass(new THREE.Vector2(W, H), 0.22, 0.5, 0.88); composer.addPass(bloom);
composer.addPass(new OutputPass());
const grade = new ShaderPass({ uniforms: { tDiffuse: { value: null } }, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: 'uniform sampler2D tDiffuse; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); vec3 x = c.rgb; x = mix(vec3(dot(x, vec3(0.299,0.587,0.114))), x, 1.12); x = x * vec3(1.03, 1.0, 0.96) + vec3(0.01, 0.0, 0.02); float v = smoothstep(1.15, 0.35, length(vUv - 0.5) * 1.4); x *= mix(0.82, 1.0, v); gl_FragColor = vec4(x, c.a); }' });
composer.addPass(grade);

// ================= SHOTS =================
const Z = (n) => zones[n].position.x;
const SH = [
  { t: [0.00, 3.48], z: 'camp', id: 'hook', cam: [[0.0, 1.55, 1.25], [0.0, 1.45, 2.9]], look: [[0, 1.45, 0], [0, 1.15, 0]], fov: 30 },
  { t: [3.48, 8.83], z: 'camp', id: 'iran', cam: [[1.5, 3.5, 7.5], [0.6, 1.6, 3.4]], look: [[0, 0.9, -2], [-0.3, 0.9, 0]], fov: 38 },
  { t: [8.83, 10.69], z: 'camp', id: 'name', cam: [[0.6, 1.2, 2.2], [0.5, 1.15, 2.0]], look: [[-0.3, 0.8, 0], [-0.3, 0.8, 0]], fov: 34 },
  { t: [10.69, 11.71], z: 'camp', id: 'beer', cam: [[0.1, 1.45, 1.35], [0.1, 1.42, 1.25]], look: [[0, 1.3, 0], [0, 1.3, 0]], fov: 32 },
  { t: [11.71, 12.94], z: 'camp', id: 'cig', cam: [[-0.25, 1.4, 1.3], [-0.2, 1.38, 1.2]], look: [[0, 1.25, 0], [0, 1.25, 0]], fov: 32 },
  { t: [12.94, 14.72], z: 'camp', id: 'wrestle', cam: [[2.6, 1.5, 3.6], [2.3, 1.4, 3.2]], look: [[0.3, 0.7, 0], [0.3, 0.6, 0]], fov: 38 },
  { t: [14.72, 17.92], z: 'shower', id: 'thief', cam: [[1.6, 1.4, 3.6], [1.3, 1.35, 3.1]], look: [[-0.2, 1.0, 0], [-0.2, 1.0, 0]], fov: 38 },
  { t: [17.92, 22.10], z: 'dock', id: 'ship', cam: [[1.8, 1.6, 5.2], [1.4, 1.5, 4.6]], look: [[-0.6, 1.3, 0.8], [-1.0, 1.4, 1.2]], fov: 38 },
  { t: [22.10, 26.55], z: 'office', id: 'enlist', cam: [[2.4, 1.6, 1.6], [2.0, 1.5, 1.2]], look: [[0, 1.0, -0.3], [0, 0.95, -0.4]], fov: 38 },
  { t: [26.55, 29.66], z: 'card', id: 'card', cam: [[0.05, 2.0, 0.7], [0.02, 1.75, 0.55]], look: [[0, 0.12, 0], [0, 0.12, 0]], fov: 34 },
  { t: [29.66, 32.07], z: 'cass', id: 'cassino', cam: [[0.0, 2.0, 8.0], [0.0, 2.6, 6.5]], look: [[0, 4.0, -20], [0, 4.5, -20]], fov: 40 },
  { t: [32.07, 36.45], z: 'cass', id: 'carry', cam: [[2.2, 1.3, -1.4], [2.2, 1.3, -4.8]], look: [[0, 1.1, 1.0], [0, 1.1, -2.4]], fov: 38 },
  { t: [36.45, 39.04], z: 'camp', id: 'promote', cam: [[1.2, 1.5, 2.2], [0.55, 1.35, 1.35]], look: [[0, 1.2, 0], [-0.25, 1.1, 0]], fov: 36 },
  { t: [39.04, 41.29], z: 'badge', id: 'badge', cam: [[1.6, 1.4, 3.0], [0.4, 1.25, 2.0]], look: [[0, 1.15, 0], [0, 1.15, 0]], fov: 34 },
  { t: [41.29, 46.50], z: 'zoo', id: 'zoo', cam: [[0.9, 1.5, 5.0], [0.6, 1.4, 4.3]], look: [[0.1, 0.9, 0.6], [0.1, 0.9, 0.8]], fov: 38 },
  { t: [46.50, 49.20], z: 'zoo', id: 'end', cam: [[0.0, 1.5, 1.45], [0.0, 1.45, 1.1]], look: [[0, 1.35, 0], [0, 1.35, 0]], fov: 32 },
];

function resetAll() { bearReset(bear); bearReset(cub); cub.cap.visible = false; away(bear.g); away(cub.g); [bottle, cig, crate, stamp, flyCig, ...drops, ...smoke, ...flashes].forEach(away); ink.material.opacity = 0;
  [...sold, OFF, THIEF, VET].forEach((p) => { poseReset(p); away(p.g); }); L.key.intensity = 2.4; L.hemi.intensity = 1.3; L.key.color.setHex(0xfff0d8); L.hemi.color.setHex(0xfff4e0); RIM.intensity = 1.0; RIM.color.setHex(0xffe0b0); }

window.draw = (k) => {
  const t = k / FPS; const sh = SH.find((s) => t >= s.t[0] && t < s.t[1]) || SH[SH.length - 1];
  const q = (t - sh.t[0]) / (sh.t[1] - sh.t[0]), u = ease(q), s = t - sh.t[0], kk = Math.floor(k), X = Z(sh.z);
  let C = lerp3(sh.cam[0], sh.cam[1], u), Lk = lerp3(sh.look[0], sh.look[1], u), fov = sh.fov, shake = 0;
  resetAll(); C = [C[0] + X, C[1], C[2]]; Lk = [Lk[0] + X, Lk[1], Lk[2]];
  L.key.target.position.set(X, 0, 0); L.key.position.set(X + 6, 12, 9); RIM.position.set(X - 6, 6, -8); RIM.target.position.set(X, 0, 0);
  const bAt = (b, x, z, ry = 0) => { b.g.position.set(X + x, 0, z); b.g.rotation.y = ry; };
  const pAt = (p, x, z, ry = 0) => { p.g.position.set(X + x, 0, z); p.g.rotation.y = ry; blink(p, kk, p.seed % 7); };
  const bgSky = { camp: 0xf2d9a8, shower: 0x1b2a48, dock: 0xa8d4ec, office: 0xc8b88a, card: 0x6a4a2e, cass: 0x8a8f96, badge: 0xb8c8d0, zoo: 0xbfe0f0 }; S.background.setHex(bgSky[sh.z]);

  if (sh.id === 'hook') { bAt(bear, 0, 0);
    const back = (x) => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
    const ant = Math.min(1, s / 0.25), up = Math.max(0, Math.min(1, (s - 0.25) / 0.35)); const sal = up > 0 ? back(up) : 0;
    bear.body.position.y = 0.62 - (up > 0 ? 0 : Math.sin(ant * Math.PI / 2) * 0.06) + (up > 0 ? Math.sin(up * Math.PI) * 0.04 - 0.0 : 0);
    bear.arms[1].rotation.set(-0.3 * sal, 0, lerp(0.15, 2.5, sal) - (up === 0 ? ant * 0.2 : 0)); bear.head.rotation.z = up > 0 ? Math.sin(Math.min(1.5, (s - 0.25) * 4)) * 0.08 * Math.exp(-(s - 0.25) * 2) : 0; bear.head.rotation.x = -0.05 * sal;
    bear.cap.rotation.x = -0.12 + Math.sin(Math.max(0, s - 0.3) * 18) * 0.06 * Math.exp(-Math.max(0, s - 0.3) * 4);
    if (s > 1.6) { const w = (s - 1.6); bear.lids.forEach((l) => (l.position.y = w < 0.12 ? 0.08 : 0.18)); bear.mouth.scale.set(0.08, 0.035, 0.03); }
    if (false) bear.arms[1].rotation.set(-0.3, 0, 2.5); bLook(bear, 0, 0.1); bear.mouth.scale.set(0.07, 0.025, 0.025); bBlink(bear, kk);
    sold.slice(0, 4).forEach((p, i) => { pAt(p, -1.6 + i * (i < 2 ? 0.6 : 0.6) + (i > 1 ? 1.4 : 0), -1.2); p.arms[1].rotation.set(-0.3, 0, 2.35); }); }
  if (sh.id === 'iran' || sh.id === 'name') { const p = sold[0]; pAt(p, -0.3, 0, 0.3); p.arms.forEach((a, i) => a.rotation.set(-1.0, 0, (i ? 1 : -1) * 0.35)); p.g.updateMatrixWorld(true); const h = handPos(p, 1);
    cub.g.scale.setScalar(0.38); cub.g.position.set(h.x - 0.08, h.y - 0.1, h.z + 0.05); cub.g.rotation.y = 0.2; bLook(cub, 0.3, 0.4); bBlink(cub, kk, 2); cub.mouth.scale.set(0.06, 0.03, 0.025);
    mouthShape(p, 1.4, 0.6); look(p, -0.3, -0.5); p.head.rotation.x = 0.25;
    if (sh.id === 'iran') { sold.slice(1, 5).forEach((o, i) => { pAt(o, -2.8 + i * 1.5, -2.6 - (i % 2), 0.2 * (i - 1.5)); look(o, 0.5 - i * 0.3, 0); }); }
    else { sold.slice(1, 3).forEach((o, i) => { pAt(o, -1.1 + i * 1.6, -0.6, (i ? -0.6 : 0.6)); talkMouth(o, t + i, true); look(o, i ? -0.6 : 0.6, -0.3); bHappy(cub); }); } }
  if (sh.id === 'beer') { bAt(bear, 0, 0); bear.arms[1].rotation.set(-2.4, 0, -0.35); bear.g.updateMatrixWorld(true); const pw = new THREE.Vector3(); bear.arms[1].userData.paw.getWorldPosition(pw); bottle.position.set(pw.x - 0.08, pw.y + 0.05, pw.z + 0.12); bottle.rotation.set(0.4, 0, 2.2); bear.head.rotation.x = -0.25; bear.lids.forEach((l) => (l.position.y = 0.12)); bear.mouth.scale.set(0.05, 0.035, 0.025); }
  if (sh.id === 'cig') { bAt(bear, 0, 0); cig.position.set(X + 0.06, 1.1, 0.36); cig.rotation.set(0, 0.3, 0.1); bear.mouth.scale.set(0.06, 0.02 + Math.abs(Math.sin(t * 10)) * 0.02, 0.025); bLook(bear, -0.4, -0.5); bear.brows.forEach((br) => (br.position.y = 0.2)); }
  if (sh.id === 'wrestle') { bAt(bear, -0.3, 0, 0.7); const p = sold[1]; const a = ease(Math.max(0, (q - 0.25) / 0.35));
    bear.arms.forEach((ar, i) => ar.rotation.set(-1.3 - a * 0.6, 0, (i ? 1 : -1) * 0.3)); bHappy(bear);
    pAt(p, 0.55, 0.35, -0.8); p.g.rotation.z = a * 1.45; p.g.position.y = Math.sin(a * Math.PI) * 0.5; p.g.position.x = X + 0.55 + a * 0.4; browDown(p, -0.7); mouthShape(p, 1.2, 1.8); p.arms.forEach((ar, i) => ar.rotation.set(0, 0, (i ? 1 : -1) * 1.5));
    if (a > 0.95 && q < 0.75) shake = 0.03; sold.slice(2, 5).forEach((o, i) => { pAt(o, -1.6 + i * 1.3, -1.6, 0.2); o.arms.forEach((ar, j) => ar.rotation.set(-0.2, 0, (j ? 1 : -1) * (1.2 + Math.sin(t * 9 + i) * 0.4))); mouthShape(o, 1.3, 1.4); }); }
  if (sh.id === 'thief') { L.key.color.setHex(0x9fb8e0); L.key.intensity = 1.6; L.hemi.color.setHex(0x6a7aa8); L.hemi.intensity = 1.0; RIM.color.setHex(0x9fd0ff); RIM.intensity = 1.6;
    pAt(THIEF, 0.35, 0.4, 0.3); const scare = s > 0.7; browDown(THIEF, scare ? -0.9 : 0.4); mouthShape(THIEF, 1.2, scare ? 2.4 : 0.6); look(THIEF, scare ? -0.8 : 0.5, 0.2); if (scare) THIEF.arms.forEach((a, i) => a.rotation.set(-0.3, 0, (i ? 1 : -1) * (2.2 + Math.sin(t * 20) * 0.2))); THIEF.g.position.y = scare ? Math.abs(Math.sin(t * 12)) * 0.08 : 0;
    bAt(bear, -0.75, -0.1, 0.4); bear.arms.forEach((a, i) => a.rotation.set(-1.6, 0, (i ? 1 : -1) * 0.4)); bear.cap.visible = false; bLook(bear, 0.6, -0.2); bear.mouth.scale.set(0.08, 0.04, 0.03);
    drops.forEach((d, i) => { const ph = (t * 1.5 + i * 0.1) % 1; d.position.set(X - 0.6 + Math.sin(i) * 0.08, 2.35 - ph * 2.3, 0.08 + Math.cos(i) * 0.08); }); }
  if (sh.id === 'ship') { pAt(OFF, -0.9, 1.5, 0.5); OFF.arms[0].rotation.set(-1.4, 0, -0.6); talkMouth(OFF, t, true); browDown(OFF, 0.7); look(OFF, -0.7, 0);
    bAt(bear, 0.6, 1.2, -0.4); bear.lids.forEach((l) => (l.position.y = 0.13)); bear.mouth.scale.set(0.06, 0.015, 0.025); bear.brows.forEach((br, i) => { br.rotation.z = (i ? 1 : -1) * 0.35; br.position.y = 0.16; }); bLook(bear, -0.6, 0.2); bear.head.rotation.z = -0.15; }
  if (sh.id === 'enlist') { bAt(bear, 0, 0.6, Math.PI); bear.g.rotation.y = Math.PI; bear.body.position.y = 0.72; bear.legs.forEach((l) => l.rotation.set(-1.3, 0, 0)); bear.cap.visible = s > 3.2; bHappy(bear);
    pAt(OFF, 0, -1.0, 0); OFF.arms[1].rotation.set(-1.0, 0, 0.2); OFF.head.rotation.x = 0.2; look(OFF, 0.2, -0.6); browDown(OFF, 0.2); OFF.g.updateMatrixWorld(true);
    const d = s - 3.2; const sy = d < 0 ? lerp(1.2, 0.95, ease(s / 3.2)) : (d < 0.1 ? lerp(0.95, 0.81, d / 0.1) : 0.81 + Math.min(0.3, (d - 0.3) * 0.8) * (d > 0.3 ? 1 : 0)); stamp.position.set(X + 0.15, sy, -0.3); ink.material.opacity = d > 0.08 ? 0.9 : 0; if (d > 0.08 && d < 0.3) shake = 0.012;
    bear.g.rotation.y = Math.PI * 0; bear.g.position.z = 0.55; bear.g.rotation.y = Math.PI; }
  if (sh.id === 'cassino') { L.key.color.setHex(0xffd8b0); L.key.intensity = 2.0; smoke.forEach((m, i) => { const r = rng(i + 3); const ph = (t * 0.15 + r()) % 1; m.position.set(X + (r() - 0.5) * 14, 6 + ph * 6, -18 - r() * 4); m.scale.setScalar(1.2 + ph * 2); });
    flashes.forEach((f, i) => { const on = Math.sin(t * 5 + i * 2) > 0.85; f.position.set(on ? X - 6 + i * 4 : X, on ? 3 + (i % 2) * 2 : -200, -16); }); if (flashes.some((f) => f.position.y > 0)) shake = 0.02; }
  if (sh.id === 'carry') { L.key.color.setHex(0xffe0c0); const z = lerp(1.2, -2.4, q);
    bAt(bear, 0, z, Math.PI); bear.g.rotation.y = Math.PI; bear.legs.forEach((l, i) => (l.rotation.x = Math.sin(t * 7 + i * Math.PI) * 0.3)); bear.arms.forEach((a, i) => a.rotation.set(-2.8, 0, (i ? 1 : -1) * 0.2)); crate.position.set(X, 1.72 + Math.abs(Math.sin(t * 7)) * 0.02, z - 0.05);
    bear.g.rotation.y = Math.PI; sold.slice(0, 3).forEach((p, i) => { pAt(p, -0.1 + (i % 2) * 0.2, z - 1.4 - i * 1.3, Math.PI); walk(p, t + i, 7, 0.35); p.arms.forEach((a) => a.rotation.set(-2.9, 0, 0)); });
    smoke.slice(0, 4).forEach((m, i) => { m.position.set(X - 4 + i * 2.5, 2 + Math.sin(t + i) * 0.3, -9 - i); m.scale.setScalar(1.6); }); }
  if (sh.id === 'promote') { bAt(bear, 0, 0, 0.35); const on = s > 1.15; bear.arms[0].userData.stripes.visible = on; bear.arms[1].userData.stripes.visible = on; if (on) { bHappy(bear); bear.arms[1].rotation.set(-0.3, 0, 2.5); } else { bLook(bear, -0.6, -0.3); }
    pAt(OFF, -0.85, 0.35, 1.0); OFF.arms[1].rotation.set(-1.2, 0, 0.2); look(OFF, 0.7, 0); mouthShape(OFF, 1.4, 0.5); if (on) OFF.arms[1].rotation.set(-0.3, 0, 2.35); }
  if (sh.id === 'badge') { }
  if (sh.id === 'zoo') { bAt(bear, -0.4, 0.2, 0.25); bear.cap.visible = false; const p = VET; pAt(p, 0.8, 2.4, Math.PI + 0.35); p.g.rotation.y = Math.PI - 0.5;
    const th = s - 3.0; if (th < 0) { p.arms[1].rotation.set(-1.2 + Math.sin(t * 3) * 0.1, 0, 0.2); bLook(bear, 0.5, 0); } else { p.arms[1].rotation.set(-2.2, 0, 0.2); const a = Math.min(1, th / 0.6); flyCig.position.set(lerp(X + 0.7, X - 0.4, a), lerp(1.6, 1.3, a) + Math.sin(a * Math.PI) * 0.6, lerp(2.0, 0.55, a)); flyCig.rotation.z = t * 10; if (a >= 1) { away(flyCig); cig.position.set(X - 0.34, 1.1, 0.55); bHappy(bear); } bLook(bear, 0.2, 0.4); }
    mouthShape(p, 1.4, 0.5); look(p, -0.6, 0); }
  if (sh.id === 'end') { bAt(bear, 0, 0, 0); bear.cap.visible = true; const sal = Math.min(1, s / 0.6); bear.arms[1].rotation.set(-0.3 * sal, 0, lerp(0.15, 2.5, ease(sal))); bear.lids.forEach((l) => (l.position.y = 0.14)); bear.mouth.scale.set(0.07, 0.022, 0.025); bear.brows.forEach((br) => (br.position.y = 0.18)); }
  boil(bear.g, kk, 0.003, 1);

  if (shake) { const o = shakeOf(k, shake); C = [C[0] + o[0], C[1] + o[1], C[2]]; }
  { const hh = 0.012; C = [C[0] + Math.sin(t * 1.3) * hh + Math.sin(t * 2.9) * hh * 0.5, C[1] + Math.sin(t * 1.7 + 1) * hh * 0.8, C[2]]; }
  dust.forEach((d) => { const u2 = d.userData; d.position.set(X + u2.x + Math.sin(t * 0.7 + u2.ph) * 0.2, (u2.y + t * u2.s) % 2.6, u2.z + Math.cos(t * 0.5 + u2.ph) * 0.2); d.visible = sh.z === 'camp' || sh.z === 'cass'; });
  if (bear.g.position.y > -50) { const br = Math.sin(t * 2.2) * 0.012; bear.body.scale.set(1 - br * 0.5, 1 + br, 1 - br * 0.5); }
  { const dv = [C[0] - Lk[0], C[1] - Lk[1], C[2] - Lk[2]]; const dl = Math.hypot(...dv); if (dl < 3.5) { const kf = 1 + 0.4 * (1 - dl / 3.5); C = [Lk[0] + dv[0] * kf, Lk[1] + dv[1] * kf, Lk[2] + dv[2] * kf]; } }
  cam.position.set(...C); cam.lookAt(...Lk); cam.fov = Math.min(88, fov * FOVK); cam.updateProjectionMatrix();
  bokeh.uniforms.focus.value = cam.position.distanceTo(new THREE.Vector3(...Lk)); bokeh.uniforms.aperture.value = ['hook','beer','cig','promote','end'].includes(sh.id) ? 0.0022 : 0.0009;
  composer.render();
  return true;
};
window.ready = true;

const draw12 = window.draw; window.draw = (j) => draw12(j / 2);
