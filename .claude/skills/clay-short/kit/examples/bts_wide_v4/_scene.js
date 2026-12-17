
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

// ---------- characters (designs taken from their own episodes, unchanged) ----------
const DIR = person({ shirt: 0x26262e, pants: 0x3a3a4a, skin: 0xe8b890, hair: 0x1a120c, mustache: true }); catchlights(DIR); S.add(DIR.g);
blob(0.21, F(0xc0302a), 0.03, 0.17, -0.02, DIR.head, 1.15, 0.36, 1.1); blob(0.025, F(0xc0302a), 0.0, 0.25, -0.02, DIR.head); // red beret
{ const sc = F(0xf2c83a); blob(0.12, sc, 0, 0.8, 0.05, DIR.g, 1.5, 0.45, 1.3); const tl = capsule(0.04, 0.22, sc, DIR.g); tl.position.set(0.1, 0.66, 0.16); tl.rotation.z = 0.2; } // yellow scarf
const shades = new THREE.Group(); DIR.head.add(shades); for (const sx of [-1, 1]) blob(0.062, F(0x101014, { rough: 0.15 }), sx * 0.08, 0.05, 0.215, shades, 1.1, 0.8, 0.3); mesh(roundedBox(0.06, 0.012, 0.01, 0.004), F(0x101014), 0, 0.07, 0.225, shades);
const mega = new THREE.Group(); S.add(mega); { const m = mesh(new THREE.CylinderGeometry(0.11, 0.035, 0.3, 20, 1, true), F(0xf4f0e6), 0, 0, 0, mega); m.rotation.z = Math.PI / 2; m.material.side = THREE.DoubleSide; const r = mesh(new THREE.TorusGeometry(0.11, 0.012, 8, 24), F(0xc0302a), 0.15, 0, 0, mega); r.rotation.y = Math.PI / 2; const hd = capsule(0.02, 0.07, F(0x26262e), mega); hd.position.set(-0.05, -0.07, 0); }
const SELLER = person({ shirt: 0x7a5a3a, pants: 0x4a4038, skin: 0xd49a68, hair: 0xcfcfcf, glasses: true, mustache: true }); catchlights(SELLER); S.add(SELLER.g);
const BAKER = person({ shirt: 0xf6f2ea, pants: 0x2a2a44, skin: 0xf2c4a4, hair: 0x1a120c, mustache: true }); catchlights(BAKER); S.add(BAKER.g);
{ const h = new THREE.Group(); h.position.set(0, 0.17, 0); BAKER.head.add(h); mesh(new THREE.CylinderGeometry(0.18, 0.16, 0.26, 20), F(0xfbfaf6), 0, 0.12, 0, h); for (let i = 0; i < 5; i++) blob(0.1, F(0xfbfaf6), Math.cos(i * 1.26) * 0.1, 0.3, Math.sin(i * 1.26) * 0.1, h, 1, 0.9, 1);
  for (const sx of [-1, 1]) { const c = mesh(new THREE.TorusGeometry(0.045, 0.014, 8, 16, Math.PI * 1.2), F(0x1a120c), sx * 0.09, -0.06, 0.21, BAKER.head); c.rotation.set(0, 0, sx > 0 ? -0.3 : Math.PI + 0.3); }
  mesh(roundedBox(0.34, 0.42, 0.05, 0.03), F(0xffffff), 0, 0.5, 0.15, BAKER.g); }
const NAP = person({ shirt: 0x1f2f6a, pants: 0xf2efe6, skin: 0xf4cbb0, hair: 0x2a1e16 }); catchlights(NAP); const napHat = bicorne(NAP); S.add(NAP.g);
mesh(roundedBox(0.2, 0.34, 0.05, 0.02), F(0xf2efe6), 0, 0.6, 0.16, NAP.g); for (const sx of [-1, 1]) blob(0.08, F(0xd6a83f, { rough: 0.3 }), sx * 0.2, 0.78, 0, NAP.g, 1.3, 0.4, 1); NAP.legs.forEach((l) => blob(0.1, F(0x141418), 0, -0.25, 0.03, l, 1, 1.4, 1.2));
const PEOPLE = [DIR, SELLER, BAKER, NAP];
const bear = makeBear(); S.add(bear.g);
const EMU1 = makeEmu(), EMU2 = makeEmu(); S.add(EMU1.g); S.add(EMU2.g);
for (const e of [EMU1, EMU2]) { const lb = blob(0.045, F(0x2a2420), 0, -0.07, 0.13, e.head, 0.75, 0.35, 1.3); e.lowBeak = lb; }
// diva curlers on EMU1 + sleep mask pushed up
{ const cc = [0xf08ab0, 0x8ad0f0, 0xf0d060]; for (let i = 0; i < 3; i++) { const c = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.1, 12), F(cc[i]), (i - 1) * 0.06, 0.13, -0.03, EMU1.head); c.rotation.z = Math.PI / 2; } const mk = blob(0.12, F(0xc078c8), 0, 0.1, 0.05, EMU1.head, 1.05, 0.35, 0.9); }
const rabbits = []; for (let i = 0; i < 46; i++) { const r = makeRabbit([0xc8a07a, 0xf4f0e6, 0x8a6a4a, 0xd8c0a0, 0x6a5a4a][i % 5]); S.add(r.g); rabbits.push(r); }

