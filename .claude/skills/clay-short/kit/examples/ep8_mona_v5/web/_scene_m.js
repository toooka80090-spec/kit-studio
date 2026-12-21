// ================= «سرقة الموناليزا» — characters, props, sets =================
const monaC = document.createElement('canvas'); monaC.width = 770; monaC.height = 1060; const monaTex = new THREE.CanvasTexture(monaC); monaTex.colorSpace = THREE.SRGBColorSpace; monaTex.anisotropy = 8;
let _monaS = ''; function drawMona(ex = 0, ey = 0, mood = 'smile') { const key = ex.toFixed(2) + ey.toFixed(2) + mood; if (key === _monaS) return; _monaS = key; const g = monaC.getContext('2d'); g.lineJoin = g.lineCap = 'round';
  const INKc = '#1c1410'; const P = (pts, fill, lw = 0) => { g.beginPath(); pts(g); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = INKc; g.stroke(); } };
  const sk = g.createLinearGradient(0, 0, 0, 620); sk.addColorStop(0, '#5fb8c8'); sk.addColorStop(1, '#f6d98a'); g.fillStyle = sk; g.fillRect(0, 0, 770, 1060);
  P((c) => { c.moveTo(0, 330); c.lineTo(90, 210); c.lineTo(170, 320); c.lineTo(250, 230); c.lineTo(330, 420); c.lineTo(0, 520); }, '#4a94a0'); P((c) => { c.moveTo(770, 290); c.lineTo(690, 190); c.lineTo(610, 300); c.lineTo(540, 240); c.lineTo(450, 420); c.lineTo(770, 500); }, '#4a94a0');
  P((c) => { c.moveTo(0, 470); c.quadraticCurveTo(200, 400, 385, 500); c.quadraticCurveTo(580, 400, 770, 450); c.lineTo(770, 760); c.lineTo(0, 760); }, '#6fae5a');
  g.lineWidth = 34; g.strokeStyle = '#f0c878'; g.beginPath(); g.moveTo(40, 740); g.bezierCurveTo(180, 640, 20, 580, 150, 480); g.stroke(); g.strokeStyle = '#7fd0dc'; g.beginPath(); g.moveTo(760, 640); g.bezierCurveTo(600, 600, 740, 540, 620, 460); g.stroke();
  // hair behind, body
  P((c) => { c.moveTo(385, 95); c.bezierCurveTo(170, 95, 175, 330, 190, 480); c.bezierCurveTo(195, 600, 150, 690, 190, 760); c.lineTo(580, 760); c.bezierCurveTo(620, 690, 575, 600, 580, 480); c.bezierCurveTo(595, 330, 600, 95, 385, 95); }, '#4a2618', 9);
  P((c) => { c.moveTo(60, 1060); c.bezierCurveTo(60, 800, 150, 690, 290, 650); c.lineTo(480, 650); c.bezierCurveTo(620, 690, 710, 800, 710, 1060); }, '#2f6a52', 9);
  P((c) => { c.moveTo(270, 665); c.bezierCurveTo(290, 800, 480, 800, 500, 665); c.lineTo(440, 560); c.lineTo(330, 560); }, '#f2c48e', 8);
  g.strokeStyle = '#e8b84a'; g.lineWidth = 10; g.beginPath(); g.moveTo(262, 672); g.bezierCurveTo(290, 818, 480, 818, 508, 672); g.stroke();
  // face
  P((c) => { c.moveTo(385, 165); c.bezierCurveTo(240, 165, 235, 330, 250, 430); c.bezierCurveTo(265, 550, 330, 610, 385, 612); c.bezierCurveTo(440, 610, 505, 550, 520, 430); c.bezierCurveTo(535, 330, 530, 165, 385, 165); }, '#f8d09c', 9);
  P((c) => { c.moveTo(385, 150); c.bezierCurveTo(250, 160, 240, 300, 236, 440); c.bezierCurveTo(200, 330, 200, 120, 385, 110); c.bezierCurveTo(570, 120, 570, 330, 534, 440); c.bezierCurveTo(530, 300, 520, 160, 385, 150); }, '#5e321e', 6);
  g.fillStyle = 'rgba(232,120,100,0.45)'; for (const x of [295, 475]) { g.beginPath(); g.ellipse(x, 455, 36, 24, 0, 0, 7); g.fill(); }
  // eyes
  for (const x of [320, 450]) { const wide = mood === 'shock' ? 1.3 : 1; if (mood === 'wink' && x === 450) { g.lineWidth = 10; g.strokeStyle = INKc; g.beginPath(); g.moveTo(x - 46, 362); g.quadraticCurveTo(x, 392, x + 46, 362); g.stroke(); continue; } P((c) => c.ellipse(x, 365, 45, 31 * wide, 0, 0, 7), '#fffdf6', 7); g.fillStyle = INKc; g.beginPath(); g.ellipse(x + ex * 22, 365 + ey * 12, 19, 21, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x + ex * 22 - 6, 357 + ey * 12, 6, 0, 7); g.fill();
    if (mood !== 'shock') { g.fillStyle = '#eeb984'; g.beginPath(); g.ellipse(x, 350, 47, 30, 0, Math.PI, 0); g.fill(); g.lineWidth = 7; g.strokeStyle = INKc; g.beginPath(); g.moveTo(x - 47, 351); g.lineTo(x + 47, 351); g.stroke(); } }
  g.lineWidth = 7; g.strokeStyle = INKc; g.beginPath(); g.moveTo(386, 385); g.quadraticCurveTo(364, 452, 380, 464); g.quadraticCurveTo(394, 470, 406, 460); g.stroke();
  if (mood === 'shock') P((c) => c.ellipse(385, 528, 24, 30, 0, 0, 7), '#7a2420', 7); else { g.lineWidth = 9; g.strokeStyle = '#a03c34'; g.beginPath(); g.moveTo(330, 516); g.quadraticCurveTo(392, 556, 452, 502); g.stroke(); g.lineWidth = 6; g.strokeStyle = INKc; g.beginPath(); g.moveTo(446, 494); g.quadraticCurveTo(462, 498, 460, 512); g.stroke(); }
  // hands
  P((c) => { c.moveTo(110, 1060); c.bezierCurveTo(120, 930, 230, 890, 330, 905); c.lineTo(350, 1060); }, '#b8862e', 8); P((c) => { c.moveTo(660, 1060); c.bezierCurveTo(650, 930, 560, 880, 470, 895); c.lineTo(420, 1060); }, '#c8963a', 8);
  P((c) => { c.moveTo(320, 910); c.bezierCurveTo(400, 890, 520, 930, 560, 985); c.bezierCurveTo(530, 1010, 420, 1010, 320, 990); }, '#f2c48e', 8); P((c) => { c.moveTo(480, 900); c.bezierCurveTo(400, 880, 290, 930, 250, 975); c.bezierCurveTo(300, 1000, 420, 985, 480, 975); }, '#f8d09c', 8);
  g.lineWidth = 5; g.beginPath(); for (const y of [930, 950]) { g.moveTo(290, y + 18); g.lineTo(370, y); } g.stroke();
  monaTex.needsUpdate = true; }
