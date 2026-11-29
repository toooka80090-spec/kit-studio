// العالم لسلسلة مانسا موسى. الأرضيات: أرض أساسية عند y=-0.04، وكل طبقة فوقها عند y=0 مع polygonOffset
// متزايد (يمنع تداخل العمق = اهتزاز الأرضية). المجموعات: الصحراء (0)، مالي (-100)، شارع القاهرة (100)،
// قاعة السلطان (200)، الصرّاف (300)، غرفة الخريطة (400).
import { DECK } from './story.js';

export function build({ THREE, T, P, scene, M, add, box, tbox, toon, texM, rx }) {
  const world = new THREE.Group(); scene.add(world);
  const C = (c) => toon({ color: c });
  const cv = (w, h, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d')); return c; };
  const base = add(new THREE.PlaneGeometry(3000, 3000), C('#e8c48a'), 0, DECK - 0.04, 0, world, { cast: false }); base.rotation.x = -Math.PI / 2;
  const layer = (x0, x1, z0, z1, mat, k = 1) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), typeof mat === 'string' ? C(mat) : mat); m.material = m.material.clone(); m.material.polygonOffset = true; m.material.polygonOffsetFactor = -2 * k; m.material.polygonOffsetUnits = -8 * k;
    m.position.set((x0 + x1) / 2, DECK, (z0 + z1) / 2); m.rotation.x = -Math.PI / 2; m.receiveShadow = true; world.add(m); return m; };
  // ---------- الصحراء (0) ----------
  const rd = P.rng(5);
  for (let i = 0; i < 26; i++) { const a = rd() * Math.PI * 2, d = 30 + rd() * 200; const x = Math.cos(a) * d, z = Math.sin(a) * d - 20; if (Math.abs(z) < 12 && Math.abs(x) < 40) continue; const h = add(new THREE.SphereGeometry(8 + rd() * 22, 20, 10), C(i % 2 ? '#e2b878' : '#d8a868'), x, -2 - rd() * 3, z, world, { cast: false }); h.scale.y = 0.35; }
  for (let i = 0; i < 8; i++) { const a = rd() * Math.PI * 2, d = 500 + rd() * 200; add(new THREE.CylinderGeometry(50 + rd() * 40, 70 + rd() * 40, 30 + rd() * 40, 9), C('#c8946a'), Math.cos(a) * d, 10, Math.sin(a) * d, world, { cast: false }); }
  // ---------- مالي (-100) ----------
  layer(-140, -60, -40, 40, '#9ab85a', 1); layer(-140, -60, -26, -14, '#4f9ac0', 2);
  const mud = C('#b8784a'), mudD = C('#9a6038'), beam = C('#6a4428');
  const mosque = new THREE.Group(); mosque.position.set(-100, 0, -9); world.add(mosque);
  add(box(14, 6, 6), mud, 0, 3, 0, mosque); add(box(14.4, 0.4, 6.4), mudD, 0, 6.2, 0, mosque);
  for (const [x, h] of [[-5, 10], [0, 12], [5, 10]]) { add(box(2.4, h, 2.4), mud, x, h / 2, 3.1, mosque); const cone = add(new THREE.ConeGeometry(0.7, 1.6, 4), mudD, x, h + 0.8, 3.1, mosque); cone.rotation.y = Math.PI / 4; add(new THREE.SphereGeometry(0.3, 8, 6), C('#f4eedc'), x, h + 1.7, 3.1, mosque);
    for (let y = 2; y < h; y += 1.6) for (const dx of [-0.6, 0.6]) add(box(0.14, 0.14, 0.9), beam, x + dx, y, 4.6, mosque); }
  for (let x = -6.5; x <= 6.5; x += 1.3) { add(box(0.7, 1.2, 0.7), mud, x, 6.6, 2.7, mosque); for (let y = 1.5; y < 6; y += 1.5) add(box(0.12, 0.12, 0.8), beam, x, y, 3.3, mosque); }
  const baobab = (x, z, s = 1) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); world.add(g); add(new THREE.CylinderGeometry(0.9, 1.5, 6, 10), C('#8a7060'), 0, 3, 0, g); for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2, b = add(new THREE.CylinderGeometry(0.15, 0.3, 2.6, 6), C('#8a7060'), Math.cos(a) * 1.0, 6.6, Math.sin(a) * 1.0, g); b.rotation.set(Math.sin(a) * 0.6, 0, -Math.cos(a) * 0.6); add(new THREE.SphereGeometry(1.0, 8, 6), C('#6a9a48'), Math.cos(a) * 2.0, 7.8, Math.sin(a) * 2.0, g).scale.y = 0.6; } };
  baobab(-112, -4, 1.1); baobab(-86, 2, 0.9); baobab(-125, 10, 1.2); baobab(-74, -18, 1.0);
  const nug = []; { const r = P.rng(8); for (let i = 0; i < 40; i++) nug.push(add(new THREE.DodecahedronGeometry(0.08 + r() * 0.08, 0), C('#ffd628'), -104 + r() * 8, 0.04, -13.2 + r() * 2.6, world, { cast: false })); }
  // ---------- شارع القاهرة (100) ----------
  layer(80, 120, -6, 6, '#c8b898', 1);
  const stone = C('#e2d0aa'), stoneD = C('#c8b08a'), wood = C('#6a4428');
  const rh = P.rng(9);
  for (const s of [-1, 1]) { let x = 82; while (x < 118) { const w = 3.4 + rh() * 1.6, h = 7 + rh() * 5; const g = new THREE.Group(); g.position.set(x + w / 2, 0, s * 6.5); g.rotation.y = s > 0 ? Math.PI : 0; world.add(g);
      add(box(w - 0.1, h, 3), rh() < 0.5 ? stone : stoneD, 0, h / 2, 0, g); add(box(w * 0.5, 2.2, 0.08), wood, 0, 1.1, 1.52, g, { cast: false });
      add(box(w * 0.6, 1.6, 0.6), wood, 0, 4.2, 1.8, g); for (let k = 0; k < 5; k++) add(box(0.05, 1.5, 0.05), C('#3a2418'), -w * 0.25 + k * w * 0.125, 4.2, 2.12, g, { cast: false });
      add(box(w, 0.3, 3.2), stoneD, 0, h + 0.15, 0, g); x += w; } }
  for (const [x, z, h] of [[96, -30, 28], [108, -40, 34], [122, -26, 24]]) { add(new THREE.CylinderGeometry(1.0, 1.3, h, 10), stone, x, h / 2, z, world); add(new THREE.CylinderGeometry(1.5, 1.5, 0.6, 12), stoneD, x, h * 0.7, z, world); add(new THREE.ConeGeometry(1.0, 3, 10), stoneD, x, h + 1.5, z, world); }
  add(new THREE.SphereGeometry(7, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), stone, 102, 9, -34, world); add(box(16, 9, 12), stone, 102, 4.5, -34, world);
  const stall = (x, z, col) => { add(box(2.2, 0.9, 1.0), wood, x, 0.45, z, world); for (const dx of [-1, 1]) add(box(0.08, 2.4, 0.08), wood, x + dx, 1.2, z - 0.4, world); const aw = add(box(2.4, 0.06, 1.4), C(col), x, 2.4, z, world); aw.rotation.x = 0.2; for (let k = 0; k < 4; k++) add(new THREE.SphereGeometry(0.16, 8, 6), C(['#e8a03a', '#c0302c', '#7fb04a', '#f4e8c8'][k]), x - 0.7 + k * 0.45, 1.0, z, world); };
  stall(88, -3.6, '#c0302c'); stall(112, -3.6, '#2f6a8a'); stall(96, 3.8, '#d9a845');
  // ---------- قاعة السلطان (200) ----------
  layer(190, 210, -6, 6, '#7a2a2a', 1); layer(196, 204, -5, 3, '#c89a3a', 2);
  const hall = new THREE.Group(); hall.position.set(200, 0, 0); world.add(hall);
  for (let y = 0; y < 8; y += 0.6) { const c = Math.round(y / 0.6) % 2 ? '#e8d8b8' : '#4a3a3a'; add(box(20, 0.6, 0.6), C(c), 0, y + 0.3, -6, hall); for (const x of [-10, 10]) add(box(0.6, 0.6, 12), C(c), x, y + 0.3, 0, hall); }
  for (const x of [-6, 0, 6]) { const ar = add(new THREE.TorusGeometry(2, 0.35, 8, 24, Math.PI), C('#d9a845'), x, 4.5, -5.6, hall); add(box(4, 4.5, 0.1), C('#2a2228'), x, 2.25, -5.65, hall, { cast: false }); }
  add(box(4, 0.4, 3), C('#e8d8b8'), 0, 0.2, -4, hall); add(box(4.4, 0.4, 3.4), C('#4a3a3a'), 0, 0.0, -4, hall);
  add(box(1.6, 0.6, 1.0), C('#d9a845'), 0, 0.7, -4.3, hall); add(box(1.6, 1.8, 0.2), C('#d9a845'), 0, 1.6, -4.8, hall);
  const lamps = []; for (const x of [-4, 4]) { add(new THREE.CylinderGeometry(0.02, 0.02, 2.5, 4), C('#3a2a1a'), x, 6.75, -1, hall); lamps.push(add(new THREE.SphereGeometry(0.3, 10, 8), C('#ffd060'), x, 5.4, -1, hall, { cast: false })); }
  // ---------- الصرّاف (300) ----------
  layer(290, 310, -5, 5, '#a8906a', 1);
  const ex = new THREE.Group(); ex.position.set(300, 0, 0); world.add(ex);
  add(box(10, 5, 0.3), C('#d8c8a0'), 0, 2.5, -3.5, ex); add(box(3.6, 0.95, 1.4), wood, 0, 0.475, -1.6, ex);
  add(new THREE.CylinderGeometry(0.06, 0.08, 1.6, 8), C('#b8862a'), 0, 1.75, -1.6, ex);
  const sbeam = new THREE.Group(); sbeam.position.set(0, 2.55, -1.6); ex.add(sbeam); add(box(1.7, 0.08, 0.1), C('#b8862a'), 0, 0, 0, sbeam);
  const pans = []; for (const s of [-1, 1]) { const h = new THREE.Group(); h.position.set(s * 0.78, 0, 0); sbeam.add(h); add(box(0.02, 0.7, 0.02), C('#7a6a4a'), 0, -0.35, 0, h, { cast: false }); add(new THREE.CylinderGeometry(0.36, 0.32, 0.05, 20), C('#b8862a'), 0, -0.72, 0, h); pans.push(h); }
  const goldPile = add(new THREE.CylinderGeometry(0.22, 0.3, 0.2, 16), C('#ffd628'), 0, -0.6, 0, pans[0]);
  const silverPile = add(new THREE.ConeGeometry(0.38, 0.45, 16), C('#d8dce0'), 0, -0.47, 0, pans[1]);
  // ---------- غرفة الخريطة (400) ----------
  layer(390, 410, -5, 5, '#5a4030', 1);
  const mr = new THREE.Group(); mr.position.set(400, 0, 0); world.add(mr);
  add(box(10, 5, 0.3), C('#6a5a7a'), 0, 2.5, -3.5, mr); add(box(4.4, 0.1, 2.6), wood, 0, 0.9, -1.2, mr); add(box(4.2, 0.85, 2.4), wood, 0, 0.43, -1.2, mr);
  const mapC = cv(1024, 600, (g) => { g.fillStyle = '#f0e2bc'; g.fillRect(0, 0, 1024, 600); g.strokeStyle = '#8a6a3a'; g.lineWidth = 4; g.fillStyle = '#e4cc98';
    const land = (pts) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); g.stroke(); };
    land([[0, 0], [1024, 0], [1024, 180], [820, 200], [700, 260], [520, 230], [380, 280], [200, 230], [0, 260]]); land([[0, 360], [300, 330], [600, 360], [850, 330], [1024, 350], [1024, 600], [0, 600]]);
    g.strokeStyle = 'rgba(138,106,58,.5)'; g.lineWidth = 2; for (let i = 0; i < 16; i++) { g.beginPath(); g.moveTo(512, 300); g.lineTo(512 + Math.cos(i / 16 * 6.28) * 700, 300 + Math.sin(i / 16 * 6.28) * 700); g.stroke(); }
    const kx = 330, ky = 470; g.fillStyle = '#c0302c'; g.fillRect(kx - 30, ky - 10, 60, 70); g.fillStyle = '#7a4a2c'; g.beginPath(); g.arc(kx, ky - 30, 26, 0, 7); g.fill(); g.fillStyle = '#d9a845'; g.beginPath(); g.moveTo(kx - 24, ky - 50); g.lineTo(kx - 24, ky - 70); g.lineTo(kx - 12, ky - 58); g.lineTo(kx, ky - 74); g.lineTo(kx + 12, ky - 58); g.lineTo(kx + 24, ky - 70); g.lineTo(kx + 24, ky - 50); g.fill();
    g.fillStyle = '#ffd628'; g.strokeStyle = '#8a6a1a'; g.lineWidth = 3; g.beginPath(); g.arc(kx + 52, ky + 4, 18, 0, 7); g.fill(); g.stroke(); g.strokeStyle = '#8a6a1a'; g.beginPath(); g.moveTo(kx - 46, ky + 60); g.lineTo(kx - 40, ky - 60); g.stroke(); });
  const map = add(new THREE.PlaneGeometry(3.8, 2.2), texM(mapC, 1, 1), 0, 0.96, -1.2, mr, { cast: false }); map.rotation.x = -Math.PI / 2; map.material.polygonOffset = true; map.material.polygonOffsetFactor = -4; map.material.polygonOffsetUnits = -16;
  const mcand = []; for (const x of [-1.9, 1.9]) { add(new THREE.CylinderGeometry(0.05, 0.05, 0.3, 8), C('#f4eedc'), x, 1.1, -2.2, mr); mcand.push(add(new THREE.SphereGeometry(0.06, 8, 6), C('#ffcf50'), x, 1.3, -2.2, mr, { cast: false })); }
  // السحب
  const clouds = [];
  { const r = P.rng(90); for (let k = 0; k < 12; k++) { const c = document.createElement('canvas'); c.width = 600; c.height = 400; const pen = new T.Pen(c.getContext('2d')); pen.ol = 0;
      pen.g.translate(300, 200); pen.g.scale(1.4, 1.2); pen.g.translate(-300, -200); T.fxCloud(pen, k + 1);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.667), new THREE.MeshBasicMaterial({ map: P.tex(c), transparent: true, fog: false, depthWrite: false }));
      const a = r() * Math.PI * 2, d = 650 + r() * 250; m.position.set(Math.cos(a) * d, 120 + r() * 160, Math.sin(a) * d); m.scale.setScalar(160 + r() * 140); m.userData.ndSkip = true; m.renderOrder = -1; scene.add(m); clouds.push(m); } }
  function update(W, f) {
    const t = W.tilt || 0; sbeam.rotation.z = t; pans.forEach((h) => (h.rotation.z = -t));
    goldPile.scale.setScalar(W.goldPile ?? 1); silverPile.scale.setScalar(W.silverPile ?? 1);
    nug.forEach((n, i) => n.scale.setScalar(1 + 0.25 * Math.max(0, Math.sin(f * 0.15 + i * 1.7))));
    lamps.concat(mcand).forEach((l, i) => l.scale.setScalar(0.85 + 0.25 * Math.abs(Math.sin(f * 0.5 + i))));
  }
  return { update, light: () => {}, faceCamera: clouds };
}
