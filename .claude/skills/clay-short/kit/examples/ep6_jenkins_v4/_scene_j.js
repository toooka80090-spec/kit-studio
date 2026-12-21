
// ================= «حرب ودن جنكينز» — characters, props, sets =================
// ---------- costume helpers ----------
const tricorn = (p, col = 0x1a1a22, trim = 0xd6a83f) => { const h = new THREE.Group(); h.position.set(0, 0.2, -0.01); p.head.add(h); for (let i = 0; i < 3; i++) { const a = i * 2.094 + Math.PI / 2; const b = blob(0.17, F(col), Math.cos(a) * 0.12, 0.0, Math.sin(a) * 0.12, h, 1.25, 0.32, 0.55); b.rotation.y = -a; } blob(0.15, F(col), 0, 0.06, 0, h, 1, 0.6, 1); const tr = mesh(new THREE.TorusGeometry(0.2, 0.012, 6, 24), F(trim, { rough: 0.3 }), 0, 0.0, 0, h); tr.rotation.x = Math.PI / 2; return h; };
const morion = (p) => { const h = new THREE.Group(); h.position.set(0, 0.17, -0.01); p.head.add(h); const M = F(0xc8ccd4, { rough: 0.25 }); blob(0.2, M, 0, 0.04, 0, h, 1.05, 0.7, 1.0); const br = mesh(new THREE.TorusGeometry(0.22, 0.035, 8, 28), M, 0, -0.02, 0, h); br.rotation.x = Math.PI / 2; br.scale.set(1.25, 1, 1); const cr = blob(0.1, M, 0, 0.2, 0, h, 0.25, 0.9, 1.6); blob(0.05, F(0xc0302a), 0, 0.3, -0.02, h, 0.6, 1.4, 0.6); return h; };
const wig = (p) => { const W = F(0xf6f2ea); const g = new THREE.Group(); p.head.add(g); blob(0.225, W, 0, 0.1, -0.03, g, 1.05, 0.68, 1.0); for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) blob(0.065, W, sx * 0.2, 0.02 - i * 0.09, -0.04, g, 1, 0.9, 1); blob(0.07, W, 0, -0.05, -0.2, g); return g; };
const cravat = (p) => blob(0.07, F(0xfbf8f0), 0, 0.72, 0.15, p.g, 1.2, 0.9, 0.6);
const buttons = (p, col = 0xd6a83f) => { for (let i = 0; i < 3; i++) blob(0.018, F(col, { rough: 0.3 }), 0.06, 0.66 - i * 0.08, 0.15, p.g); };
const sword = () => { const g = new THREE.Group(); S.add(g); mesh(roundedBox(0.03, 0.75, 0.012, 0.005), F(0xdde2ea, { rough: 0.15 }), 0, 0.42, 0, g); mesh(roundedBox(0.16, 0.025, 0.03, 0.008), F(0xd6a83f, { rough: 0.3 }), 0, 0.04, 0, g); capsule(0.018, 0.08, F(0x5a2a1a), g).position.y = -0.04; return g; };