drawMona();
const PW = 0.5, PH = PW * 1060 / 770; const paint = new THREE.Group(); S.add(paint);
{ const bk = mesh(roundedBox(PW - 0.01, PH - 0.01, 0.024, 0.004), F(0xc08a4a), 0, 0, -0.014, paint); const m = plane(PW, PH, monaTex, 0, 0, 0.006, paint, true); m.castShadow = true; }
const goldFrame = new THREE.Group(); paint.add(goldFrame); { const G1 = F(0xf2b428, { rough: 0.35 }), G2 = F(0xffd45a, { rough: 0.3 }), t = 0.075;
  for (const s of [-1, 1]) { mesh(roundedBox(t, PH + t * 2, 0.06, 0.012), G1, s * (PW / 2 + t / 2), 0, 0.01, goldFrame); mesh(roundedBox(PW + t * 2, t, 0.06, 0.012), G1, 0, s * (PH / 2 + t / 2), 0.01, goldFrame); mesh(roundedBox(0.018, PH + 0.03, 0.02, 0.006), G2, s * (PW / 2 + 0.014), 0, 0.045, goldFrame); mesh(roundedBox(PW + 0.03, 0.018, 0.02, 0.006), G2, 0, s * (PH / 2 + 0.014), 0.045, goldFrame); for (const r of [-1, 1]) blob(0.062, G2, s * (PW / 2 + t / 2), r * (PH / 2 + t / 2), 0.035, goldFrame, 1, 1, 0.5); } }