// ---------- props ----------
const bottle = new THREE.Group(); S.add(bottle); mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.24, 14), F(0x3a6a2a, { rough: 0.2 }), 0, 0, 0, bottle); mesh(new THREE.CylinderGeometry(0.02, 0.04, 0.1, 10), F(0x3a6a2a, { rough: 0.2 }), 0, 0.16, 0, bottle); mesh(roundedBox(0.09, 0.08, 0.01, 0.005), F(0xf2d27a), 0, 0.0, 0.058, bottle);
const cig = new THREE.Group(); S.add(cig); capsule(0.012, 0.1, F(0xf6f2ea), cig).rotation.z = Math.PI / 2; const cigTip = blob(0.016, new THREE.MeshBasicMaterial({ color: 0xff7a2a }), 0.068, 0, 0, cig); cigTip.userData.ink = true;
const smoke = []; for (let i = 0; i < 14; i++) { const s = blob(1, new THREE.MeshBasicMaterial({ color: 0xf0f0f0, transparent: true, opacity: 0.6, depthWrite: false }), 0, -300, 0, S); s.userData.ink = true; s.userData.noplant = true; smoke.push(s); }
const steam = []; for (let i = 0; i < 12; i++) { const s = blob(1, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8, depthWrite: false }), 0, -300, 0, S); s.userData.ink = true; steam.push(s); }
const dust = []; for (let i = 0; i < 24; i++) { const s = blob(1, new THREE.MeshBasicMaterial({ color: 0xe8dcc4, transparent: true, opacity: 0.7, depthWrite: false }), 0, -300, 0, S); s.userData.ink = true; dust.push(s); }
const clapper = new THREE.Group(); S.add(clapper); { mesh(roundedBox(0.5, 0.36, 0.03, 0.01), F(0x1c1c20), 0, 0, 0, clapper); plane(0.44, 0.26, signTex('حلقة ٨٨ - مشهد ١', { w: 512, h: 300, bg: '#1c1c20', fg: '#f4f0e6', size: 70, border: '#f4f0e6' }), 0, -0.01, 0.017, clapper, true);
  const arm = new THREE.Group(); arm.position.set(-0.25, 0.2, 0); clapper.add(arm); const tex = canvasTex(256, 32, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#f4f0e6' : '#1c1c20'; g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32 + 32, 0); g.lineTo(i * 32 + 16, 32); g.lineTo(i * 32 - 16, 32); g.fill(); } });
  const a = mesh(roundedBox(0.5, 0.07, 0.03, 0.01), new THREE.MeshStandardMaterial({ map: tex }), 0.25, 0.035, 0, arm); clapper.userData.arm = arm; const bs = mesh(roundedBox(0.5, 0.06, 0.03, 0.01), new THREE.MeshStandardMaterial({ map: tex }), 0, 0.21, 0, clapper); }
const tumble = new THREE.Group(); S.add(tumble); { const tw = F(0xb08a52); for (let i = 0; i < 26; i++) { const r = rng(i * 7 + 3); const c = capsule(0.012, 0.4, tw, tumble); c.rotation.set(r() * 6, r() * 6, r() * 6); c.position.set((r() - 0.5) * 0.15, (r() - 0.5) * 0.15, (r() - 0.5) * 0.15); } }
const sweat = blob(0.05, F(0x8ad0f8, { rough: 0.1 }), 0, -300, 0, S, 0.8, 1.2, 0.8);
const invoice = new THREE.Group(); S.add(invoice); const invTex = canvasTex(128, 1024, (g) => { g.fillStyle = '#fbf8ee'; g.fillRect(0, 0, 128, 1024); g.fillStyle = '#7a6a5a'; for (let y = 30; y < 1000; y += 26) { g.fillRect(12, y, 60 + ((y * 7) % 40), 5); g.fillRect(92, y, 24, 5); } g.fillStyle = '#c0302a'; g.font = '40px Lalezar'; g.fillText('٦٠٠٠٠', 8, 1010); });
invTex.wrapT = THREE.RepeatWrapping; const invStrip = mesh(new THREE.PlaneGeometry(0.22, 1), new THREE.MeshStandardMaterial({ map: invTex, side: THREE.DoubleSide, roughness: 0.9 }), 0, 0, 0, invoice); const invRoll = mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.23, 16), F(0xfbf8ee), 0, 0, 0, invoice); invRoll.rotation.z = Math.PI / 2;
const calc = new THREE.Group(); S.add(calc); mesh(roundedBox(0.16, 0.24, 0.03, 0.01), F(0x3a3a44), 0, 0, 0, calc); mesh(roundedBox(0.12, 0.05, 0.01, 0.004), F(0xa8d8a0, { glow: 0x5a8a50, glowI: 0.6 }), 0, 0.07, 0.018, calc); for (let i = 0; i < 9; i++) blob(0.016, F(0xe8e0d0), ((i % 3) - 1) * 0.04, -0.01 - Math.floor(i / 3) * 0.04, 0.02, calc, 1, 1, 0.4);
const bonkSign = new THREE.Group(); S.add(bonkSign); plane(0.5, 0.2, signTex('مغلق', { w: 400, h: 160, bg: '#c0302a', fg: '#fff6e6', size: 110, border: '#fff6e6' }), 0, 0, 0.012, bonkSign, true); mesh(roundedBox(0.52, 0.22, 0.02, 0.01), F(0x5a3a22), 0, 0, 0, bonkSign);
const stars = []; for (let i = 0; i < 4; i++) { const s = mesh(new THREE.OctahedronGeometry(0.05), F(0xf8d84a, { glow: 0xf8c83a, glowI: 0.6 }), 0, -300, 0, S); stars.push(s); }

