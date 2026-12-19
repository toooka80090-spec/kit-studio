
// ================= BTS2 «إضراب النجوم» additions =================
// ---------- per-character interest props ----------
const sunnies = new THREE.Group(); EMU1.head.add(sunnies); sunnies.position.set(0, 0.04, 0.1); for (const sx of [-1, 1]) blob(0.05, F(0x2a2a3a, { rough: 0.15 }), sx * 0.075, 0, 0, sunnies, 1.1, 0.8, 0.35); mesh(roundedBox(0.05, 0.01, 0.01, 0.004), F(0x2a2a3a), 0, 0.01, 0.01, sunnies);
const beachBag = new THREE.Group(); S.add(beachBag); mesh(roundedBox(0.34, 0.26, 0.14, 0.05), F(0x8ac8d8), 0, 0, 0, beachBag); for (let i = 0; i < 3; i++) mesh(roundedBox(0.35, 0.03, 0.145, 0.01), F(0xfbf2e0), 0, -0.08 + i * 0.08, 0, beachBag); const bh = mesh(new THREE.TorusGeometry(0.1, 0.012, 8, 20, Math.PI), F(0xd8a060), 0, 0.13, 0, beachBag);
const babyEgg = blob(0.12, F(0x2e5a44, { rough: 0.35 }), 0, -300, 0, S, 0.8, 1.05, 0.8); const babyBlanket = blob(0.16, F(0xf6c8d8), 0, -300, 0, S, 1.1, 0.6, 0.9);
const pillow = new THREE.Group(); S.add(pillow); blob(0.22, F(0xd8e4f4), 0, 0, 0, pillow, 1.4, 0.55, 0.9); for (const sx of [-1, 1]) blob(0.05, F(0xd8e4f4), sx * 0.3, 0, 0, pillow, 1, 0.8, 1);
const nightcap = new THREE.Group(); bear.head.add(nightcap); nightcap.position.set(0, 0.26, -0.02); { const c = mesh(new THREE.ConeGeometry(0.2, 0.42, 20), F(0x9ab8e0), 0.06, 0.15, 0, nightcap); c.rotation.z = -0.5; blob(0.05, F(0xfbf8f0), 0.25, 0.27, 0, nightcap); } nightcap.visible = false;
const novel = new THREE.Group(); S.add(novel); mesh(roundedBox(0.2, 0.27, 0.04, 0.01), F(0x6a8aa8), 0, 0, 0, novel); mesh(roundedBox(0.19, 0.26, 0.035, 0.008), F(0xfbf6ea), 0.008, 0, 0, novel);
const pen = capsule(0.008, 0.12, F(0x2a2a30), S); pen.position.y = -300;
const cake = new THREE.Group(); S.add(cake); mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.12, 24), F(0xfbe4ec), 0, 0, 0, cake); mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.1, 24), F(0xfbe4ec), 0, 0.11, 0, cake); mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.02, 24), F(0xf4f0e6), 0, -0.07, 0, cake); for (let i = 0; i < 10; i++) blob(0.018, F(0xf8f4ea), Math.cos(i * 0.63) * 0.15, 0.06, Math.sin(i * 0.63) * 0.15, cake); blob(0.03, F(0xe89aa8), 0, 0.19, 0, cake);
// strike signs (one per star)
function strikeSign(txt, col) { const g = new THREE.Group(); S.add(g); const st = capsule(0.018, 0.9, F(0xb08a52), g); st.position.y = -0.45; mesh(roundedBox(0.62, 0.4, 0.03, 0.02), F(0xf8f2e4), 0, 0.12, 0, g); plane(0.56, 0.34, signTex(txt, { w: 512, h: 310, bg: '#f8f2e4', fg: col, size: 118, border: col }), 0, 0.12, 0.032, g, true); return g; }
const SIGNS = [strikeSign('إجازة!', '#c86a7a'), strikeSign('عايزين ننام', '#6a7ab0'), strikeSign('كفاية تصوير', '#5a8a6a'), strikeSign('إضراب!', '#b0784a'), strikeSign('لا للأرانب', '#7a5aa0')];
// confetti
const confetti = []; { const cols = [0xf4b8c8, 0xb8d8f0, 0xf8e0a0, 0xc0e8c0, 0xd8c0f0]; for (let i = 0; i < 90; i++) { const c = mesh(new THREE.PlaneGeometry(0.06, 0.035), new THREE.MeshBasicMaterial({ color: cols[i % 5], side: THREE.DoubleSide }), 0, -300, 0, S); c.userData.ink = true; confetti.push(c); } }
// candle (night meeting)
const candle = new THREE.Group(); S.add(candle); mesh(new THREE.CylinderGeometry(0.04, 0.045, 0.18, 14), F(0xfbf4e4), 0, 0.09, 0, candle); const flame = blob(0.03, new THREE.MeshBasicMaterial({ color: 0xffd27a }), 0, 0.22, 0, candle, 0.8, 1.6, 0.8); flame.userData.ink = true;
const candleLight = new THREE.PointLight(0xffc880, 0, 6, 1.6); candle.add(candleLight); candleLight.position.y = 0.3;
// rabbit with phone (ending)
const rabPhone = new THREE.Group(); S.add(rabPhone); mesh(roundedBox(0.07, 0.12, 0.012, 0.01), F(0x2a2a34), 0, 0, 0, rabPhone); const rabScreen = mesh(new THREE.PlaneGeometry(0.06, 0.1), new THREE.MeshBasicMaterial({ color: 0xbfe0ff }), 0, 0, 0.007, rabPhone); rabScreen.userData.ink = true;
// take-number card held by a crew hand (montage)
const takeCard = new THREE.Group(); S.add(takeCard); mesh(roundedBox(0.5, 0.36, 0.03, 0.01), F(0x2a2a32), 0, 0, 0, takeCard); const takeTexC = document.createElement('canvas'); takeTexC.width = 512; takeTexC.height = 360; const takeTex = new THREE.CanvasTexture(takeTexC); takeTex.colorSpace = THREE.SRGBColorSpace; plane(0.46, 0.32, takeTex, 0, 0, 0.017, takeCard, true);
let _takeN = -1; function setTake(n) { if (n === _takeN) return; _takeN = n; const g = takeTexC.getContext('2d'); g.fillStyle = '#2a2a32'; g.fillRect(0, 0, 512, 360); g.strokeStyle = '#f4efe4'; g.lineWidth = 10; g.strokeRect(10, 10, 492, 340); g.fillStyle = '#f4efe4'; g.font = '90px Lalezar'; g.textAlign = 'center'; g.direction = 'rtl'; g.fillText('تيك', 256, 140); g.font = '150px Lalezar'; g.fillStyle = '#f8d878'; g.fillText(String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]), 256, 300); takeTex.needsUpdate = true; }

