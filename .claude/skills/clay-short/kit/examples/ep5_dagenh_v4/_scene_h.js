
// ================= «يوم H في السويد» — characters, props, sets =================
// ---------- 60s cars (driver inside) ----------
const CARCOL = [0xf2c440, 0x6ab0e0, 0xf08a8a, 0x8ad0a0, 0xf6f2ea, 0xc8a0e8, 0xf09a50, 0x5a8ad8];
function makeCar(col, driverSkin = 0xf0c4a4, hair = 0xc8a050) {
  const g = new THREE.Group(); S.add(g); const B = F(col); const body = new THREE.Group(); g.add(body);
  mesh(roundedBox(1.9, 0.42, 0.92, 0.06), B, 0, 0.42, 0, body); mesh(roundedBox(1.04, 0.05, 0.86, 0.02), B, -0.12, 1.04, 0, body); for (const [px, pz] of [[0.36, -0.4], [0.36, 0.4], [-0.6, -0.4], [-0.6, 0.4]]) mesh(roundedBox(0.06, 0.4, 0.05, 0.015), B, px, 0.83, pz, body); // open cab: roof + pillars
  const glass = new THREE.MeshStandardMaterial({ color: 0xcfeeff, roughness: 0.05, transparent: true, opacity: 0.18, depthWrite: false });
  for (const sz of [-1, 1]) { const w = mesh(new THREE.PlaneGeometry(0.86, 0.3), glass, -0.12, 0.84, sz * 0.43, body); w.userData.ink = true; if (sz < 0) w.rotation.y = Math.PI; }
  const ws = mesh(new THREE.PlaneGeometry(0.76, 0.32), glass, 0.39, 0.82, 0, body); ws.rotation.y = Math.PI / 2; ws.userData.ink = true;
  for (const [x, z] of [[-0.6, -0.47], [0.6, -0.47], [-0.6, 0.47], [0.6, 0.47]]) { const w = mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.14, 18), F(0x2a2a30), x, 0.19, z, body); w.rotation.x = Math.PI / 2; mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.15, 12), F(0xe0e4ea, { rough: 0.3 }), x, 0.19, z, body).rotation.x = Math.PI / 2; }
  for (const sz of [-1, 1]) { const hl = blob(0.07, new THREE.MeshBasicMaterial({ color: 0xfff6c8 }), 0.95, 0.46, sz * 0.3, body, 0.5, 1, 1); hl.userData.ink = true; }
  mesh(roundedBox(0.08, 0.12, 0.94, 0.02), F(0xe0e4ea, { rough: 0.3 }), 0.97, 0.3, 0, body); mesh(roundedBox(0.08, 0.12, 0.94, 0.02), F(0xe0e4ea, { rough: 0.3 }), -0.97, 0.3, 0, body);
  // driver: head + shoulders seen through the glass
  const drv = new THREE.Group(); drv.position.set(-0.05, 0.62, 0.18); body.add(drv); capsule(0.13, 0.12, F(CARCOL[(CARCOL.indexOf(col) + 3) % 8]), drv).position.y = 0.05; const hd = new THREE.Group(); hd.position.y = 0.33; drv.add(hd);
  blob(0.15, F(driverSkin), 0, 0, 0, hd); blob(0.155, F(hair), 0, 0.06, -0.02, hd, 1, 0.7, 1); const eyes = []; for (const sx of [-1, 1]) { blob(0.035, F(0xf6f1e6), 0.13, 0.03, sx * 0.05, hd, 0.6, 1.1, 1); eyes.push(blob(0.02, F(0x15100c), 0.15, 0.03, sx * 0.05, hd, 0.6, 1.2, 1)); }
  const mouth = blob(0.03, F(0x5a1e1a), 0.14, -0.06, 0, hd, 0.5, 0.45, 1.2); blob(0.025, F(0xe08a7a), 0.13, -0.02, 0.09, hd, 0.4, 0.8, 1.2); blob(0.025, F(0xe08a7a), 0.13, -0.02, -0.09, hd, 0.4, 0.8, 1.2);
  const wheel = mesh(new THREE.TorusGeometry(0.1, 0.015, 6, 18), F(0x2a2a30), 0.22, 0.55, 0.18, body); wheel.rotation.y = Math.PI / 2;
  const arms = [-1, 1].map((sz) => { const a = capsule(0.035, 0.2, F(CARCOL[(CARCOL.indexOf(col) + 3) % 8]), drv); a.position.set(0.13, 0.12, sz * 0.09); a.rotation.z = Math.PI / 2 - 0.3; return a; });
  return { g, body, drv, hd, eyes, mouth, arms };
}
const cars = CARCOL.map((c, i) => makeCar(c, [0xf0c4a4, 0xe8b890, 0xf4cbb0, 0xe0a878][i % 4], [0xe8d070, 0xc8a050, 0x6a4a2a, 0xe8e4dc][i % 4]));
const carMeet = [makeCar(0x6ab0e0), makeCar(0xf08a8a)]; // imagined head-on crash (Sweden vs neighbour)
// people
const MIN = person({ shirt: 0x2a3a6a, pants: 0x2a3a6a, skin: 0xf0c4a4, hair: 0xe8d070, glasses: true }); catchlights(MIN); S.add(MIN.g); // government minister
const VOTERS = [0, 1, 2, 3, 4].map((i) => { const p = person({ shirt: CARCOL[(i * 3) % 8], pants: [0x2a2a44, 0x3a3a4a][i % 2], skin: [0xf0c4a4, 0xe8b890, 0xf4cbb0, 0xe0a878, 0xf0c0a0][i], hair: [0xe8d070, 0xc8a050, 0x6a4a2a, 0xe8d070, 0x8a6a3a][i], mustache: i === 1 || i === 4 }); catchlights(p); S.add(p.g); return p; });
const WORKER = person({ shirt: 0xf09a30, pants: 0x2a3a6a, skin: 0xf0c4a4, hair: 0xc8a050, hat: 'kepi', hatColor: 0xf09a30 }); catchlights(WORKER); S.add(WORKER.g);
const PEOPLE = [MIN, ...VOTERS, WORKER];