// ---------- characters ----------
const JEN = person({ shirt: 0x2a4a8a, pants: 0xf2eee4, skin: 0xf0c4a4, hair: 0xe8e4dc }); catchlights(JEN); S.add(JEN.g); const jenHat = tricorn(JEN); cravat(JEN); buttons(JEN);
const bandage = new THREE.Group(); JEN.head.add(bandage); { const b = mesh(new THREE.TorusGeometry(0.2, 0.035, 8, 28), F(0xfbf8f0), 0, 0.02, 0, bandage); b.rotation.set(0.25, 0, 1.25); blob(0.06, F(0xfbf8f0), -0.22, 0.0, 0.0, bandage, 0.6, 1, 1); } bandage.visible = false;
const CAP = person({ shirt: 0xc8a23a, pants: 0x8a1e22, skin: 0xd8a070, hair: 0x1a120c, mustache: true, beard: true, beardColor: 0x1a120c }); catchlights(CAP); S.add(CAP.g); morion(CAP); buttons(CAP, 0x8a1e22);
blob(0.1, F(0x8a1e22), 0, 0.42, 0, CAP.g, 1.75, 0.3, 1.45); // red sash
const capSword = sword();
const SPS = [0, 1, 2].map((i) => { const p = person({ shirt: [0xc8a23a, 0xb8922a, 0xc8a23a][i], pants: 0x8a1e22, skin: [0xd8a070, 0xc89060, 0xe0b080][i], hair: 0x1a120c, mustache: i !== 1 }); catchlights(p); morion(p); S.add(p.g); return p; });
const SAIL = [0, 1].map((i) => { const p = person({ shirt: [0xf2eee4, 0xe8e0d0][i], pants: [0x2a4a8a, 0x3a3a4a][i], skin: [0xf0c4a4, 0xe8b890][i], hair: [0x6a4a2a, 0x2a1e16][i] }); catchlights(p); blob(0.2, F(0xc0302a), 0.02, 0.16, -0.02, p.head, 1.1, 0.4, 1.05); S.add(p.g); return p; });
const RED = [0, 1, 2, 3].map((i) => { const p = person({ shirt: 0xc0302a, pants: 0xf2eee4, skin: [0xf0c4a4, 0xe8b890, 0xf0c0a0, 0xe0a878][i], hair: 0x5a3a22 }); catchlights(p); tricorn(p); cravat(p); S.add(p.g); return p; });
const ESP = [0, 1, 2, 3].map((i) => { const p = person({ shirt: [0xf2eee4, 0xf2eee4, 0xf2eee4, 0xf2eee4][i], pants: 0x2a4a8a, skin: [0xd8a070, 0xc89060, 0xe0b080, 0xd09868][i], hair: 0x1a120c, mustache: i % 2 === 0 }); catchlights(p); tricorn(p, 0x1a1a22, 0xc0302a); blob(0.1, F(0xc0302a), 0, 0.42, 0, p.g, 1.75, 0.3, 1.45); S.add(p.g); return p; });
const MPS = [0, 1, 2, 3, 4, 5].map((i) => { const p = person({ shirt: [0x3a3a5a, 0x5a2a3a, 0x2a4a3a, 0x4a3a2a, 0x2a3a5a, 0x5a4a2a][i], pants: 0x2a2a30, skin: [0xf0c4a4, 0xe8b890, 0xf0c0a0, 0xe0a878, 0xf4cbb0, 0xe8c0a0][i], hair: 0xcfcfcf, mustache: i % 3 === 0 }); catchlights(p); p.wig = wig(p); cravat(p); S.add(p.g); return p; });
const SPEAKER = person({ shirt: 0x1a1a22, pants: 0x1a1a22, skin: 0xf0c4a4, hair: 0xcfcfcf }); catchlights(SPEAKER); SPEAKER.wig = wig(SPEAKER); S.add(SPEAKER.g); blob(0.12, F(0x1a1a22), 0, 0.3, 0, SPEAKER.g, 2.2, 1.6, 1.6);
const PEOPLE = [JEN, CAP, ...SPS, ...SAIL, ...RED, ...ESP, ...MPS, SPEAKER];

// ---------- props ----------
const jar = new THREE.Group(); S.add(jar); { const gl = mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.24, 24, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xdff4ff, roughness: 0.05, transmission: 0.0, transparent: true, opacity: 0.22, side: THREE.DoubleSide }), 0, 0, 0, jar); gl.userData.ink = true;
  mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.05, 24), F(0xc8a050, { rough: 0.3 }), 0, 0.14, 0, jar); mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.015, 24), new THREE.MeshBasicMaterial({ color: 0xd8f0f8, transparent: true, opacity: 0.5 }), 0, -0.12, 0, jar).userData.ink = true; }