// ---------- characters ----------
const THIEF = person({ shirt: 0xf6f2ea, pants: 0x2f4f9a, skin: 0xf0c09a, hair: 0x1c1414 }); catchlights(THIEF); S.add(THIEF.g);
{ const Hr = F(0x1c1414); for (const s of [-1, 1]) { const m = blob(0.045, Hr, s * 0.045, -0.056, 0.205, THIEF.head, 1.35, 0.42, 0.5); m.rotation.z = s * 0.25; const tip = blob(0.02, Hr, s * 0.105, -0.036, 0.196, THIEF.head, 1.2, 0.6, 0.5); tip.rotation.z = s * 0.7; } blob(0.075, F(0xe83a3a), 0, 0.8, 0.02, THIEF.g, 1.6, 0.5, 1.7); }
const smock = mesh(new THREE.CylinderGeometry(0.175, 0.25, 0.44, 28, 1, false), F(0xf6f2ea), 0, 0.5, 0, THIEF.g); smock.scale.z = 0.85;
const COP = person({ shirt: 0x24409a, pants: 0x1c2f70, skin: 0xf4c8a8, hair: 0x8a4a1e, hat: 'kepi', hatColor: 0x24409a }); catchlights(COP); S.add(COP.g);
{ const Hr = F(0x8a4a1e); for (const s of [-1, 1]) { const m = blob(0.07, Hr, s * 0.06, -0.06, 0.2, COP.head, 1.35, 0.6, 0.55); m.rotation.z = -s * 0.35; } const Go = F(0xffcc3a, { rough: 0.3 }); for (let i = 0; i < 3; i++) blob(0.02, Go, 0, 0.68 - i * 0.09, 0.148, COP.g, 1, 1, 0.5); mesh(new THREE.CylinderGeometry(0.203, 0.203, 0.03, 28), F(0xe83a3a), 0, -0.035, 0, COP.hatG); blob(0.03, Go, 0, 0.015, 0.185, COP.hatG, 1, 1, 0.4); }
const GUARD = person({ shirt: 0x1f8a6a, pants: 0x1a3a4a, skin: 0xe8b48a, hair: 0xe8e4dc, hat: 'kepi', hatColor: 0x1f8a6a, mustache: true }); catchlights(GUARD); S.add(GUARD.g);
const PEOPLE = [THIEF, COP, GUARD];
// sweat drops, magnifier
const drops = [0, 1, 2, 3].map(() => { const d = blob(0.022, F(0x7ad4ff, { rough: 0.2 }), 0, -300, 0, S, 0.8, 1.35, 0.8); return d; });
const mag = new THREE.Group(); S.add(mag); { const ring = mesh(new THREE.TorusGeometry(0.1, 0.016, 10, 32), F(0xf2b428, { rough: 0.3 }), 0, 0, 0, mag); const gl = mesh(new THREE.CircleGeometry(0.095, 32), new THREE.MeshBasicMaterial({ color: 0xbfeaff, transparent: true, opacity: 0.28 }), 0, 0, 0, mag); gl.userData.ink = true; gl.castShadow = false; capsule(0.018, 0.14, F(0x8a2a2a), mag).position.y = -0.2; }
// trunk with a false bottom: open front view, lid lifts
const trunk = new THREE.Group(); S.add(trunk); { const Wd = F(0xe0703a), Wd2 = F(0xc4552a), Mt = F(0xffcc3a, { rough: 0.3 }), In = F(0x4a1e3a);
  mesh(roundedBox(1.1, 0.06, 0.62, 0.01), Wd2, 0, 0.03, 0, trunk); mesh(roundedBox(1.1, 0.42, 0.05, 0.01), Wd, 0, 0.23, 0.3, trunk); mesh(roundedBox(1.1, 0.42, 0.05, 0.01), In, 0, 0.23, -0.3, trunk); for (const s of [-1, 1]) mesh(roundedBox(0.05, 0.42, 0.62, 0.01), Wd, s * 0.54, 0.23, 0, trunk);
  for (const x of [-0.4, 0.4]) mesh(roundedBox(0.07, 0.44, 0.02, 0.005), Mt, x, 0.23, 0.332, trunk); mesh(roundedBox(0.14, 0.12, 0.03, 0.01), Mt, 0, 0.36, 0.335, trunk);
  const lid = new THREE.Group(); lid.position.set(0, 0.45, -0.32); trunk.add(lid); mesh(roundedBox(1.14, 0.1, 0.68, 0.02), Wd2, 0, 0.05, 0.33, lid); for (const x of [-0.4, 0.4]) mesh(roundedBox(0.07, 0.115, 0.69, 0.01), Mt, x, 0.05, 0.33, lid); trunk.userData.lid = lid; }
