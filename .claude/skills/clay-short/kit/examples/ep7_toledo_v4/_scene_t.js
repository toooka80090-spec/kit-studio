
// ================= «حرب توليدو» — characters, props, sets =================
const sash = (p, col) => { const s = blob(0.1, F(col), 0, 0.6, 0.02, p.g, 1.75, 0.28, 1.45); s.rotation.z = 0.6; return s; };
const strawHat = (p) => { const h = new THREE.Group(); h.position.set(0, 0.17, -0.01); p.head.add(h); mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.02, 24), F(0xf0d070), 0, 0, 0, h); mesh(new THREE.CylinderGeometry(0.15, 0.17, 0.14, 20), F(0xf0d070), 0, 0.07, 0, h); mesh(new THREE.CylinderGeometry(0.172, 0.172, 0.035, 20), F(0xc0302a), 0, 0.03, 0, h); return h; };
const helmetLamp = (p) => { const h = new THREE.Group(); h.position.set(0, 0.16, -0.01); p.head.add(h); blob(0.21, F(0xf0c030), 0, 0.03, 0, h, 1.05, 0.6, 1.05); const br = mesh(new THREE.TorusGeometry(0.21, 0.025, 6, 24), F(0xf0c030), 0, -0.02, 0, h); br.rotation.x = Math.PI / 2; const l = blob(0.045, new THREE.MeshBasicMaterial({ color: 0xfff4b0 }), 0, 0.06, 0.2, h); l.userData.ink = true; return h; };
const badge = (p) => { const b = mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.012, 5), F(0xf0c040, { rough: 0.25 }), -0.07, 0.66, 0.15, p.g); b.rotation.x = Math.PI / 2; };
const numTag = (txt, col) => { const g = new THREE.Group(); S.add(g); const T2 = canvasTex(256, 128, (c) => { c.fillStyle = col; c.fillRect(0, 0, 256, 128); c.strokeStyle = '#fff'; c.lineWidth = 10; c.strokeRect(5, 5, 246, 118); c.fillStyle = '#fff'; c.font = '86px Lalezar'; c.textAlign = 'center'; c.direction = 'rtl'; c.fillText(txt, 128, 98); }); plane(0.5, 0.25, T2, 0, 0, 0, g, true); return g; };

// ---------- characters ----------
const OHG = person({ shirt: 0x8a1e2a, pants: 0x2a2a30, skin: 0xf0c4a4, hair: 0x6a6a6a, hat: 'tophat', mustache: true }); catchlights(OHG); S.add(OHG.g);
const MIG = person({ shirt: 0x1f4f9a, pants: 0xf2eee4, skin: 0xf4cbb0, hair: 0x2a1e16 }); catchlights(MIG); S.add(MIG.g); // the "boy governor"
const MICH = [0, 1, 2, 3, 4, 5].map((i) => { const p = person({ shirt: [0x2a5aa8, 0x1f4f9a, 0x2a5aa8, 0x3a6ab8, 0x1f4f9a, 0x2a5aa8][i], pants: 0xf2eee4, skin: [0xf0c4a4, 0xe8b890, 0xf0c0a0, 0xe0a878, 0xf4cbb0, 0xe8c0a0][i], hair: [0x5a3a22, 0x2a1e16, 0x8a6a3a, 0x2a1e16, 0x6a4a2a, 0x3a2a1e][i], hat: 'kepi', hatColor: 0x1f3f7a, mustache: i % 2 === 0 }); catchlights(p); sash(p, 0xf0c030); p.gun = rifle(null); S.add(p.gun); S.add(p.g); return p; });
const OHIO = [0, 1, 2, 3].map((i) => { const p = person({ shirt: [0xc0302a, 0xa8262a, 0xc0302a, 0xb82a2a][i], pants: 0x2a2a30, skin: [0xf0c4a4, 0xe8b890, 0xe0a878, 0xf0c0a0][i], hair: [0x2a1e16, 0x5a3a22, 0x3a2a1e, 0x8a6a3a][i], hat: 'kepi', hatColor: 0x7a1e22, mustache: i % 2 === 1 }); catchlights(p); sash(p, 0xf6f2ea); p.gun = rifle(null); S.add(p.gun); S.add(p.g); return p; });
const JUDGES = [0, 1, 2].map((i) => { const p = person({ shirt: 0x1a1a22, pants: 0x1a1a22, skin: [0xf0c4a4, 0xe8c0a0, 0xe0b090][i], hair: 0xcfcfcf, hat: 'tophat', mustache: i !== 1, glasses: i === 1 }); catchlights(p); S.add(p.g); return p; });
const SHERIFF = person({ shirt: 0x3a6a4a, pants: 0x2a2a30, skin: 0xf0c4a4, hair: 0x2a1e16, mustache: true, hat: 'field', hatColor: 0xa88a5a }); catchlights(SHERIFF); badge(SHERIFF); S.add(SHERIFF.g);
const TWO = person({ shirt: 0xd8483a, pants: 0x3a5a9a, skin: 0xf0c0a0, hair: 0xc8a050 }); catchlights(TWO); strawHat(TWO); S.add(TWO.g);
const ONE = person({ shirt: 0x3a9a5a, pants: 0x3a5a9a, skin: 0xf0c0a0, hair: 0xc8a050 }); catchlights(ONE); strawHat(ONE); S.add(ONE.g);
const CONG = person({ shirt: 0x1a1a22, pants: 0x1a1a22, skin: 0xf0c4a4, hair: 0xe8e4dc, hat: 'tophat', beard: true, beardColor: 0xe8e4dc }); catchlights(CONG); S.add(CONG.g);
const MINERS = [0, 1].map((i) => { const p = person({ shirt: [0x3a6ab8, 0x8a4ab0][i], pants: 0x3a3a44, skin: [0xf4cbb0, 0xe8b890][i], hair: 0x2a1e16, mustache: i === 0 }); catchlights(p); helmetLamp(p); S.add(p.g); return p; });
const PEOPLE = [OHG, MIG, ...MICH, ...OHIO, ...JUDGES, SHERIFF, TWO, ONE, CONG, ...MINERS];