const ear = new THREE.Group(); jar.add(ear); { const Ek = F(0xf2b8a0); const r = mesh(new THREE.TorusGeometry(0.05, 0.022, 10, 20, Math.PI * 1.5), Ek, 0, 0, 0, ear); r.rotation.z = -0.6; blob(0.03, Ek, 0.01, -0.045, 0, ear, 0.9, 1.2, 0.7); blob(0.035, F(0xe89a88), 0.0, 0.0, -0.01, ear, 0.9, 1.2, 0.4); ear.position.y = -0.03; ear.scale.setScalar(2.0); }
const qmark = new THREE.Group(); S.add(qmark); { const T2 = canvasTex(128, 128, (g) => { g.fillStyle = '#ffd83a'; g.font = '110px Lalezar'; g.textAlign = 'center'; g.fillText('؟', 64, 110); }); const m = plane(0.16, 0.16, T2, 0, 0, 0, qmark, true); m.material.transparent = true; m.userData.ink = true; }
const bundle = blob(0.06, F(0xf2eee4), 0, -300, 0, S, 1.2, 0.8, 1); const sparkle = []; for (let i = 0; i < 6; i++) { const s = mesh(new THREE.OctahedronGeometry(0.025), new THREE.MeshBasicMaterial({ color: 0xfff6c0 }), 0, -300, 0, S); s.userData.ink = true; sparkle.push(s); }
const smoke = []; for (let i = 0; i < 26; i++) { const s = blob(1, new THREE.MeshBasicMaterial({ color: 0xf4f2ee, transparent: true, opacity: 0.8, depthWrite: false }), 0, -300, 0, S); s.userData.ink = true; s.userData.noplant = true; smoke.push(s); }
const flashes = []; for (let i = 0; i < 6; i++) { const f = blob(1, new THREE.MeshBasicMaterial({ color: 0xffd060, transparent: true, opacity: 0.9 }), 0, -300, 0, S); f.userData.ink = true; flashes.push(f); }
const papers = []; for (let i = 0; i < 18; i++) { const p = mesh(new THREE.PlaneGeometry(0.16, 0.2), new THREE.MeshBasicMaterial({ color: 0xfbf8ee, side: THREE.DoubleSide }), 0, -300, 0, S); p.userData.ink = true; papers.push(p); }
const starsP = []; for (let i = 0; i < 4; i++) { const s = mesh(new THREE.OctahedronGeometry(0.04), F(0xf8d84a, { glow: 0xf8c83a, glowI: 0.6 }), 0, -300, 0, S); starsP.push(s); }

// ---------- ships ----------
function ship({ hull = 0x1f3f6a, stripe = 0xd6a83f, sails = 0xfbf8f0, flag = ['#ffffff', '#c0302a'], scale = 1, masts = 2 } = {}) {
  const g = new THREE.Group(); S.add(g); g.scale.setScalar(scale); const H = F(hull);
  mesh(roundedBox(6.4, 1.0, 2.2, 0.08), H, 0, 0.55, 0, g); blob(1.1, H, 3.1, 0.75, 0, g, 1.2, 0.55, 0.95); // bow
  mesh(roundedBox(6.5, 0.12, 2.25, 0.05), F(stripe, { rough: 0.3 }), 0, 1.05, 0, g); const deck = mesh(roundedBox(6.2, 0.1, 2.0, 0.04), F(0xe8d8b8), 0, 1.2, 0, g); // deck
  mesh(roundedBox(1.4, 0.7, 2.0, 0.05), H, -2.6, 1.6, 0, g); // stern castle
  for (let i = 0; i < 5; i++) mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.1, 12), F(0x1a1a20), -1.8 + i * 0.9, 0.78, 1.1, g).rotation.x = Math.PI / 2; // gunports
  for (let i = 0; i < 9; i++) mesh(roundedBox(0.05, 0.3, 0.05, 0.01), F(stripe), -2.9 + i * 0.75, 1.35, 1.0, g); mesh(roundedBox(6.0, 0.04, 0.05, 0.01), F(stripe), 0, 1.5, 1.0, g); // rail
  const sailM = new THREE.MeshStandardMaterial({ color: sails, roughness: 0.9, side: THREE.DoubleSide });
  const ms = []; for (let k = 0; k < masts; k++) { const x = masts === 1 ? 0.3 : -0.9 + k * 2.4; const m = capsule(0.07, 4.2, F(0x6a4a34), g); m.position.set(x, 3.3, 0); for (let s = 0; s < 2; s++) { const sl = mesh(new THREE.PlaneGeometry(2.0 - s * 0.5, 1.3), sailM, x, 2.6 + s * 1.45, 0.05, g); sl.userData.sail = 1; ms.push(sl); } }
  const ft = canvasTex(64, 40, (c) => { c.fillStyle = flag[0]; c.fillRect(0, 0, 64, 40); c.fillStyle = flag[1]; c.fillRect(0, 14, 64, 12); c.fillRect(26, 0, 12, 40); }); const fl = plane(0.7, 0.45, ft, (masts === 1 ? 0.3 : 1.5) + 0.35, 5.6, 0, g, true); fl.material.side = THREE.DoubleSide; g.userData.flag = fl; g.userData.sails = ms;
  deck.geometry.computeBoundingBox(); g.userData.deckY = 1.2 + deck.geometry.boundingBox.max.y; return g;
}
const shipUK = ship({ hull: 0x1f3f6a, stripe: 0xd6a83f, flag: ['#ffffff', '#c0302a'] });
const shipES = ship({ hull: 0x8a1e22, stripe: 0xf0c040, flag: ['#f0c040', '#c0302a'], scale: 0.62, masts: 1 });
const shipES2 = ship({ hull: 0x8a1e22, stripe: 0xf0c040, flag: ['#f0c040', '#c0302a'], scale: 0.95 });
const shipUK2 = ship({ hull: 0x1f3f6a, stripe: 0xd6a83f, flag: ['#ffffff', '#c0302a'], scale: 0.95 });
const SHIPS = [shipUK, shipES, shipES2, shipUK2];