// ---------- STAGE (zone 0) ----------
const stage = zone('stage', 0);
mesh(roundedBox(40, 0.4, 30, 0.1), F(0x8a6a4a), 0, -0.2, -2, stage); // wood floor
for (let i = -12; i <= 12; i++) mesh(roundedBox(0.02, 0.01, 30, 0.004), F(0x6a4a34), i * 0.9, 0.005, -2, stage);
mesh(roundedBox(9, 0.25, 4.2, 0.06), F(0x5a3a5a), 0, 0.12, -1.3, stage); // stage riser
const backdropTex = canvasTex(1024, 512, (g) => { const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#7ec8f0'); gr.addColorStop(0.6, '#f8e2b0'); gr.addColorStop(1, '#f0b860'); g.fillStyle = gr; g.fillRect(0, 0, 1024, 512);
  g.fillStyle = '#ffe680'; g.beginPath(); g.arc(780, 150, 70, 0, 7); g.fill(); g.fillStyle = '#e0a050'; g.beginPath(); g.moveTo(0, 512); for (let x = 0; x <= 1024; x += 64) g.lineTo(x, 380 + Math.sin(x / 120) * 30); g.lineTo(1024, 512); g.fill();
  g.fillStyle = '#c98a3a'; g.beginPath(); g.moveTo(150, 400); g.lineTo(260, 250); g.lineTo(370, 400); g.fill(); g.beginPath(); g.moveTo(330, 410); g.lineTo(410, 300); g.lineTo(490, 410); g.fill(); g.fillStyle = '#fff'; for (const [x, y] of [[200, 90], [520, 120]]) { g.beginPath(); g.ellipse(x, y, 70, 26, 0, 0, 7); g.fill(); } });
const bd = plane(10, 5, backdropTex, 0, 2.6, -3.6, stage); mesh(roundedBox(10.3, 0.2, 0.2, 0.05), F(0x3a2a1e), 0, 5.15, -3.6, stage);
for (const sx of [-1, 1]) { const cur = new THREE.Group(); cur.position.set(sx * 5.4, 0, -3.3); stage.add(cur); for (let i = 0; i < 7; i++) mesh(new THREE.CylinderGeometry(0.16, 0.2, 5.6, 12), F(0xb0202a), sx * i * 0.22, 2.8, Math.sin(i) * 0.08, cur); }
mesh(roundedBox(30, 9, 0.3, 0.05), F(0x3a3444), 0, 4.5, -6, stage); // studio back wall (dark)
// truss + hanging lights
mesh(roundedBox(14, 0.14, 0.14, 0.03), F(0x2a2a30), 0, 6.2, -0.5, stage);
const spots = []; const beams = [];
for (let i = 0; i < 4; i++) { const x = -2.4 + i * 1.6; const lamp = new THREE.Group(); lamp.position.set(x, 6.0, -0.5); stage.add(lamp); mesh(new THREE.CylinderGeometry(0.16, 0.24, 0.42, 16), F(0x1c1c22), 0, 0, 0, lamp); const lens = blob(0.2, new THREE.MeshBasicMaterial({ color: 0x404048 }), 0, -0.21, 0, lamp, 1, 0.2, 1); lens.userData.ink = true; lamp.userData.lens = lens;
  const sp = new THREE.SpotLight(0xfff2d8, 0, 12, 0.32, 0.45, 1.2); sp.position.set(x, 5.8, -0.4); sp.target.position.set(x, 0, -0.9); stage.add(sp); stage.add(sp.target); spots.push(sp);
  const bm = mesh(new THREE.CylinderGeometry(0.15, 0.9, 5.6, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff0c8, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }), x, 3.0, -0.75, stage); bm.userData.ink = true; bm.userData.lamp = lamp; beams.push(bm); }