// ---------- props ----------
const knife = new THREE.Group(); S.add(knife); mesh(roundedBox(0.02, 0.07, 0.012, 0.005), F(0xe0e6ee, { rough: 0.15 }), 0, 0.04, 0, knife); capsule(0.012, 0.05, F(0x8a4a2a), knife).position.y = -0.02;
const tagTwo = numTag('اتنين', '#d8483a'), tagOne = numTag('واحد', '#3a9a5a');
const qmark = new THREE.Group(); S.add(qmark); { const T2 = canvasTex(128, 128, (g) => { g.fillStyle = '#ffd83a'; g.font = '110px Lalezar'; g.textAlign = 'center'; g.fillText('؟', 64, 110); }); const m = plane(0.4, 0.4, T2, 0, 0, 0, qmark, true); m.material.transparent = true; m.userData.ink = true; }
const sparkle = []; for (let i = 0; i < 8; i++) { const s = mesh(new THREE.OctahedronGeometry(0.03), new THREE.MeshBasicMaterial({ color: 0xfff2a0 }), 0, -300, 0, S); s.userData.ink = true; sparkle.push(s); }
const starsP = []; for (let i = 0; i < 4; i++) { const s = mesh(new THREE.OctahedronGeometry(0.04), F(0xf8d84a, { glow: 0xf8c83a, glowI: 0.6 }), 0, -300, 0, S); starsP.push(s); }
const drum = new THREE.Group(); S.add(drum); mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.18, 20), F(0xc0302a), 0, 0, 0, drum); mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.02, 20), F(0xf6f2ea), 0, 0.09, 0, drum);
const candle = new THREE.Group(); S.add(candle); mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.16, 12), F(0xfbf4e4), 0, 0.08, 0, candle); const flame = blob(0.025, new THREE.MeshBasicMaterial({ color: 0xffd27a }), 0, 0.2, 0, candle, 0.8, 1.6, 0.8); flame.userData.ink = true; const candleL = new THREE.PointLight(0xffc880, 0, 5, 1.6); candle.add(candleL); candleL.position.y = 0.3;
const docP = mesh(new THREE.PlaneGeometry(0.3, 0.4), new THREE.MeshStandardMaterial({ color: 0xfbf6ea, side: THREE.DoubleSide }), 0, -300, 0, S);
const sign = new THREE.Group(); S.add(sign); { capsule(0.02, 0.55, F(0xc8a060), sign).position.y = -0.25; mesh(roundedBox(0.5, 0.22, 0.02, 0.01), F(0xf6f2ea), 0, 0.12, 0, sign); plane(0.46, 0.18, signTex('توليدو', { w: 400, h: 160, bg: '#f6f2ea', fg: '#c0302a', size: 100, border: '#c0302a' }), 0, 0.12, 0.022, sign, true); }
const nugget = new THREE.Group(); S.add(nugget); { const Cu = F(0xe8823a, { rough: 0.3, glow: 0x7a3a10, glowI: 0.5 }); blob(0.22, Cu, 0, 0, 0, nugget, 1.2, 0.9, 1); blob(0.12, Cu, 0.18, 0.1, 0.05, nugget); blob(0.1, F(0x8a8e9a, { rough: 0.3 }), -0.16, -0.05, 0.08, nugget); }
const ores = []; for (let i = 0; i < 9; i++) { const o = blob(0.12, F(i % 3 ? 0xe8823a : 0x9aa0ae, { rough: 0.3, glow: i % 3 ? 0x7a3a10 : 0x202430, glowI: 0.5 }), 0, -300, 0, S, 1.2, 0.8, 1); ores.push(o); }
const pick = () => { const g = new THREE.Group(); S.add(g); capsule(0.018, 0.55, F(0xc8a060), g).position.y = 0.0; const hd = mesh(new THREE.TorusGeometry(0.16, 0.022, 6, 16, Math.PI), F(0x8a8e9a, { rough: 0.3 }), 0, 0.3, 0, g); return g; };
const picks = [pick(), pick()];
// newspaper
const paperC = document.createElement('canvas'); paperC.width = 512; paperC.height = 660; const paperTex = new THREE.CanvasTexture(paperC); paperTex.colorSpace = THREE.SRGBColorSpace;
{ const g = paperC.getContext('2d'); g.fillStyle = '#f4ecd8'; g.fillRect(0, 0, 512, 660); g.fillStyle = '#2a2420'; g.font = '46px Lalezar'; g.textAlign = 'center'; g.direction = 'rtl'; g.fillText('جرنال ديترويت - ١٨٣٦', 256, 60); g.fillRect(20, 80, 472, 6); g.fillStyle = '#c0302a'; g.font = '150px Lalezar'; g.fillText('خرابة!', 256, 250); g.fillStyle = '#cfe0ea'; g.fillRect(40, 290, 432, 220); g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(40, 510); for (let x = 40; x <= 472; x += 36) g.lineTo(x, 440 + Math.sin(x / 40) * 18); g.lineTo(472, 510); g.fill(); g.fillStyle = '#4a6a5a'; for (let i = 0; i < 6; i++) { const x = 80 + i * 70; g.beginPath(); g.moveTo(x, 460); g.lineTo(x + 20, 400); g.lineTo(x + 40, 460); g.fill(); } g.fillStyle = '#8a7a6a'; for (let y = 540; y < 640; y += 22) g.fillRect(40, y, 432, 7); paperTex.needsUpdate = true; }
const newspaper = new THREE.Group(); S.add(newspaper); plane(1.0, 1.29, paperTex, 0, 0, 0, newspaper, true);
// the map (two states + Toledo strip)
const mapC = document.createElement('canvas'); mapC.width = 640; mapC.height = 640; const mapTex = new THREE.CanvasTexture(mapC); mapTex.colorSpace = THREE.SRGBColorSpace;
let _mapS = ''; function drawMap(stripOhio, up, wrong) { const key = `${stripOhio.toFixed(2)}|${up.toFixed(2)}|${wrong.toFixed(2)}`; if (key === _mapS) return; _mapS = key; const g = mapC.getContext('2d');
  g.fillStyle = '#f2e8cc'; g.fillRect(0, 0, 640, 640); g.fillStyle = '#9fd0e8'; g.fillRect(0, 0, 640, 120); g.beginPath(); g.ellipse(430, 230, 90, 40, 0.3, 0, 7); g.fill(); // lakes
  g.fillStyle = '#5a8ad8'; g.fillRect(140, 170, 300, 170); // Michigan (lower)
  if (up > 0) { g.globalAlpha = up; g.fillStyle = '#5a8ad8'; g.beginPath(); g.moveTo(60, 120); g.lineTo(360, 90); g.lineTo(400, 140); g.lineTo(80, 160); g.fill(); g.globalAlpha = 1; } // Upper Peninsula
  g.fillStyle = '#e8605a'; g.fillRect(140, 380, 330, 210); // Ohio
  const sc = stripOhio; g.fillStyle = `rgb(${Math.round(90 + (232 - 90) * sc)},${Math.round(138 + (96 - 138) * sc)},${Math.round(216 + (90 - 216) * sc)})`; g.fillRect(140, 340, 330, 40); // Toledo strip
  g.fillStyle = '#ffd83a'; g.beginPath(); g.arc(400, 360, 13, 0, 7); g.fill(); g.strokeStyle = '#2a2420'; g.lineWidth = 3; g.stroke();
  g.fillStyle = '#2a2420'; g.font = '40px Lalezar'; g.textAlign = 'center'; g.direction = 'rtl'; g.fillText('ميشيجان', 290, 270); g.fillText('أوهايو', 300, 500); g.font = '30px Lalezar'; g.fillText('توليدو', 400, 335);
  if (wrong > 0) { g.globalAlpha = wrong; g.setLineDash([16, 12]); g.strokeStyle = '#c0302a'; g.lineWidth = 7; g.beginPath(); g.moveTo(120, 395); g.lineTo(500, 330); g.stroke(); g.setLineDash([]); g.lineWidth = 10; g.beginPath(); g.moveTo(515, 300); g.lineTo(565, 350); g.moveTo(565, 300); g.lineTo(515, 350); g.stroke(); g.globalAlpha = 1; }
  mapTex.needsUpdate = true; }
