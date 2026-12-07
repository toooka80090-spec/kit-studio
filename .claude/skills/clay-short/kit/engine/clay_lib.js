// Claymation kit: plasticine materials, rounded shapes, clay people and props (three.js r160).
import * as THREE from './three.module.js';
export { THREE };

export function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
export const ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
export const lerp = (a, b, t) => a + (b - a) * t;
export const lerp3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];

// ---------- clay surface ----------
function clayBump(seed) {
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); const r = rng(seed);
  g.fillStyle = '#808080'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 9; i++) {
    const x = r() * 512, y = r() * 512, a = r() * Math.PI; g.save(); g.translate(x, y); g.rotate(a);
    for (let k = 3; k < 46; k += 3.2) { g.beginPath(); g.ellipse(0, 0, k * 1.35, k, 0, 0, Math.PI * 2); const v = r() < 0.5 ? 60 : 200; g.strokeStyle = `rgba(${v},${v},${v},0.18)`; g.lineWidth = 1.4; g.stroke(); }
    g.restore();
  }
  for (let i = 0; i < 260; i++) {
    const x = r() * 512, y = r() * 512, rad = 2 + r() * 9, v = r() < 0.5 ? 40 : 210;
    const gr = g.createRadialGradient(x, y, 0, x, y, rad); gr.addColorStop(0, `rgba(${v},${v},${v},0.35)`); gr.addColorStop(1, 'rgba(128,128,128,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, rad, 0, Math.PI * 2); g.fill();
  }
  for (let i = 0; i < 40; i++) {
    g.strokeStyle = `rgba(${r() < 0.5 ? 70 : 190},128,128,0.15)`; g.lineWidth = 2 + r() * 4; g.beginPath();
    const x = r() * 512, y = r() * 512; g.moveTo(x, y); g.quadraticCurveTo(x + r() * 60 - 30, y + r() * 60 - 30, x + r() * 90 - 45, y + r() * 90 - 45); g.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
function mottle(seed) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); const r = rng(seed);
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 120; i++) {
    const x = r() * 256, y = r() * 256, rad = 6 + r() * 26; const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, r() < 0.5 ? 'rgba(0,0,0,0.07)' : 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, rad, 0, 7); g.fill();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
const BUMP = [clayBump(3), clayBump(11), clayBump(27)], MOTTLE = [mottle(5), mottle(9), mottle(13)];
const mats = new Map();
export function clay(color, opts = {}) {
  const key = color + JSON.stringify(opts);
  if (!mats.has(key)) {
    const i = mats.size % 3;
    mats.set(key, new THREE.MeshStandardMaterial({ color, map: opts.flat ? null : MOTTLE[i], roughness: opts.rough ?? 0.88, metalness: 0, bumpMap: BUMP[i], bumpScale: (opts.bump ?? 1) * 3, emissive: opts.glow ?? 0x000000, emissiveIntensity: opts.glowI ?? 1, transparent: !!opts.opacity, opacity: opts.opacity ?? 1 }));
  }
  return mats.get(key);
}
export function mesh(geo, mat, x = 0, y = 0, z = 0, parent) {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; if (parent) parent.add(m); return m;
}
export function roundedBox(w, h, d, r) {
  const s = new THREE.Shape(); const x = -w / 2 + r, y = -h / 2 + r, iw = w - 2 * r, ih = h - 2 * r;
  s.moveTo(x, y - r); s.lineTo(x + iw, y - r); s.quadraticCurveTo(x + iw + r, y - r, x + iw + r, y); s.lineTo(x + iw + r, y + ih);
  s.quadraticCurveTo(x + iw + r, y + ih + r, x + iw, y + ih + r); s.lineTo(x, y + ih + r); s.quadraticCurveTo(x - r, y + ih + r, x - r, y + ih);
  s.lineTo(x - r, y); s.quadraticCurveTo(x - r, y - r, x, y - r);
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(0.001, d - 2 * r), bevelEnabled: true, bevelThickness: r, bevelSize: r * 0.9, bevelSegments: 5, curveSegments: 8 });
  g.translate(0, 0, -(d - 2 * r) / 2); g.computeVertexNormals(); return g;
}
const SPH = new THREE.SphereGeometry(1, 40, 28);
export const blob = (r, mat, x, y, z, p, sx = 1, sy = 1, sz = 1) => { const m = mesh(SPH, mat, x, y, z, p); m.scale.set(r * sx, r * sy, r * sz); return m; };
export const capsule = (r, len, mat, p) => mesh(new THREE.CapsuleGeometry(r, len, 8, 20), mat, 0, 0, 0, p);