// ---------- DIRECTOR OFFICE (zone 200) ----------
const off = zone('office', 200);
mesh(roundedBox(10, 0.3, 8, 0.05), F(0xb8a890), 0, -0.15, 0, off); // floor
const offWall = canvasTex(256, 256, (g) => { g.fillStyle = '#e8e4d4'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#dcd8c4'; for (let y = 0; y < 256; y += 64) g.fillRect(0, y, 256, 4); }); offWall.wrapS = offWall.wrapT = THREE.RepeatWrapping; offWall.repeat.set(4, 2);
plane(10, 4.5, offWall, 0, 2.25, -2.0, off); mesh(roundedBox(10, 0.5, 0.1, 0.02), F(0xa8c8b8), 0, 0.25, -1.95, off); // mint wainscot
// desk
const desk2 = new THREE.Group(); desk2.position.set(0, 0, -0.4); off.add(desk2); mesh(roundedBox(2.0, 0.08, 0.9, 0.03), F(0x8a6a4a), 0, 0.78, 0, desk2); for (const [x, z] of [[-0.9, -0.38], [0.9, -0.38], [-0.9, 0.38], [0.9, 0.38]]) mesh(roundedBox(0.07, 0.78, 0.07, 0.02), F(0x6a4a34), x, 0.39, z, desk2);
mesh(roundedBox(0.3, 0.1, 0.22, 0.02), F(0xf4f0e6), -0.7, 0.87, 0.1, desk2); for (let i = 0; i < 4; i++) mesh(roundedBox(0.24, 0.02, 0.32, 0.005), F([0xf8f4ea, 0xf4e8d4][i % 2]), 0.55 + i * 0.01, 0.83 + i * 0.022, 0.05, desk2); // papers
const mug = new THREE.Group(); mug.position.set(-0.4, 0.83, 0.2); desk2.add(mug); mesh(new THREE.CylinderGeometry(0.05, 0.045, 0.11, 16), F(0xa8c8b8), 0, 0.05, 0, mug); const mh = mesh(new THREE.TorusGeometry(0.03, 0.009, 8, 16), F(0xa8c8b8), 0.055, 0.05, 0, mug);
// big analytics monitor (live canvas)
const monC = document.createElement('canvas'); monC.width = 1024; monC.height = 576; const monTex = new THREE.CanvasTexture(monC); monTex.colorSpace = THREE.SRGBColorSpace;
const monitor = new THREE.Group(); monitor.position.set(0, 0.82, -0.75); desk2.add(monitor); mesh(roundedBox(0.08, 0.3, 0.08, 0.02), F(0x3a3a44), 0, 0.15, 0, monitor); const mscr = mesh(roundedBox(1.5, 0.9, 0.06, 0.03), F(0x3a3a44), 0, 0.75, 0, monitor); plane(1.42, 0.8, monTex, 0, 0.75, 0.035, monitor, true);
function drawMonitor(p, shock) { const g = monC.getContext('2d'); g.fillStyle = '#f6f4ee'; g.fillRect(0, 0, 1024, 576); g.fillStyle = '#e4e0d4'; g.fillRect(0, 0, 1024, 70);
  g.fillStyle = '#5a5a66'; g.font = '46px Lalezar'; g.textAlign = 'right'; g.direction = 'rtl'; g.fillText('إحصائيات القناة', 990, 52);
  g.strokeStyle = '#e0ddd2'; g.lineWidth = 2; for (let y = 130; y < 540; y += 80) { g.beginPath(); g.moveTo(60, y); g.lineTo(980, y); g.stroke(); }
  const n = Math.max(2, Math.floor(40 * p)); g.lineWidth = 9; g.strokeStyle = '#7ab0d8'; g.beginPath(); for (let i = 0; i < n; i++) { const x = 70 + i * 23, y = 500 - Math.pow(i / 39, 1.6) * 360 - Math.sin(i) * 8; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); // views soar
  g.strokeStyle = '#e8a0a8'; g.beginPath(); for (let i = 0; i < n; i++) { const x = 70 + i * 23, y = 505 - i * 0.25; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); // subs flat
  g.font = '40px Lalezar'; g.fillStyle = '#5a8ab0'; g.fillText('مشاهدات: ١٠٠٬٠٠٠', 990, 120); g.fillStyle = shock ? '#d86a7a' : '#c88a92'; g.font = (shock ? 62 : 40) + 'px Lalezar'; g.fillText('مشتركين جدد: ١٠', 990, shock ? 190 : 170); monTex.needsUpdate = true; }
drawMonitor(1, false);
const offChair = new THREE.Group(); offChair.position.set(0, 0, 0.35); off.add(offChair); { mesh(new THREE.CylinderGeometry(0.05, 0.25, 0.35, 12), F(0x5a5a66), 0, 0.18, 0, offChair); mesh(roundedBox(0.55, 0.1, 0.5, 0.05), F(0x6a8a7a), 0, 0.5, 0, offChair); mesh(roundedBox(0.55, 0.65, 0.1, 0.05), F(0x6a8a7a), 0, 0.88, 0.24, offChair); }
// posters of the stars on the office wall (callbacks)
const posterTex = (title, col, draw) => canvasTex(300, 420, (g) => { g.fillStyle = col; g.fillRect(0, 0, 300, 420); g.fillStyle = '#fbf7ee'; g.fillRect(14, 14, 272, 392); draw(g); g.fillStyle = '#3a3440'; g.font = '50px Lalezar'; g.textAlign = 'center'; g.direction = 'rtl'; g.fillText(title, 150, 390); });
plane(0.75, 1.05, posterTex('حرب الإيمو', '#a8c8d8', (g) => { g.fillStyle = '#7a6a5a'; g.beginPath(); g.ellipse(150, 230, 70, 55, 0, 0, 7); g.fill(); g.fillRect(140, 90, 18, 120); g.fillStyle = '#8aa8c8'; g.beginPath(); g.arc(150, 85, 22, 0, 7); g.fill(); }), -2.6, 2.3, -1.97, off);
plane(0.75, 1.05, posterTex('فويتك', '#b8d0a8', (g) => { g.fillStyle = '#8a5a3a'; g.beginPath(); g.arc(150, 200, 85, 0, 7); g.fill(); g.beginPath(); g.arc(85, 130, 30, 0, 7); g.arc(215, 130, 30, 0, 7); g.fill(); g.fillStyle = '#5a6a34'; g.fillRect(95, 105, 110, 30); }), -1.6, 2.3, -1.97, off);
plane(0.75, 1.05, posterTex('حرب الحلويات', '#f0c8d0', (g) => { g.fillStyle = '#fbe4ec'; g.fillRect(80, 170, 140, 90); g.fillRect(105, 120, 90, 55); g.fillStyle = '#e89aa8'; g.beginPath(); g.arc(150, 112, 12, 0, 7); g.fill(); }), 1.6, 2.3, -1.97, off);
plane(0.75, 1.05, posterTex('أونودا', '#d8d0b0', (g) => { g.fillStyle = '#5a7a4a'; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(60 + i * 36, 260 - (i % 2) * 30, 40, 0, 7); g.fill(); } g.fillStyle = '#6a5a48'; g.fillRect(140, 140, 22, 90); }), 2.6, 2.3, -1.97, off);
const plantO = new THREE.Group(); plantO.position.set(3.3, 0, -1.4); off.add(plantO); mesh(new THREE.CylinderGeometry(0.25, 0.2, 0.45, 16), F(0xd8b8a0), 0, 0.22, 0, plantO); for (let i = 0; i < 7; i++) { const l = blob(0.18, F(0x8ab890), Math.cos(i) * 0.15, 0.6 + (i % 3) * 0.12, Math.sin(i) * 0.15, plantO, 0.6, 1.4, 0.4); l.rotation.z = Math.cos(i) * 0.5; }
const award = new THREE.Group(); award.position.set(-2.8, 1.25, -1.85); off.add(award); mesh(roundedBox(0.5, 0.06, 0.25, 0.02), F(0xb8a890), 0, -0.05, 0, award); mesh(roundedBox(0.16, 0.24, 0.02, 0.01), F(0xe8d48a, { rough: 0.3 }), 0, 0.1, 0, award); // silver-button dream frame
// ---------- big subscriber counter screen on the stage (ending) ----------
const cntC = document.createElement('canvas'); cntC.width = 1024; cntC.height = 400; const cntTex = new THREE.CanvasTexture(cntC); cntTex.colorSpace = THREE.SRGBColorSpace;
const counter = new THREE.Group(); counter.position.set(0, 4.3, -3.4); stage.add(counter); mesh(roundedBox(3.4, 1.4, 0.12, 0.06), F(0x3a3646), 0, 0, 0, counter); plane(3.2, 1.25, cntTex, 0, 0, 0.065, counter, true);
let _cnt = -1; function drawCounter(n, flash = 0) { if (n === _cnt && !flash) return; _cnt = n; const g = cntC.getContext('2d'); g.fillStyle = flash ? '#4a4258' : '#2e2a38'; g.fillRect(0, 0, 1024, 400); g.fillStyle = '#c8c0d8'; g.font = '70px Lalezar'; g.textAlign = 'center'; g.direction = 'rtl'; g.fillText('المشتركين الجداد', 512, 95);
  g.font = '230px Lalezar'; g.fillStyle = n >= 1000 ? '#a8e0b0' : '#f8e0a0'; g.fillText(String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]), 512, 340); cntTex.needsUpdate = true; }
drawCounter(0);
// gentle night lantern string for the trailer meeting
const PROPS2 = [beachBag, babyEgg, babyBlanket, pillow, novel, pen, cake, ...SIGNS, ...confetti, candle, rabPhone, takeCard];