// ---------- props ----------
const noSigns = VOTERS.map(() => { const g = new THREE.Group(); S.add(g); capsule(0.018, 0.6, F(0xc8a060), g).position.y = -0.3; mesh(roundedBox(0.42, 0.28, 0.02, 0.01), F(0xf6f2ea), 0, 0.12, 0, g); plane(0.38, 0.24, signTex('لأ!', { w: 300, h: 190, bg: '#f6f2ea', fg: '#c0302a', size: 130, border: '#c0302a' }), 0, 0.12, 0.022, g, true); return g; });
const ballot = new THREE.Group(); S.add(ballot); mesh(roundedBox(0.6, 0.55, 0.45, 0.03), F(0x3a6ab8), 0, 0.27, 0, ballot); mesh(roundedBox(0.3, 0.02, 0.04, 0.01), F(0x1a1a22), 0, 0.56, 0, ballot);
const stamp = new THREE.Group(); S.add(stamp); capsule(0.05, 0.12, F(0x6a3a22), stamp).position.y = 0.16; mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.05, 16), F(0xc0302a), 0, 0.0, 0, stamp);
const decree = new THREE.Group(); S.add(decree); mesh(new THREE.PlaneGeometry(0.42, 0.56), new THREE.MeshStandardMaterial({ color: 0xfbf6ea, side: THREE.DoubleSide }), 0, 0, 0, decree); const decreeMark = plane(0.34, 0.2, signTex('موافق', { w: 300, h: 170, bg: '#fbf6ea', fg: '#2a8a4a', size: 100, border: '#2a8a4a' }), 0, -0.1, 0.002, decree, true);
// percent board (83% NO) and accidents chart
const brdC = document.createElement('canvas'); brdC.width = 512; brdC.height = 640; const brdTex = new THREE.CanvasTexture(brdC); brdTex.colorSpace = THREE.SRGBColorSpace;
let _brd = ''; function drawBoard(mode, p) { const key = mode + p.toFixed(2); if (key === _brd) return; _brd = key; const g = brdC.getContext('2d'); g.fillStyle = '#fbf8f0'; g.fillRect(0, 0, 512, 640); g.textAlign = 'center'; g.direction = 'rtl';
  if (mode === 'vote') { g.fillStyle = '#2a3a6a'; g.font = '56px Lalezar'; g.fillText('استفتاء ١٩٥٥', 256, 80); const hN = 420 * 0.83 * p, hY = 420 * 0.17 * p; g.fillStyle = '#c0302a'; g.fillRect(90, 560 - hN, 140, hN); g.fillStyle = '#2a8a4a'; g.fillRect(290, 560 - hY, 140, hY); g.fillStyle = '#2a2a34'; g.font = '64px Lalezar'; g.fillText('لأ', 160, 620); g.fillText('أيوه', 360, 620); g.font = '60px Lalezar'; g.fillStyle = '#c0302a'; if (p > 0.6) g.fillText('٨٣٪', 160, 540 - hN); }
  else { g.fillStyle = '#2a3a6a'; g.font = '52px Lalezar'; g.fillText('الحوادث', 256, 80); const vals = [0.9, 0.85, 0.92, 0.88, 0.5, 0.55]; vals.forEach((v, i) => { const hh = 420 * v * (i < 4 ? 1 : p); g.fillStyle = i < 4 ? '#e8605a' : '#5aaa6a'; g.fillRect(50 + i * 72, 560 - hh, 52, hh); }); g.fillStyle = '#2a2a34'; g.font = '38px Lalezar'; g.fillText('قبل', 170, 615); g.fillText('بعد يوم H', 400, 615); if (p > 0.6) { g.fillStyle = '#2a8a4a'; g.font = '70px Lalezar'; g.fillText('-٤٠٪', 390, 300); } }
  brdTex.needsUpdate = true; }