// film camera on tripod (foreground prop)
const filmCam = new THREE.Group(); stage.add(filmCam); { const M = F(0x2a2a30), M2 = F(0x4a4a54); for (let i = 0; i < 3; i++) { const lg = capsule(0.03, 1.3, M2, filmCam); const a = i * 2.09; lg.position.set(Math.cos(a) * 0.22, 0.62, Math.sin(a) * 0.22); lg.rotation.set(Math.sin(a) * 0.32, 0, -Math.cos(a) * 0.32); }
  mesh(roundedBox(0.5, 0.36, 0.8, 0.05), M, 0, 1.45, 0, filmCam); const ln = mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.34, 20), M2, 0, 1.45, -0.55, filmCam); ln.rotation.x = Math.PI / 2; const gl = blob(0.1, F(0x6ab0e0, { rough: 0.1, glow: 0x204060, glowI: 0.5 }), 0, 1.45, -0.72, filmCam, 1, 1, 0.3);
  for (const z of [-0.2, 0.3]) { const r = mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.07, 24), M, 0, 1.85, z, filmCam); r.rotation.z = Math.PI / 2; filmCam.userData['reel' + z] = r; } blob(0.035, new THREE.MeshBasicMaterial({ color: 0xff3030 }), 0.2, 1.6, 0.3, filmCam).userData.ink = true; }
// director chair
const dChair = new THREE.Group(); stage.add(dChair); { const W2 = F(0x6a4a2a); for (const x of [-0.25, 0.25]) for (const z of [-0.2, 0.2]) { const l = capsule(0.025, 0.85, W2, dChair); l.position.set(x, 0.45, z); l.rotation.x = z > 0 ? 0.25 : -0.25; } mesh(roundedBox(0.56, 0.04, 0.42, 0.01), F(0x2a2a30), 0, 0.62, 0, dChair); const back = mesh(roundedBox(0.56, 0.24, 0.03, 0.01), F(0x2a2a30), 0, 1.05, -0.2, dChair); plane(0.5, 0.18, signTex('المخرج', { w: 400, h: 140, bg: '#2a2a30', fg: '#f2c83a', size: 100, border: null }), 0, 1.05, -0.184, dChair, true); for (const x of [-0.27, 0.27]) mesh(roundedBox(0.03, 0.03, 0.42, 0.01), W2, x, 0.82, 0, dChair); }
// side doors for Napoleon
const doorL = new THREE.Group(), doorR = new THREE.Group(); { const fr = new THREE.Group(); fr.position.set(5.8, 0, 1.2); fr.rotation.y = -Math.PI / 2; stage.add(fr); mesh(roundedBox(2.0, 2.6, 0.2, 0.04), F(0x4a3444), 0, 1.3, -0.05, fr);
  for (const [d, sx] of [[doorL, -1], [doorR, 1]]) { d.position.set(sx * 0.85, 0, 0.08); fr.add(d); mesh(roundedBox(0.84, 2.3, 0.06, 0.02), F(0xb0202a), -sx * 0.42, 1.15, 0, d); blob(0.04, F(0xd6a83f, { rough: 0.3 }), -sx * 0.75, 1.15, 0.05, d); plane(0.6, 0.28, signTex(sx < 0 ? 'استوديو' : '١', { w: 320, h: 150, bg: '#f2c83a', fg: '#3a2414', size: 80, border: '#3a2414' }), -sx * 0.42, 1.8, 0.035, d); } stage.userData.doorFrame = fr; }
