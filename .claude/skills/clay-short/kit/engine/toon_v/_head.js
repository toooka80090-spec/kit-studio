
// ================= v4 MOTION TOOLKIT =================
// K: pose-to-pose keys [[t, v, easeFn?], ...] (numbers or arrays). SP: stepped targets with springy overshoot settle.
const EZ = { io: ease, out: (x) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3), in: (x) => Math.pow(Math.min(1, Math.max(0, x)), 3), back: backOut, lin: (x) => Math.min(1, Math.max(0, x)) };
function K(t, ks) { if (t <= ks[0][0]) return ks[0][1]; for (let i = 1; i < ks.length; i++) { if (t <= ks[i][0]) { const a = ks[i - 1], b = ks[i]; const u = (b[2] || ease)((t - a[0]) / Math.max(1e-6, b[0] - a[0])); return Array.isArray(a[1]) ? a[1].map((v, k) => lerp(v, b[1][k], u)) : lerp(a[1], b[1], u); } } return ks[ks.length - 1][1]; }
function SP(t, ks, f = 3.2, damp = 6) { let v = ks[0][1]; for (let i = 1; i < ks.length; i++) { const [ti, tv] = ks[i]; if (t < ti) break; const dt = t - ti; const nxt = ks[i + 1] ? Math.min(dt, ks[i + 1][0] - ti) : dt; v = tv + (v - tv) * Math.exp(-damp * nxt) * Math.cos(2 * Math.PI * f * nxt); } return v; }
const jig = (t, a, f = 1, ph = 0) => Math.sin(t * f * 6.283 + ph) * a; // idle sway
// audio-driven mouths: env.json per speaker (24 fps RMS)
const ENV = await (await fetch('./env.json')).json();
function vox(sp, t, from = -1e9, to = 1e9) { const e = ENV[sp]; if (!e || t < from || t > to) return 0; const i = Math.floor((t - e.at) * 24); if (i < 0 || i >= e.e.length) return 0; const a = e.e[i] || 0, b = e.e[Math.min(e.e.length - 1, i + 1)] || 0; return Math.min(1.2, lerp(a, b, (t - e.at) * 24 - i)); }
const talkP = (p, v, w = 1.1) => mouthShape(p, w + v * 0.25, 0.45 + v * 2.0);
// foot-lock: put lowest point of a group exactly on ground y=gy
const _bx = new THREE.Box3();
function plant(g, gy = 0) { g.updateMatrixWorld(true); _bx.makeEmpty(); g.traverse((m) => { if (m.isMesh && m.visible && !m.userData.ink && !m.userData.noplant) { m.geometry.boundingBox || m.geometry.computeBoundingBox(); const b = m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld); _bx.union(b); } }); if (isFinite(_bx.min.y)) g.position.y += gy - _bx.min.y; }

// ================= TEXT TEXTURES =================
const ff = new FontFace('Lalezar', 'url(./Lalezar-Regular.ttf)'); await ff.load(); document.fonts.add(ff);
function signTex(txt, { w = 512, h = 192, bg = '#f4e6c8', fg = '#3a2414', size = 110, border = '#3a2414' } = {}) { return canvasTex(w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); if (border) { g.lineWidth = 14; g.strokeStyle = border; g.strokeRect(7, 7, w - 14, h - 14); } g.fillStyle = fg; g.font = `${size}px Lalezar`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl'; g.fillText(txt, w / 2, h / 2 + size * 0.08); }); }
const plane = (w, h, tex, x, y, z, p, basic = false) => { const m = mesh(new THREE.PlaneGeometry(w, h), basic ? new THREE.MeshBasicMaterial({ map: tex }) : new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 }), x, y, z, p); return m; };

// ================= WORLD =================
const S = new THREE.Scene(); S.background = new THREE.Color(0xf2e6d0);
const L = lights(S, { sky: 0xfff4e0, ground: 0x8a7060, key: 0xfff0d8, keyI: 2.4, pos: [6, 12, 9], fill: 1.35 });
L.key.shadow.camera.left = -9; L.key.shadow.camera.right = 9; L.key.shadow.camera.top = 9; L.key.shadow.camera.bottom = -6; L.key.shadow.camera.far = 60;
const RIM = new THREE.DirectionalLight(0xffe0b0, 1.1); RIM.position.set(-6, 6, -8); S.add(RIM); S.add(RIM.target);
const zones = {}; const zone = (n, x) => { const g = new THREE.Group(); g.position.set(x, 0, 0); S.add(g); zones[n] = g; return g; };