drawBoard('vote', 0);
const board = new THREE.Group(); S.add(board); mesh(roundedBox(1.3, 1.6, 0.05, 0.02), F(0x2a3a6a), 0, 0, 0, board); plane(1.2, 1.5, brdTex, 0, 0, 0.035, board, true);
// calendar 1955 -> 1967
const calC = document.createElement('canvas'); calC.width = 256; calC.height = 300; const calTex = new THREE.CanvasTexture(calC); calTex.colorSpace = THREE.SRGBColorSpace;
let _calY = 0; function drawCal(y) { if (y === _calY) return; _calY = y; const g = calC.getContext('2d'); g.fillStyle = '#fbf8f0'; g.fillRect(0, 0, 256, 300); g.fillStyle = '#2a5aa8'; g.fillRect(0, 0, 256, 70); g.fillStyle = '#f2c440'; g.font = '54px Lalezar'; g.textAlign = 'center'; g.fillText('سنة', 128, 54); g.fillStyle = '#2a2a34'; g.font = '110px Lalezar'; g.fillText(String(y).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]), 128, 215); calTex.needsUpdate = true; }
drawCal(1955); const calendar = new THREE.Group(); S.add(calendar); mesh(roundedBox(0.9, 1.05, 0.04, 0.02), F(0x3a3a44), 0, 0, 0, calendar); plane(0.82, 0.96, calTex, 0, 0, 0.025, calendar, true);
// big «H» banner
const hBan = new THREE.Group(); S.add(hBan); mesh(roundedBox(1.0, 1.0, 0.04, 0.02), F(0xf2c440), 0, 0, 0, hBan).rotation.z = Math.PI / 4; plane(0.9, 0.9, canvasTex(256, 256, (g) => { g.fillStyle = '#2a5aa8'; g.font = 'bold 200px Lalezar'; g.textAlign = 'center'; g.fillText('H', 128, 200); }), 0, 0, 0.03, hBan, true).material.transparent = true;
const qmark = new THREE.Group(); S.add(qmark); { const T2 = canvasTex(128, 128, (g) => { g.fillStyle = '#ffd83a'; g.font = '110px Lalezar'; g.textAlign = 'center'; g.fillText('؟', 64, 110); }); const m = plane(0.4, 0.4, T2, 0, 0, 0, qmark, true); m.material.transparent = true; m.userData.ink = true; }
const sweat = blob(0.05, F(0x8ad0f8, { rough: 0.1 }), 0, -300, 0, S, 0.8, 1.2, 0.8);
const smoke = []; for (let i = 0; i < 16; i++) { const s = blob(1, new THREE.MeshBasicMaterial({ color: 0xf0f0f0, transparent: true, opacity: 0.8, depthWrite: false }), 0, -300, 0, S); s.userData.ink = true; smoke.push(s); }
const starsP = []; for (let i = 0; i < 4; i++) { const s = mesh(new THREE.OctahedronGeometry(0.06), F(0xf8d84a, { glow: 0xf8c83a, glowI: 0.6 }), 0, -300, 0, S); starsP.push(s); }
const PROPS = [ballot, stamp, decree, board, calendar, hBan, qmark, sweat, ...noSigns, ...smoke, ...starsP, ...carMeet.map((c) => c.g)];