drawMap(0, 0, 0);
const mapBoard = new THREE.Group(); S.add(mapBoard); mesh(roundedBox(1.5, 1.5, 0.05, 0.02), F(0x8a5a3a), 0, 0, 0, mapBoard); plane(1.4, 1.4, mapTex, 0, 0, 0.04, mapBoard, true);
const PROPS = [knife, tagTwo, tagOne, qmark, drum, candle, docP, sign, nugget, newspaper, mapBoard, ...picks, ...sparkle, ...starsP, ...ores, ...MICH.map((p) => p.gun), ...OHIO.map((p) => p.gun)];

// ---------- FIELD with Toledo (zone 0) ----------
const fld = zone('field', 0);
mesh(roundedBox(80, 0.3, 60, 0.02), F(0x7cc86a), 0, -0.165, -10, fld);
mesh(roundedBox(1.4, 0.02, 40, 0.005), F(0xe6c88a), 0, 0.0, -6, fld); // the disputed strip (dirt road)
for (let i = 0; i < 14; i++) mesh(roundedBox(0.06, 0.5, 0.06, 0.01), F(0xf6f2ea), 0.8, 0.25, 3 - i * 1.2, fld); mesh(roundedBox(0.04, 0.04, 16, 0.01), F(0xf6f2ea), 0.8, 0.42, -4.8, fld);
const houseCols = [0xf0c040, 0x6ab0e0, 0xf08a8a, 0x8ad0a0, 0xf6f2ea, 0xc8a0e8];
for (let i = 0; i < 8; i++) { const r = rng(i + 7); const h = new THREE.Group(); h.position.set(-6 + i * 1.7, 0, -9 - r() * 2); fld.add(h); const hh = 1.2 + r() * 0.8; mesh(roundedBox(1.3, hh, 1.1, 0.03), F(houseCols[i % 6]), 0, hh / 2, 0, h); const rf = mesh(new THREE.ConeGeometry(1.0, 0.7, 4), F([0xc0302a, 0x3a5a9a, 0x5a5a66][i % 3]), 0, hh + 0.35, 0, h); rf.rotation.y = Math.PI / 4; mesh(roundedBox(0.3, 0.5, 0.02, 0.01), F(0x6a4a3a), 0, 0.25, 0.56, h); const wn = mesh(roundedBox(0.3, 0.3, 0.02, 0.01), new THREE.MeshBasicMaterial({ color: 0xbfe6ff }), 0.35, hh * 0.65, 0.56, h); wn.userData.ink = true; }
{ const r = rng(3); for (let i = 0; i < 16; i++) { const tr = new THREE.Group(); tr.position.set((r() - 0.5) * 40, 0, -14 - r() * 10); fld.add(tr); mesh(new THREE.CylinderGeometry(0.12, 0.18, 1.6, 10), F(0x8a6a4a), 0, 0.8, 0, tr); blob(1.1, F([0x4a9a4a, 0x5aaa52, 0x3f8a40][i % 3]), 0, 2.1, 0, tr, 1, 1.1, 1); } }
const fSky = canvasTex(8, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#6cc4ff'); gr.addColorStop(1, '#e8f6ff'); g.fillStyle = gr; g.fillRect(0, 0, 8, 256); }); { const m = mesh(new THREE.PlaneGeometry(200, 60), new THREE.MeshBasicMaterial({ map: fSky }), 0, 22, -50, fld); m.userData.ink = true; }
for (let i = 0; i < 5; i++) { const r = rng(i + 30); const c = new THREE.Group(); c.position.set((r() - 0.5) * 40, 9 + r() * 5, -40); fld.add(c); for (let j = 0; j < 4; j++) { const b = blob(1.3 + r(), new THREE.MeshBasicMaterial({ color: 0xffffff }), (j - 1.5) * 1.5, r() * 0.5, 0, c, 1.3, 0.7, 0.6); b.userData.ink = true; } }
// map table (in the field, governors' tent-less meeting)
const mtable = new THREE.Group(); mtable.position.set(14, 0, 0); fld.add(mtable); mesh(roundedBox(1.6, 0.06, 1.0, 0.02), F(0xb06a3a), 0, 0.8, 0, mtable); for (const [x, z] of [[-0.7, -0.42], [0.7, -0.42], [-0.7, 0.42], [0.7, 0.42]]) mesh(roundedBox(0.06, 0.8, 0.06, 0.02), F(0x8a4a2a), x, 0.4, z, mtable);

// ---------- TAVERN at night (zone 60) ----------
const tav = zone('tavern', 60);
mesh(roundedBox(10, 0.3, 8, 0.02), F(0x6a5a8a), 0, -0.165, 0, tav);
const tWall = canvasTex(256, 256, (g) => { g.fillStyle = '#3a4a7a'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#34446e'; for (let x = 0; x < 256; x += 32) g.fillRect(x, 0, 4, 256); }); tWall.wrapS = tWall.wrapT = THREE.RepeatWrapping; tWall.repeat.set(4, 2); plane(10, 4.5, tWall, 0, 2.25, -2.2, tav);
{ const w2 = new THREE.Group(); w2.position.set(-1.8, 2.0, -2.15); tav.add(w2); mesh(roundedBox(1.0, 1.1, 0.08, 0.03), F(0x2a3050), 0, 0, 0, w2); const gl = mesh(roundedBox(0.85, 0.95, 0.04, 0.02), new THREE.MeshBasicMaterial({ color: 0x1a2048 }), 0, 0, 0.04, w2); gl.userData.ink = true; const moon = blob(0.12, new THREE.MeshBasicMaterial({ color: 0xfff6c8 }), 0.2, 0.2, 0.08, w2, 1, 1, 0.3); moon.userData.ink = true; }
const tDoor = new THREE.Group(); tDoor.position.set(2.4, 0, -2.12); tav.add(tDoor); mesh(roundedBox(1.0, 2.2, 0.06, 0.02), F(0xb0603a), 0.5, 1.1, 0, tDoor); blob(0.04, F(0xf0c040), 0.88, 1.1, 0.05, tDoor);
const ttable = new THREE.Group(); ttable.position.set(0, 0, -0.6); tav.add(ttable); mesh(roundedBox(1.8, 0.06, 0.9, 0.02), F(0xc8783a), 0, 0.8, 0, ttable); for (const [x, z] of [[-0.8, -0.38], [0.8, -0.38], [-0.8, 0.38], [0.8, 0.38]]) mesh(roundedBox(0.06, 0.8, 0.06, 0.02), F(0x9a5a2a), x, 0.4, z, ttable);
for (let i = 0; i < 3; i++) { const b = blob(0.09, F(0x5a8a4a, { rough: 0.2 }), -0.6 + i * 0.12, 0.92, -0.85, tav, 0.7, 1.4, 0.7); }

// ---------- CAPITOL (zone 100) ----------
const cap = zone('capitol', 100);
mesh(roundedBox(14, 0.3, 10, 0.02), F(0xf2ece0), 0, -0.165, 0, cap); mesh(roundedBox(2.4, 0.02, 9, 0.005), F(0x2a5aa8), 0, 0.0, 0, cap);
plane(14, 7, canvasTex(256, 256, (g) => { g.fillStyle = '#f6efe2'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#ece2cc'; g.fillRect(0, 180, 256, 76); }), 0, 3.5, -3.2, cap);
for (let i = 0; i < 6; i++) { const c = new THREE.Group(); c.position.set(-4.5 + i * 1.8, 0, -2.9); cap.add(c); mesh(new THREE.CylinderGeometry(0.22, 0.25, 4.2, 18), F(0xffffff), 0, 2.1, 0, c); mesh(roundedBox(0.6, 0.18, 0.6, 0.03), F(0xf0e6d0), 0, 4.25, 0, c); mesh(roundedBox(0.6, 0.18, 0.6, 0.03), F(0xf0e6d0), 0, 0.09, 0, c); }
const podium = new THREE.Group(); podium.position.set(-0.9, 0, -0.6); cap.add(podium); mesh(roundedBox(0.6, 0.7, 0.45, 0.03), F(0x2a5aa8), 0, 0.35, 0, podium); mesh(roundedBox(0.7, 0.05, 0.55, 0.02), F(0xf0c040), 0, 0.72, 0, podium); blob(0.08, F(0xf0c040), 0, 0.42, 0.24, podium, 1, 1, 0.3);
const easel = new THREE.Group(); easel.position.set(0.9, 0, -0.8); cap.add(easel); for (const sx of [-1, 1]) { const l = capsule(0.025, 1.7, F(0xc8a060), easel); l.position.set(sx * 0.45, 0.85, 0); l.rotation.z = sx * 0.12; }
// flags (stars & stripes simplified, no text)
for (const x of [-5.6, 5.6]) { const f = new THREE.Group(); f.position.set(x, 0, -2.6); cap.add(f); capsule(0.025, 2.6, F(0xf0c040), f).position.y = 1.3; const ft = canvasTex(96, 64, (g) => { for (let i = 0; i < 7; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#c0302a'; g.fillRect(0, i * 9.2, 96, 9.2); } g.fillStyle = '#2a4a9a'; g.fillRect(0, 0, 40, 32); }); const fl = plane(0.9, 0.6, ft, 0.47, 2.3, 0, f, true); fl.material.side = THREE.DoubleSide; }

// ---------- MINE in the snowy north (zone 140) ----------
const mine = zone('mine', 140);
mesh(roundedBox(30, 0.3, 30, 0.02), F(0xeef4fa), 0, -0.165, 0, mine);
{ const r = rng(9); for (let i = 0; i < 14; i++) { const tr = new THREE.Group(); tr.position.set((r() - 0.5) * 16, 0, -4 - r() * 6); mine.add(tr); mesh(new THREE.CylinderGeometry(0.1, 0.14, 0.6, 8), F(0x6a4a3a), 0, 0.3, 0, tr); for (let k = 0; k < 3; k++) mesh(new THREE.ConeGeometry(0.75 - k * 0.18, 0.9, 10), F(k ? 0x3f8a6a : 0x2f7a5a), 0, 0.9 + k * 0.5, 0, tr); blob(0.4, F(0xffffff), 0, 2.3, 0, tr, 1, 0.3, 1); } }
const rock = new THREE.Group(); rock.position.set(0, 0, -1.6); mine.add(rock); { const R = F(0x6a6aa8); for (let i = 0; i < 9; i++) { const r = rng(i + 70); blob(0.9 + r() * 0.5, R, -2.4 + i * 0.6, 0.6 + r() * 1.4, -0.4 - r() * 0.6, rock, 1, 1.2, 0.8); } const cave = blob(0.85, new THREE.MeshBasicMaterial({ color: 0x1a1a2e }), 0, 0.8, 0.25, rock, 1.0, 1.1, 0.2); cave.userData.ink = true;
  for (let i = 0; i < 7; i++) { const r = rng(i + 90); const o = blob(0.1 + r() * 0.06, F(i % 3 ? 0xe8823a : 0x9aa0ae, { rough: 0.3, glow: i % 3 ? 0x7a3a10 : 0x202430, glowI: 0.6 }), -1.8 + r() * 3.6, 0.4 + r() * 1.8, 0.35, rock, 1.2, 0.8, 0.6); } }
const cart = new THREE.Group(); cart.position.set(1.6, 0, 0.1); mine.add(cart); mesh(roundedBox(0.8, 0.45, 0.5, 0.04), F(0x5a6a8a), 0, 0.4, 0, cart); for (const [x, z] of [[-0.28, -0.26], [0.28, -0.26], [-0.28, 0.26], [0.28, 0.26]]) { const w = mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.05, 14), F(0x2a2a30), x, 0.12, z, cart); w.rotation.x = Math.PI / 2; } for (let i = 0; i < 5; i++) blob(0.1, F(0xe8823a, { rough: 0.3, glow: 0x7a3a10, glowI: 0.5 }), -0.25 + i * 0.12, 0.65, 0, cart, 1.2, 0.8, 1);