// ---------- SEA (zone 0) ----------
const sea = zone('sea', 0);
const water = mesh(new THREE.PlaneGeometry(200, 200), F(0x2fb4c8, { rough: 0.35 }), 0, 0.0, 0, sea); water.rotation.x = -Math.PI / 2; water.userData.ink = true;
const foam = []; { const r = rng(4); for (let i = 0; i < 70; i++) { const f = capsule(0.04, 0.6 + r() * 0.8, F(0xe8fbff), sea); f.rotation.z = Math.PI / 2; f.position.set((r() - 0.5) * 40, 0.03, -18 + r() * 26); f.userData.base = f.position.clone(); f.userData.noplant = true; foam.push(f); } }
const skyTex = canvasTex(8, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#6cc4ff'); gr.addColorStop(0.75, '#cfeeff'); gr.addColorStop(1, '#fff3d8'); g.fillStyle = gr; g.fillRect(0, 0, 8, 256); });
const skyM = mesh(new THREE.PlaneGeometry(200, 60), new THREE.MeshBasicMaterial({ map: skyTex, fog: false }), 0, 24, -60, sea); skyM.userData.ink = true;
for (let i = 0; i < 6; i++) { const r = rng(i + 50); const c = new THREE.Group(); c.position.set((r() - 0.5) * 60, 10 + r() * 8, -45); sea.add(c); for (let j = 0; j < 4; j++) { const b = blob(1.6 + r(), new THREE.MeshBasicMaterial({ color: 0xffffff }), (j - 1.5) * 1.8, r() * 0.6, 0, c, 1.3, 0.7, 0.6); b.userData.ink = true; } }
{ const isl = new THREE.Group(); isl.position.set(-14, 0, -30); sea.add(isl); blob(5, F(0x6cc46a), 0, -2.5, 0, isl, 1.6, 0.8, 1); blob(3.4, F(0xf0d890), 3, -2.3, 2, isl, 1.4, 0.75, 1); for (let i = 0; i < 4; i++) palm(isl, -2 + i * 1.6, 1.5 - i * 0.4, 3.4, 0.9); } // Cuba-ish island

// ---------- PARLIAMENT (zone 60) ----------
const parl = zone('parl', 60);
mesh(roundedBox(16, 0.3, 14, 0.02), F(0xe6cfa6), 0, -0.165, 0, parl); mesh(roundedBox(2.2, 0.02, 12, 0.005), F(0xa8323a), 0, 0.0, 0, parl); // light parquet + red runner
const parlWall = canvasTex(256, 256, (g) => { g.fillStyle = '#f6efe0'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#e8dcc4'; for (let x = 0; x < 256; x += 64) g.fillRect(x, 0, 6, 256); }); parlWall.wrapS = parlWall.wrapT = THREE.RepeatWrapping; parlWall.repeat.set(5, 2);
plane(16, 7, parlWall, 0, 3.5, -4.2, parl);
for (let i = 0; i < 4; i++) { const w2 = new THREE.Group(); w2.position.set(-4.5 + i * 3, 3.2, -4.15); parl.add(w2); mesh(roundedBox(1.4, 2.6, 0.1, 0.05), F(0xd8c8a0), 0, 0, 0, w2); const gl = mesh(roundedBox(1.1, 2.3, 0.05, 0.04), new THREE.MeshBasicMaterial({ color: 0xbfe6ff }), 0, 0, 0.04, w2); gl.userData.ink = true; mesh(roundedBox(1.12, 0.05, 0.06, 0.01), F(0xd8c8a0), 0, 0.3, 0.06, w2); }
const benchG = F(0x3f8f6a); for (const sx of [-1, 1]) for (let r = 0; r < 2; r++) { const b = new THREE.Group(); b.position.set(sx * (2.6 + r * 0.9), 0, 0); b.rotation.y = -sx * Math.PI / 2; parl.add(b); mesh(roundedBox(6, 0.45 + r * 0.35, 0.7, 0.08), benchG, 0, (0.45 + r * 0.35) / 2, 0, b); mesh(roundedBox(6, 0.6, 0.15, 0.05), benchG, 0, 0.75 + r * 0.35, -0.3, b); }
const sChair = new THREE.Group(); sChair.position.set(0, 0, -3.2); parl.add(sChair); mesh(roundedBox(1.2, 0.6, 0.9, 0.08), F(0x6a3a22), 0, 0.3, 0, sChair); mesh(roundedBox(1.2, 2.4, 0.2, 0.08), F(0x6a3a22), 0, 1.4, -0.4, sChair); mesh(roundedBox(1.4, 0.3, 0.3, 0.08), F(0xd6a83f, { rough: 0.3 }), 0, 2.7, -0.4, sChair);
const table = new THREE.Group(); table.position.set(0, 0, -0.8); parl.add(table); mesh(roundedBox(1.8, 0.08, 0.9, 0.03), F(0x6a3a22), 0, 0.82, 0, table); for (const [x, z] of [[-0.8, -0.38], [0.8, -0.38], [-0.8, 0.38], [0.8, 0.38]]) mesh(roundedBox(0.07, 0.82, 0.07, 0.02), F(0x5a2a1a), x, 0.41, z, table);
const mace = new THREE.Group(); mace.position.set(0, 0.9, -0.8); parl.add(mace); capsule(0.03, 1.1, F(0xd6a83f, { rough: 0.25 }), mace).rotation.z = Math.PI / 2; blob(0.09, F(0xd6a83f, { rough: 0.25 }), 0.62, 0, 0, mace);
// calendar on the wall (7 years flip)
const calC = document.createElement('canvas'); calC.width = 256; calC.height = 300; const calTex = new THREE.CanvasTexture(calC); calTex.colorSpace = THREE.SRGBColorSpace;
const cal = new THREE.Group(); cal.position.set(3.0, 3.4, -4.12); parl.add(cal); mesh(roundedBox(1.1, 1.3, 0.04, 0.02), F(0x3a3a44), 0, 0, 0, cal); plane(1.0, 1.18, calTex, 0, -0.02, 0.025, cal, true);
let _calY = 0; function drawCal(y) { if (y === _calY) return; _calY = y; const g = calC.getContext('2d'); g.fillStyle = '#fbf8f0'; g.fillRect(0, 0, 256, 300); g.fillStyle = '#c0302a'; g.fillRect(0, 0, 256, 70); g.fillStyle = '#fff'; g.font = '54px Lalezar'; g.textAlign = 'center'; g.fillText('سنة', 128, 54); g.fillStyle = '#2a2a34'; g.font = '120px Lalezar'; g.fillText(String(y).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]), 128, 220); calTex.needsUpdate = true; }
drawCal(1731);
// history book on the table (end)
const bookC = document.createElement('canvas'); bookC.width = 512; bookC.height = 340; const bookTex = new THREE.CanvasTexture(bookC); bookTex.colorSpace = THREE.SRGBColorSpace;
{ const g = bookC.getContext('2d'); g.fillStyle = '#f6ecd4'; g.fillRect(0, 0, 512, 340); g.fillStyle = '#d8c8a0'; g.fillRect(253, 0, 6, 340); g.fillStyle = '#5a3a22'; g.font = '44px Lalezar'; g.textAlign = 'center'; g.direction = 'rtl'; g.fillText('كتاب التاريخ', 384, 70); g.fillText('١٧٣٩ - ١٧٤٨', 384, 140); g.fillStyle = '#8a7a6a'; for (let y = 180; y < 320; y += 24) { g.fillRect(290, y, 190, 6); g.fillRect(30, y - 120, 190, 6); } g.fillStyle = '#c0302a'; g.beginPath(); g.ellipse(128, 260, 50, 60, 0, 0, 7); g.fill(); g.fillStyle = '#f6ecd4'; g.font = '60px Lalezar'; g.fillText('؟', 128, 280); bookTex.needsUpdate = true; }
const book = new THREE.Group(); S.add(book); mesh(roundedBox(1.0, 0.06, 0.7, 0.02), F(0x6a2a22), 0, 0, 0, book); plane(0.96, 0.64, bookTex, 0, 0.065, 0, book, true).rotation.x = -Math.PI / 2;
const PROPS = [jar, qmark, bundle, capSword, book, ...sparkle, ...smoke, ...flashes, ...papers, ...starsP];