// ---------- STREET in Stockholm at dawn (zone 0) ----------
const st = zone('street', 0);
mesh(roundedBox(80, 0.3, 40, 0.02), F(0xd8e2ea), 0, -0.165, -6, st); // pavement
mesh(roundedBox(80, 0.02, 4.4, 0.005), F(0x5a6270), 0, 0.0, 0.6, st); // road
for (let i = -30; i < 30; i++) mesh(roundedBox(0.8, 0.012, 0.1, 0.003), F(0xf6f2ea), i * 1.6, 0.015, 0.6, st); // centre dashes
for (const z of [-1.65, 2.85]) mesh(roundedBox(80, 0.12, 0.25, 0.02), F(0xe8eef4), 0, 0.06, z, st); // kerbs
const HCOL = [0xc8443a, 0xf2c440, 0x6a9ad8, 0xf6f2ea, 0x8ad0a0, 0xe8907a];
for (let i = 0; i < 14; i++) { const r = rng(i + 11); const h = new THREE.Group(); h.position.set(-11 + i * 1.7, 0, -3.2 - (i % 2) * 0.3); st.add(h); const hh = 2.6 + r() * 1.4; mesh(roundedBox(1.6, hh, 1.4, 0.03), F(HCOL[i % 6]), 0, hh / 2, 0, h); const rf = mesh(new THREE.ConeGeometry(1.2, 0.9, 4), F([0x3a3a4a, 0x2a4a6a, 0x8a3a3a][i % 3]), 0, hh + 0.45, 0, h); rf.rotation.y = Math.PI / 4;
  for (let k = 0; k < 2; k++) for (let m = 0; m < 2; m++) { const w = mesh(roundedBox(0.32, 0.4, 0.02, 0.01), new THREE.MeshBasicMaterial({ color: (i + k + m) % 3 ? 0xfff0c0 : 0xbfe6ff }), -0.4 + m * 0.8, 0.9 + k * 1.0, 0.71, h); w.userData.ink = true; } }