// ---------- clay person (posable) ----------
let PCOUNT = 0;
export function person({ shirt, pants, skin = 0xe0a878, hat = null, hatColor = 0x9a8a5a, hair = 0x2a1d16, scale = 1, glasses = false, mustache = false, beard = false, robe = null, sash = null, blush = true, beardColor = 0x3a3028 }) {
  const g = new THREE.Group(); g.scale.setScalar(scale);
  const S = clay(skin), Sh = clay(shirt), P = clay(pants), Hr = clay(hair), boot = clay(0x3a2a20);
  const legs = [];
  for (const sx of [-1, 1]) {
    const piv = new THREE.Group(); piv.position.set(sx * 0.085, 0.36, 0); g.add(piv);
    capsule(0.085, 0.2, P, piv).position.set(0, -0.16, 0);
    blob(0.1, boot, 0, -0.31, 0.04, piv, 1, 0.6, 1.4);
    legs.push(piv);
  }
  const body = capsule(0.17, 0.2, Sh, g); body.position.set(0, 0.56, 0); body.scale.set(1, 1, 0.82);
  let hem = null;
  if (robe) { hem = new THREE.Group(); hem.position.set(0, 0.62, 0); g.add(hem);
    const rb = mesh(new THREE.CylinderGeometry(0.15, 0.23, 0.62, 28, 1, true), clay(robe), 0, -0.29, 0, hem); rb.material.side = THREE.DoubleSide;
    blob(0.23, clay(robe), 0, -0.6, 0, hem, 1, 0.12, 0.9);
    if (sash) blob(0.1, clay(sash), 0, -0.05, 0, hem, 1.75, 0.3, 1.45); }
  else blob(0.1, clay(0x6a4a2a), 0, 0.42, 0.0, g, 1.75, 0.3, 1.45); // belt
  const arms = [];
  for (const sx of [-1, 1]) {
    const piv = new THREE.Group(); piv.position.set(sx * 0.2, 0.74, 0); g.add(piv);
    capsule(0.06, 0.24, Sh, piv).position.set(0, -0.17, 0);
    const hand = new THREE.Group(); hand.position.set(0, -0.37, 0); piv.add(hand);
    blob(0.065, S, 0, -0.01, 0, hand, 0.85, 1.15, 0.55);
    for (let f = 0; f < 3; f++) { const fg = capsule(0.017, 0.045, S, hand); fg.position.set((f - 1) * 0.028, -0.085, 0.0); }
    const th = capsule(0.018, 0.04, S, hand); th.position.set(sx * -0.06, -0.02, 0.02); th.rotation.z = sx * 0.9;
    arms.push(piv); piv.userData.hand = hand;
  }
  const head = new THREE.Group(); head.position.set(0, 1.02, 0); g.add(head);
  blob(0.22, S, 0, 0, 0, head, 1, 0.95, 0.92);
  blob(0.045, S, 0, -0.01, 0.205, head, 1, 0.9, 1);
  blob(0.05, S, -0.215, 0, 0, head, 0.6, 1, 1); blob(0.05, S, 0.215, 0, 0, head, 0.6, 1, 1);
  const eyeW = clay(0xf6f1e6, { rough: 0.4, bump: 0.2 }), eyeB = clay(0x15100c, { rough: 0.3, bump: 0.1 });
  const pupils = [], brows = [], lids = [];
  for (const sx of [-1, 1]) {
    blob(0.052, eyeW, sx * 0.078, 0.05, 0.17, head, 1, 1.15, 0.6);
    pupils.push(blob(0.027, eyeB, sx * 0.078, 0.045, 0.2, head, 1, 1.2, 0.6));
    const lid = blob(0.056, S, sx * 0.078, 0.145, 0.165, head, 1.05, 0.5, 0.62); lids.push(lid);
    const brow = blob(0.05, Hr, sx * 0.08, 0.125, 0.18, head, 1.3, 0.35, 0.5); brow.rotation.z = -sx * 0.12; brows.push(brow);
  }
  const mouth = blob(0.05, clay(0x5a1e1a, { rough: 0.5 }), 0, -0.09, 0.185, head, 1.2, 0.45, 0.5);
  if (blush) for (const sx of [-1, 1]) blob(0.035, clay(0xe08a7a, { bump: 0.2 }), sx * 0.13, -0.035, 0.165, head, 1.2, 0.8, 0.4);
  if (glasses) for (const sx of [-1, 1]) mesh(new THREE.TorusGeometry(0.06, 0.009, 8, 24), clay(0x1a1a1a, { rough: 0.4, bump: 0.1 }), sx * 0.078, 0.05, 0.215, head);
  if (mustache) blob(0.06, Hr, 0, -0.055, 0.2, head, 1.5, 0.45, 0.5);
  if (beard) { blob(0.12, clay(beardColor), 0, -0.14, 0.11, head, 1.25, 0.42, 0.75); mouth.position.set(0, -0.065, 0.2); }
  let hatG = null;
  if (hat === 'field') {
    hatG = new THREE.Group(); hatG.position.set(0, 0.16, -0.02); head.add(hatG);
    const H = clay(hatColor);
    blob(0.215, H, 0, 0.04, 0, hatG, 1, 0.55, 1.02);
    mesh(new THREE.CylinderGeometry(0.218, 0.226, 0.07, 32), clay(hatColor - 0x101008), 0, 0.0, 0, hatG);
    const br = blob(0.13, H, 0, -0.02, 0.18, hatG, 1.15, 0.14, 0.72); br.rotation.x = 0.15;
    const flap = mesh(roundedBox(0.42, 0.24, 0.02, 0.009), clay(hatColor + 0x0c0c08), 0, -0.16, -0.2, hatG); flap.rotation.x = 0.2;
    blob(0.026, clay(0xd4a52a, { rough: 0.35 }), 0, 0.03, 0.223, hatG, 1, 1, 0.4);
  } else if (hat === 'turban') {
    hatG = new THREE.Group(); hatG.position.set(0, 0.13, -0.02); head.add(hatG);
    blob(0.2, clay(hatColor), 0, 0.05, 0, hatG, 1.05, 0.55, 1.0);
    for (let i = 0; i < 3; i++) { const tr = mesh(new THREE.TorusGeometry(0.205 - i * 0.03, 0.045, 12, 32), clay(hatColor - 0x080808 * (i % 2)), 0, 0.0 + i * 0.05, 0, hatG); tr.rotation.x = Math.PI / 2 + (i - 1) * 0.12; }
  } else if (hat === 'fez') {
    hatG = new THREE.Group(); hatG.position.set(0, 0.18, -0.02); head.add(hatG);
    mesh(new THREE.CylinderGeometry(0.12, 0.17, 0.22, 28), clay(0xa8201e), 0, 0.06, 0, hatG);
    const ts = capsule(0.015, 0.12, clay(0x111111), hatG); ts.position.set(0.1, 0.1, -0.05); ts.rotation.z = 0.5;
  } else if (hat === 'tophat') {
    hatG = new THREE.Group(); hatG.position.set(0, 0.16, -0.02); head.add(hatG);
    mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.025, 32), clay(0x1a1a1e), 0, 0.0, 0, hatG); mesh(new THREE.CylinderGeometry(0.17, 0.18, 0.3, 28), clay(0x1a1a1e), 0, 0.15, 0, hatG);
    mesh(new THREE.CylinderGeometry(0.182, 0.182, 0.05, 28), clay(0x7a1e1e), 0, 0.04, 0, hatG);
  } else if (hat === 'kepi') {
    hatG = new THREE.Group(); hatG.position.set(0, 0.15, 0); head.add(hatG);
    const H = clay(hatColor); mesh(new THREE.CylinderGeometry(0.17, 0.2, 0.12, 28), H, 0, 0, 0, hatG); blob(0.11, H, 0, -0.05, 0.16, hatG, 1.2, 0.2, 0.8);
  } else {
    blob(0.215, Hr, 0, 0.1, -0.04, head, 1.03, 0.66, 0.95);
  }
  return { g, arms, legs, head, pupils, brows, lids, mouth, hatG, body, hem, seed: (PCOUNT = (PCOUNT || 0) + 1) * 17 };
}