// cables, sandbags, boom mic, ladder
{ const r = rng(11); for (let i = 0; i < 5; i++) { const c = capsule(0.025, 3 + r() * 2, F(0x1a1a1e), stage); c.rotation.set(Math.PI / 2, 0, r() * 1.2 - 0.6); c.position.set(-4 + i * 2, 0.03, 2.5 + r()); c.userData.noplant = true; }
  for (const x of [-4.6, 4.3]) for (let i = 0; i < 2; i++) blob(0.18, F(0x8a7a52), x + i * 0.32, 0.12, 2.2, stage, 1.3, 0.7, 1);
  const boom = new THREE.Group(); boom.position.set(-3.6, 0, 1.6); stage.add(boom); const p = capsule(0.025, 2.6, F(0x4a4a54), boom); p.position.y = 1.3; const arm = capsule(0.02, 2.4, F(0x4a4a54), boom); arm.position.set(0.9, 2.7, -0.6); arm.rotation.set(0.5, 0, -1.2); blob(0.12, F(0x8a8a8a, { bump: 2 }), 1.9, 3.0, -1.4, boom, 1, 1, 2.2);
  const lad = new THREE.Group(); lad.position.set(4.4, 0, -2.6); stage.add(lad); for (const x of [-0.25, 0.25]) { const s = capsule(0.03, 3, F(0xb08a52), lad); s.position.set(x, 1.5, 0); s.rotation.x = 0.15; } for (let i = 0; i < 7; i++) mesh(roundedBox(0.5, 0.04, 0.04, 0.01), F(0xb08a52), 0, 0.3 + i * 0.4, -0.04 * i + 0.1, lad); }
// floor light stands (bright studio)
for (const [x, z, ry] of [[-4.8, 1.0, 0.6], [4.8, 1.0, -0.6]]) { const st = new THREE.Group(); st.position.set(x, 0, z); st.rotation.y = ry; stage.add(st); const p = capsule(0.03, 2.2, F(0x2a2a30), st); p.position.y = 1.1; const hd = mesh(roundedBox(0.7, 0.5, 0.2, 0.04), F(0x2a2a30), 0, 2.3, 0, st); const sf = mesh(roundedBox(0.6, 0.4, 0.02, 0.02), new THREE.MeshBasicMaterial({ color: 0xfff6e0 }), 0, 2.3, 0.11, st); sf.userData.ink = true; stage.userData['soft' + x] = sf; }