for (let i = 0; i < 6; i++) { const l = new THREE.Group(); l.position.set(-10 + i * 4, 0, -1.9); st.add(l); capsule(0.04, 2.6, F(0x2a3a4a), l).position.y = 1.3; const lg = blob(0.12, new THREE.MeshBasicMaterial({ color: 0xfff2c8 }), 0, 2.7, 0.15, l); lg.userData.ink = true; }
// street clock
const clock = new THREE.Group(); clock.position.set(2.2, 0, -2.2); st.add(clock); capsule(0.06, 2.4, F(0x2a3a4a), clock).position.y = 1.2; const face = mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.08, 28), F(0xfbf8f0), 0, 2.75, 0, clock); face.rotation.x = Math.PI / 2; mesh(new THREE.TorusGeometry(0.42, 0.04, 8, 28), F(0x2a3a4a), 0, 2.75, 0.04, clock);
const hourH = new THREE.Group(); hourH.position.set(0, 2.75, 0.06); clock.add(hourH); mesh(roundedBox(0.04, 0.2, 0.02, 0.008), F(0x1a1a22), 0, 0.1, 0, hourH); const minH = new THREE.Group(); minH.position.set(0, 2.75, 0.07); clock.add(minH); mesh(roundedBox(0.03, 0.32, 0.02, 0.008), F(0xc0302a), 0, 0.16, 0, minH);
function setClock(h, m) { minH.rotation.z = -(m / 60) * Math.PI * 2; hourH.rotation.z = -((h % 12) / 12 + m / 720) * Math.PI * 2; }
// road sign (left-drive -> H)
const rsign = new THREE.Group(); rsign.position.set(-1.6, 0, -1.9); st.add(rsign); capsule(0.035, 1.8, F(0xb0b8c0, { rough: 0.3 }), rsign).position.y = 0.9; const rsBoard = new THREE.Group(); rsBoard.position.y = 1.95; rsign.add(rsBoard); mesh(roundedBox(0.6, 0.6, 0.03, 0.01), F(0x2a5aa8), 0, 0, 0, rsBoard); const arrowL = plane(0.5, 0.5, canvasTex(128, 128, (g) => { g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(20, 64); g.lineTo(70, 20); g.lineTo(70, 46); g.lineTo(110, 46); g.lineTo(110, 82); g.lineTo(70, 82); g.lineTo(70, 108); g.fill(); }), 0, 0, 0.02, rsBoard, true); arrowL.material.transparent = true;
const skyT = canvasTex(8, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#7ab8ec'); gr.addColorStop(0.65, '#cfe2f6'); gr.addColorStop(1, '#ffd8c0'); g.fillStyle = gr; g.fillRect(0, 0, 8, 256); }); { const m = mesh(new THREE.PlaneGeometry(200, 60), new THREE.MeshBasicMaterial({ map: skyT }), 0, 22, -40, st); m.userData.ink = true; }
// border road (Sweden ↔ Norway) is the same street; flags appear on poles
const flagPole = (cols, x) => { const f = new THREE.Group(); f.position.set(x, 0, -1.9); st.add(f); capsule(0.03, 2.6, F(0xe0e4ea), f).position.y = 1.3; const ft = canvasTex(96, 64, (g) => { g.fillStyle = cols[0]; g.fillRect(0, 0, 96, 64); g.fillStyle = cols[1]; g.fillRect(26, 0, 14, 64); g.fillRect(0, 25, 96, 14); if (cols[2]) { g.fillStyle = cols[2]; g.fillRect(30, 0, 6, 64); g.fillRect(0, 29, 96, 6); } }); const fl = plane(0.7, 0.46, ft, 0.37, 2.4, 0, f, true); fl.material.side = THREE.DoubleSide; return f; };
const flagSE = flagPole(['#2a6ad0', '#f2c440'], -6), flagNO = flagPole(['#c8202a', '#ffffff', '#1f3f8a'], 6);

// ---------- HALL (referendum + government, zone 60) ----------
const hall = zone('hall', 60);
mesh(roundedBox(14, 0.3, 10, 0.02), F(0xe6ecf4), 0, -0.165, 0, hall); mesh(roundedBox(2.4, 0.02, 8, 0.005), F(0x2a5aa8), 0, 0.0, 0, hall);
plane(14, 6, canvasTex(256, 256, (g) => { g.fillStyle = '#f6f2ea'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#e8e0d0'; for (let y = 0; y < 256; y += 48) g.fillRect(0, y, 256, 4); }), 0, 3, -3.0, hall);
{ const ft = canvasTex(160, 100, (g) => { g.fillStyle = '#2a6ad0'; g.fillRect(0, 0, 160, 100); g.fillStyle = '#f2c440'; g.fillRect(44, 0, 22, 100); g.fillRect(0, 39, 160, 22); }); plane(1.6, 1.0, ft, -3.6, 3.2, -2.95, hall, true); plane(1.6, 1.0, ft, 3.6, 3.2, -2.95, hall, true); }
const podium = new THREE.Group(); podium.position.set(0, 0, -1.2); hall.add(podium); mesh(roundedBox(0.7, 0.7, 0.45, 0.03), F(0x2a5aa8), 0, 0.35, 0, podium); mesh(roundedBox(0.8, 0.05, 0.55, 0.02), F(0xf2c440), 0, 0.72, 0, podium); mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.02, 3), F(0xf2c440), 0, 0.42, 0.24, podium).rotation.x = Math.PI / 2;