// face helpers
export function look(p, x, y = 0) { p.pupils.forEach((e, i) => { e.position.x = (i ? 0.078 : -0.078) + x * 0.024; e.position.y = 0.045 + y * 0.02; }); }
export function browDown(p, a) { p.brows.forEach((b, i) => { b.rotation.z = -(i ? 1 : -1) * (0.12 + a * 0.35); b.position.y = 0.125 - a * 0.02; }); }
export function lidsDown(p, a) { p.lids.forEach((l) => { l.position.y = 0.145 - a * 0.075; }); }
export function mouthShape(p, w, h) { p.mouth.scale.set(0.05 * w, 0.0225 * h, 0.025); }

// ---------- props ----------
export function rifle(parent) {
  const r = new THREE.Group(); if (parent) parent.add(r);
  const wood = clay(0x7a4a26), metal = clay(0x2e2e30, { rough: 0.45 });
  mesh(roundedBox(0.07, 0.08, 0.5, 0.025), wood, 0, 0, 0, r);
  mesh(roundedBox(0.075, 0.13, 0.2, 0.03), wood, 0, -0.03, -0.32, r);
  const b = mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.42, 12), metal, 0, 0.03, 0.43, r); b.rotation.x = Math.PI / 2;
  mesh(roundedBox(0.05, 0.05, 0.12, 0.015), metal, 0, 0.055, 0.02, r);
  return r;
}
export function paper(w = 0.24, h = 0.32, seed = 1) {
  const c = document.createElement('canvas'); c.width = 240; c.height = 320; const g = c.getContext('2d'); const r = rng(seed);
  g.fillStyle = '#f3ead2'; g.fillRect(0, 0, 240, 320);
  g.fillStyle = '#7a1f1a'; g.fillRect(70, 26, 100, 14);
  g.fillStyle = '#3a3026'; for (let y = 62; y < 290; y += 22) g.fillRect(28, y, 150 + r() * 34, 7);
  g.strokeStyle = '#8a2a20'; g.lineWidth = 5; g.beginPath(); g.arc(186, 262, 22, 0, 7); g.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h, 4, 4), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9, side: THREE.DoubleSide }));
  m.castShadow = true; m.receiveShadow = true; return m;
}
export function palm(parent, x, z, h = 3.9, sc = 1, rings = true) {
  const tr = new THREE.Group(); tr.position.set(x, 0, z); tr.scale.setScalar(sc); parent.add(tr);
  const tk = mesh(new THREE.CylinderGeometry(0.1, 0.17, h, 16), clay(0x7a5a3a), 0, h / 2, 0, tr); tk.rotation.z = 0.06;
  if (rings) for (let k = 0; k < 8; k++) mesh(new THREE.TorusGeometry(0.15 - k * 0.006, 0.025, 8, 20), clay(0x6a4c30), 0, 0.3 + k * (h - 0.4) / 8, 0, tr).rotation.x = Math.PI / 2;
  for (let k = 0; k < 7; k++) { const pv = new THREE.Group(); pv.position.set(0.12, h, 0); pv.rotation.y = k * 0.9; tr.add(pv); const l = new THREE.Group(); l.rotation.x = 1.15; pv.add(l); blob(1, clay(0x3f7a2e), 0, 0.75, 0, l, 0.22, 0.85, 0.035); }
  return tr;
}
export const swaying = [];
export function plant(parent, x, z, h, n, col, sc = 1, seed = 1) {
  const r = rng(seed); const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(sc); parent.add(g);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + r() * 0.5, len = h * (0.7 + r() * 0.5);
    const piv = new THREE.Group(); piv.rotation.y = a; g.add(piv);
    const lean = new THREE.Group(); lean.rotation.x = 0.55 + r() * 0.5; piv.add(lean);
    blob(1, clay(col[i % col.length]), 0, len * 0.5, 0, lean, 0.18 * len, 0.5 * len, 0.03 * len);
    swaying.push({ lean, base: lean.rotation.x, ph: r() * 6.28, amp: 0.03 + r() * 0.03 });
  }
  return g;
}
export function lights(s, { sky, ground, key, keyI, pos, fill }) {
  const hemi = new THREE.HemisphereLight(sky, ground, fill); s.add(hemi);
  const d = new THREE.DirectionalLight(key, keyI); d.position.set(...pos); d.castShadow = true;
  d.shadow.mapSize.set(2048, 2048); d.shadow.radius = 6; d.shadow.bias = -0.0006; d.shadow.normalBias = 0.02;
  const c = d.shadow.camera; c.left = -5; c.right = 5; c.top = 6; c.bottom = -4; c.near = 0.5; c.far = 40; s.add(d); s.add(d.target);
  return { hemi, key: d };
}
export function backdrop(s, top, bottom, z = -8, w = 50, h = 30) {
  const c = document.createElement('canvas'); c.width = 8; c.height = 256; const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, top); gr.addColorStop(1, bottom); g.fillStyle = gr; g.fillRect(0, 0, 8, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, fog: false })); m.position.set(0, h / 2 - 4, z); s.add(m); return m;
}
export function boil(obj, k, amp, seed) { const r = rng(k * 131 + seed); obj.position.x += (r() - 0.5) * amp; obj.position.y += (r() - 0.5) * amp; obj.rotation.z += (r() - 0.5) * amp * 2; }

// blink: closes lids for ~2 frames every few seconds (deterministic per seed)
export function blink(p, k, seed = 1) { const per = 30 + (seed * 7) % 13, ph = (seed * 5) % per; if (((k + ph) % per) < 2) lidsDown(p, 1); }
export function talkMouth(p, t, on, w = 1.1) { mouthShape(p, w, on ? 0.5 + 1.4 * Math.abs(Math.sin(t * 11)) * (0.6 + 0.4 * Math.sin(t * 3.7)) : 0.5); }