// ---------- EMU TRAILER (zone 40) ----------
const tr = zone('trailer', 40);
mesh(roundedBox(10, 0.3, 8, 0.05), F(0x9a6a8a), 0, -0.15, 0, tr); // carpet
mesh(roundedBox(10, 4, 0.2, 0.05), F(0xf6d8e4), 0, 2, -2.2, tr); mesh(roundedBox(0.2, 4, 6, 0.05), F(0xf0cce0), -3.2, 2, 0.5, tr); mesh(roundedBox(0.2, 4, 6, 0.05), F(0xf0cce0), 3.4, 2, 0.5, tr);
for (let i = 0; i < 14; i++) mesh(roundedBox(0.03, 3.6, 0.02, 0.01), F(0xe8bcd2), -3 + i * 0.48, 2, -2.09, tr);
// window with blinds + desert outside
const win = new THREE.Group(); win.position.set(1.6, 1.9, -2.08); tr.add(win); mesh(roundedBox(1.4, 1.1, 0.1, 0.04), F(0xffffff), 0, 0, 0, win); plane(1.2, 0.9, canvasTex(256, 192, (g) => { const gr = g.createLinearGradient(0, 0, 0, 192); gr.addColorStop(0, '#8ad0f4'); gr.addColorStop(0.7, '#f8e4b8'); gr.addColorStop(1, '#e8a860'); g.fillStyle = gr; g.fillRect(0, 0, 256, 192); g.fillStyle = '#d8964a'; g.fillRect(0, 150, 256, 42); }), 0, 0, 0.055, win, true);
const blinds = new THREE.Group(); win.add(blinds); for (let i = 0; i < 8; i++) mesh(roundedBox(1.22, 0.06, 0.02, 0.01), F(0xf4f0e6), 0, 0.4 - i * 0.11, 0.08, blinds);
// vanity mirror with bulbs
const van = new THREE.Group(); van.position.set(-1.9, 0, -1.9); tr.add(van); mesh(roundedBox(1.4, 0.8, 0.5, 0.04), F(0xfbf2f6), 0, 0.4, 0, van); mesh(roundedBox(1.1, 1.0, 0.05, 0.03), F(0xc8e0f0, { rough: 0.1 }), 0, 1.45, -0.1, van);
for (let i = 0; i < 10; i++) { const a = i / 10; const b = blob(0.05, new THREE.MeshBasicMaterial({ color: 0xfff4c8 }), i < 5 ? -0.62 : 0.62, 1.0 + (i % 5) * 0.22, -0.06, van); b.userData.ink = true; }
for (let i = 0; i < 4; i++) blob(0.05, F([0xf08ab0, 0x8ad0f0, 0xf8d84a, 0xa8e08a][i]), -0.4 + i * 0.25, 0.86, 0.1, van, 0.8, 1.4, 0.8); // cosmetics
// framed poster callback (the emu war newspaper)
plane(0.9, 1.2, canvasTex(300, 400, (g) => { g.fillStyle = '#f4ecd8'; g.fillRect(0, 0, 300, 400); g.fillStyle = '#2a2018'; g.font = '64px Lalezar'; g.textAlign = 'center'; g.direction = 'rtl'; g.fillText('حرب الإيمو!', 150, 80); g.font = '40px Lalezar'; g.fillText('١٩٣٢', 150, 140); g.fillStyle = '#6a5a4a'; g.beginPath(); g.ellipse(150, 260, 70, 55, 0, 0, 7); g.fill(); g.fillRect(140, 130, 18, 110); g.fillStyle = '#2a2018'; g.fillRect(0, 0, 300, 10); g.fillRect(0, 390, 300, 10); g.fillRect(0, 0, 10, 400); g.fillRect(290, 0, 10, 400); }), -0.2, 2.4, -2.08, tr);
// nest + green emu eggs
const nest = new THREE.Group(); nest.position.set(0.0, 0, -0.4); tr.add(nest); { const st = F(0xd8b060); for (let i = 0; i < 40; i++) { const r = rng(i + 90); const c = capsule(0.025, 0.5, st, nest); const a = r() * 6.28; c.position.set(Math.cos(a) * 0.62, 0.1 + r() * 0.12, Math.sin(a) * 0.5); c.rotation.set(Math.PI / 2 + (r() - 0.5), a, (r() - 0.5)); } }
const eggs = []; for (let i = 0; i < 5; i++) { const e = blob(0.13, F(0x2e5a44, { rough: 0.35 }), Math.cos(i * 1.256) * 0.4, 0.14, Math.sin(i * 1.256) * 0.32 + 0.05, nest, 0.8, 1.05, 0.8); eggs.push(e); }
// star door on the right wall
{ const dr = new THREE.Group(); dr.position.set(3.29, 0, 0.6); dr.rotation.y = -Math.PI / 2; tr.add(dr); mesh(roundedBox(1.0, 2.3, 0.06, 0.02), F(0xfbf2f6), 0, 1.15, 0, dr); const st = mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.03, 5), F(0xf8c83a, { glow: 0x705010, glowI: 0.4 }), 0, 1.75, 0.05, dr); st.rotation.x = Math.PI / 2; }

// ---------- ALLEY (zone 80) ----------
const al = zone('alley', 80);
mesh(roundedBox(14, 0.3, 10, 0.05), F(0x8a8a90), 0, -0.15, 0, al);
const brick = canvasTex(512, 512, (g) => { g.fillStyle = '#c8a08a'; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 512; y += 32) for (let x = -64; x < 512; x += 64) { const o = (y / 32) % 2 ? 32 : 0; g.fillStyle = ['#b8644a', '#c87454', '#a85a44', '#c0684c'][((x + y) / 32 | 0) % 4]; g.fillRect(x + o + 3, y + 3, 58, 26); } });
brick.wrapS = brick.wrapT = THREE.RepeatWrapping; brick.repeat.set(3, 1.4); plane(14, 6, brick, 0, 3, -2.2, al);
{ const d = new THREE.Group(); d.position.set(-1.8, 0, -2.1); al.add(d); mesh(roundedBox(1.1, 2.3, 0.1, 0.03), F(0x4a6a8a), 0, 1.15, 0, d); blob(0.05, F(0xd6a83f), 0.4, 1.1, 0.07, d); const ex = mesh(roundedBox(0.5, 0.2, 0.08, 0.02), new THREE.MeshBasicMaterial({ color: 0x3ad06a }), 0, 2.55, 0.05, d); ex.userData.ink = true;
  plane(0.9, 0.45, signTex('دخول الفنانين', { w: 400, h: 200, bg: '#f4f0e6', fg: '#2a3a4a', size: 70, border: '#2a3a4a' }), 1.4, 1.8, 0.02, d); }