const hooks = new THREE.Group(); S.add(hooks); for (const [x, y] of [[-0.16, 0.2], [0.16, 0.2], [-0.16, -0.2], [0.16, -0.2]]) { const h = mesh(new THREE.TorusGeometry(0.028, 0.009, 8, 16, Math.PI * 1.4), F(0x3a3a4a, { rough: 0.3 }), x, y, 0.03, hooks); h.rotation.z = Math.PI * 0.8; }
const ghost = mesh(new THREE.PlaneGeometry(PW + 0.15, PH + 0.15), new THREE.MeshStandardMaterial({ color: 0xff8a7a, roughness: 0.9 }), 0, -300, 0, S);
const PROPS = [paint, trunk, mag, hooks, ghost, ...drops];

// ---------- LOUVRE (zone 0): coral wall, teal wainscot, yellow floor ----------
const lou = zone('louvre', 0);
mesh(roundedBox(30, 8, 0.2, 0.01), F(0xe8483f), 0, 4, -1.1, lou); mesh(roundedBox(30, 0.62, 0.1, 0.01), F(0x1fa39a), 0, 0.31, -0.95, lou); mesh(roundedBox(30, 0.07, 0.16, 0.01), F(0xffcc3a), 0, 0.66, -0.93, lou); mesh(roundedBox(30, 0.2, 14, 0.005), F(0xffc24a), 0, -0.11, 4, lou);
for (let i = 0; i < 10; i++) { const a = mesh(new THREE.PlaneGeometry(0.03, 8), F(0xd63a34), -6.75 + i * 1.5, 4, -0.99, lou); a.receiveShadow = true; }
const sideArt = (x, y, w, h, sky, hill, sun) => { const T2 = canvasTex(256, 256, (g) => { g.fillStyle = sky; g.fillRect(0, 0, 256, 256); g.fillStyle = sun; g.beginPath(); g.arc(180, 80, 34, 0, 7); g.fill(); g.fillStyle = hill; g.beginPath(); g.moveTo(0, 190); g.quadraticCurveTo(90, 90, 170, 190); g.quadraticCurveTo(220, 130, 256, 180); g.lineTo(256, 256); g.lineTo(0, 256); g.fill(); }); mesh(roundedBox(w + 0.12, h + 0.12, 0.05, 0.01), F(0xf2b428, { rough: 0.35 }), x, y, -0.96, lou); plane(w, h, T2, x, y, -0.925, lou, true); };
sideArt(-1.25, 1.45, 0.62, 0.62, '#6fc8ff', '#3a9a5a', '#fff2a0'); sideArt(1.25, 1.45, 0.62, 0.62, '#ffb04a', '#6a3a9a', '#ff5a4a'); sideArt(-2.3, 1.5, 0.7, 0.9, '#ff8ab0', '#2a6ad0', '#ffe05a'); sideArt(2.3, 1.5, 0.7, 0.9, '#7fe0b0', '#1f6a8a', '#ffffff');
// ---------- THIEF'S ROOM (zone 60): turquoise wall, violet floor ----------
const room = zone('room', 60);
mesh(roundedBox(30, 8, 0.2, 0.01), F(0x2fc0c0), 0, 4, -1.6, room); for (let i = 0; i < 24; i++) mesh(new THREE.PlaneGeometry(0.16, 8), F(0x57d2cc), -5.75 + i * 0.5, 4, -1.49, room); mesh(roundedBox(30, 0.2, 14, 0.005), F(0xffb84a), 0, -0.11, 4, room); mesh(roundedBox(30, 0.16, 0.08, 0.01), F(0x1f7a9a), 0, 0.08, -1.46, room);
mesh(roundedBox(2.6, 0.02, 1.5, 0.004), F(0xe84a6a), 0, 0.0, 0.1, room); // rug
{ const d = new THREE.Group(); d.position.set(1.15, 0, -1.45); room.add(d); mesh(roundedBox(0.98, 1.95, 0.06, 0.01), F(0xffcc3a), 0, 0.97, 0, d); mesh(roundedBox(0.8, 1.8, 0.07, 0.01), F(0x3a5ad0), 0, 0.9, 0.02, d); blob(0.04, F(0xffcc3a, { rough: 0.3 }), -0.3, 0.88, 0.08, d); }
{ const w = new THREE.Group(); w.position.set(-0.95, 1.65, -1.46); room.add(w); mesh(roundedBox(0.72, 0.82, 0.06, 0.01), F(0xf6f2ea), 0, 0, 0, w); plane(0.6, 0.7, canvasTex(128, 150, (g) => { const s = g.createLinearGradient(0, 0, 0, 150); s.addColorStop(0, '#ff9a4a'); s.addColorStop(1, '#ffe07a'); g.fillStyle = s; g.fillRect(0, 0, 128, 150); g.fillStyle = '#4a4a9a'; g.beginPath(); g.moveTo(52, 150); g.quadraticCurveTo(62, 90, 64, 30); g.quadraticCurveTo(66, 90, 76, 150); g.fill(); g.fillRect(54, 100, 20, 5); g.fillStyle = '#6a5ab0'; g.fillRect(0, 128, 128, 22); }), 0, 0, 0.04, w, true); mesh(roundedBox(0.03, 0.74, 0.03, 0.005), F(0xf6f2ea), 0, 0, 0.05, w); mesh(roundedBox(0.62, 0.03, 0.03, 0.005), F(0xf6f2ea), 0, 0, 0.05, w); }

// eyes-only strip of the painting, for the gap under the lid
const peekTex = new THREE.CanvasTexture(monaC); peekTex.colorSpace = THREE.SRGBColorSpace; peekTex.repeat.set(0.72, 0.17); peekTex.offset.set(0.14, 1 - 0.435); const peek = plane(0.62, 0.62 * (0.17 * 1060) / (0.72 * 770), peekTex, 0, -300, 0, S, true); PROPS.push(peek);
PEOPLE.forEach((p) => p.lids.forEach((l) => (l.visible = false))); // lids only show while blinking