const crate = new THREE.Group(); crate.position.set(0.3, 0, -0.6); al.add(crate); mesh(roundedBox(0.8, 0.45, 0.6, 0.03), F(0x9a7a4a), 0, 0.225, 0, crate); for (const x of [-0.34, 0.34]) mesh(roundedBox(0.06, 0.47, 0.62, 0.01), F(0x7a5a32), x, 0.225, 0, crate);
const bin = new THREE.Group(); bin.position.set(2.0, 0, -1.2); al.add(bin); mesh(new THREE.CylinderGeometry(0.32, 0.28, 0.8, 20), F(0x7a8a8a, { rough: 0.4 }), 0, 0.4, 0, bin); const binLid = mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.05, 20), F(0x6a7a7a, { rough: 0.4 }), 0, 0.83, 0, bin);
for (let i = 0; i < 3; i++) blob(0.15, F(0x2a2a30, { rough: 0.3 }), -3 + i * 0.35, 0.12, -1.5, al, 1, 0.8, 1);
const puddle = mesh(new THREE.CircleGeometry(0.6, 24), F(0x8ab0d0, { rough: 0.05 }), 1.0, 0.005, 0.8, al); puddle.rotation.x = -Math.PI / 2; puddle.scale.set(1.4, 0.7, 1);
const bottles = []; for (let i = 0; i < 4; i++) { const b = bottle.clone(); b.position.set(-0.4 + i * 0.12, 0.12, -0.2 + (i % 2) * 0.1); b.rotation.z = i === 3 ? Math.PI / 2 : 0; al.add(b); }

// ---------- BOOKSHOP (zone 120) ----------
const shop = zone('shop', 120);
mesh(roundedBox(14, 0.3, 10, 0.05), F(0xc8bca8), 0, -0.15, 0, shop); for (let i = -6; i <= 6; i++) mesh(roundedBox(0.03, 0.01, 10, 0.01), F(0xa89c88), i, 0.005, 0, shop);
mesh(roundedBox(6, 4.2, 0.3, 0.05), F(0x2f5a4a), 0, 2.1, -1.8, shop); mesh(roundedBox(14, 6, 0.2, 0.05), F(0xe8dcc0), 0, 3, -2.1, shop);
plane(2.6, 0.7, signTex('مكتبة طانيجوتشي', { w: 900, h: 240, bg: '#f2c83a', fg: '#2a1a10', size: 130, border: '#2a1a10' }), 0, 3.6, -1.62, shop);
const shopWin = new THREE.Group(); shopWin.position.set(1.7, 1.4, -1.62); shop.add(shopWin); mesh(roundedBox(1.4, 1.2, 0.06, 0.02), F(0xd8ecf4, { rough: 0.1 }), 0, 0, 0, shopWin); for (let i = 0; i < 9; i++) { const b = mesh(roundedBox(0.1, 0.3 + (i % 3) * 0.06, 0.2, 0.01), F([0xc0302a, 0x2a6a9a, 0xf2c83a, 0x3a8a4a, 0x8a4a8a][i % 5]), -0.5 + i * 0.12, -0.42, 0.12, shopWin); b.rotation.z = i === 8 ? 0.4 : 0; }
for (let i = 0; i < 5; i++) mesh(roundedBox(0.3, 0.06, 0.22, 0.01), F([0xc0302a, 0x2a6a9a, 0xf2c83a][i % 3]), -0.3 + (i % 2) * 0.05, -0.0 + i * 0.065 - 0.1, 0.12, shopWin);
const doorway = mesh(roundedBox(1.5, 2.4, 0.05, 0.02), F(0x2a2018), -0.9, 1.2, -1.63, shop); // dark interior behind shutter
const shutter = new THREE.Group(); shutter.position.set(-0.9, 0, -1.55); shop.add(shutter); for (let i = 0; i < 22; i++) mesh(roundedBox(1.6, 0.1, 0.05, 0.02), F(i % 2 ? 0xa8b0b8 : 0x98a0a8, { rough: 0.45 }), 0, 0.05 + i * 0.105, 0, shutter); mesh(roundedBox(1.62, 0.06, 0.08, 0.02), F(0x5a6068), 0, 0.02, 0.01, shutter);
mesh(roundedBox(1.8, 0.35, 0.4, 0.06), F(0x6a7078), -0.9, 2.55, -1.5, shop); // shutter box
const hangSign = new THREE.Group(); hangSign.position.set(-0.9, 2.2, -1.48); shop.add(hangSign); { const s = bonkSign.clone(); s.position.set(0, -0.35, 0); hangSign.add(s); for (const x of [-0.2, 0.2]) { const c = capsule(0.006, 0.3, F(0x3a3a3a), hangSign); c.position.set(x, -0.12, 0); } }
for (const x of [-3.2, 3.2]) { const p = new THREE.Group(); p.position.set(x, 0, -1.2); shop.add(p); mesh(new THREE.CylinderGeometry(0.28, 0.22, 0.5, 16), F(0xc87a4a), 0, 0.25, 0, p); blob(0.38, F(0x4a8a42), 0, 0.75, 0, p, 1, 1.1, 1); }
const bench = new THREE.Group(); bench.position.set(2.6, 0, 0.2); shop.add(bench); for (let i = 0; i < 4; i++) mesh(roundedBox(0.4, 0.4 + (i % 2) * 0.1, 0.3, 0.02), F([0x2a6a9a, 0xc0302a, 0xf2c83a, 0x3a8a4a][i]), 0, 0.2 + i * 0.03, 0, bench).position.y = 0.06 + i * 0.13;

// ---------- DRESSING ROOM (zone 160) ----------
const dr = zone('dress', 160);
mesh(roundedBox(10, 0.3, 8, 0.05), F(0x6a4a5a), 0, -0.15, 0, dr);
const wallp = canvasTex(256, 256, (g) => { g.fillStyle = '#f8e4d0'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#f0ccb4'; for (let x = 0; x < 256; x += 32) g.fillRect(x, 0, 12, 256); }); wallp.wrapS = wallp.wrapT = THREE.RepeatWrapping; wallp.repeat.set(4, 2); plane(10, 4.5, wallp, 0, 2.25, -2.0, dr);
const mir = new THREE.Group(); mir.position.set(0, 0, -1.85); dr.add(mir); mesh(roundedBox(2.4, 0.85, 0.5, 0.04), F(0xf6efe6), 0, 0.42, 0.1, mir); mesh(roundedBox(1.9, 1.2, 0.05, 0.03), F(0xd0e4f0, { rough: 0.08 }), 0, 1.6, -0.05, mir); mesh(roundedBox(2.1, 1.4, 0.04, 0.03), F(0x3a2a2a), 0, 1.6, -0.08, mir);
for (let i = 0; i < 14; i++) { const top = i < 7; const b = blob(0.055, new THREE.MeshBasicMaterial({ color: 0xfff0c0 }), top ? -0.9 + i * 0.3 : (i < 11 ? -1.02 : 1.02), top ? 2.3 : 0.95 + ((i - 7) % 4) * 0.3, 0.0, mir); b.userData.ink = true; }
// cake stand (his identity) + pastries on counter
{ const cs = new THREE.Group(); cs.position.set(0.75, 0.86, 0.15); mir.add(cs); mesh(new THREE.CylinderGeometry(0.03, 0.08, 0.14, 12), F(0xf4f0e6), 0, 0.07, 0, cs); mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.02, 24), F(0xf4f0e6), 0, 0.15, 0, cs); mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.14, 24), F(0xf4b8c8), 0, 0.23, 0, cs); blob(0.04, F(0xc0302a), 0, 0.34, 0, cs); for (let i = 0; i < 8; i++) blob(0.025, F(0xfbfaf6), Math.cos(i * 0.785) * 0.14, 0.3, Math.sin(i * 0.785) * 0.14, cs); }
for (let i = 0; i < 3; i++) blob(0.06, F([0xd89a4a, 0xe8b860, 0xc88a3a][i]), -0.7 + i * 0.16, 0.9, 0.2, mir, 1.4, 0.7, 1); // croissants
const bChair = new THREE.Group(); bChair.position.set(-0.2, 0, 0.0); dr.add(bChair); { mesh(new THREE.CylinderGeometry(0.06, 0.3, 0.3, 16), F(0xb8b8c0, { rough: 0.3 }), 0, 0.15, 0, bChair); mesh(roundedBox(0.6, 0.12, 0.55, 0.05), F(0xc0302a), 0, 0.5, 0, bChair); mesh(roundedBox(0.6, 0.7, 0.12, 0.05), F(0xc0302a), 0, 0.9, -0.24, bChair); for (const x of [-0.33, 0.33]) mesh(roundedBox(0.08, 0.06, 0.5, 0.02), F(0xb8b8c0, { rough: 0.3 }), x, 0.72, 0.0, bChair); }
const rack = new THREE.Group(); rack.position.set(2.6, 0, -1.2); dr.add(rack); { mesh(roundedBox(1.6, 0.04, 0.04, 0.01), F(0x8a8a90), 0, 1.8, 0, rack); for (const x of [-0.8, 0.8]) { const p = capsule(0.02, 1.8, F(0x8a8a90), rack); p.position.set(x, 0.9, 0); } for (let i = 0; i < 5; i++) mesh(roundedBox(0.08, 0.9, 0.5, 0.03), F([0xf6f2ea, 0x2a2a44, 0xc0302a, 0xf6f2ea, 0x1f2f6a][i]), -0.6 + i * 0.3, 1.32, 0, rack); }

// ================= INKIFY / POST (from v3) =================
