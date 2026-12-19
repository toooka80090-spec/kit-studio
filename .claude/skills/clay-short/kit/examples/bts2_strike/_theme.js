
// ================= COLOR THEMES (sets only — characters keep their episode colours) =================
const THEME = new URLSearchParams(location.search).get('theme') || 'A';
const TH = {
  A: { name: 'Candy Pop', stage: { 0x8a6a4a: 0x7fcfc4, 0x6a4a34: 0x6cbdb2, 0x5a3a5a: 0xf4908a, 0x3a2a1e: 0x5b4f8a, 0xb0202a: 0xe0608e, 0x3a3444: 0x5b4f8a, 0x4a3444: 0x5b4f8a, 0x8a7a52: 0xf0d890, 0xb08a52: 0xf4c860, 0x6a4a2a: 0x3a8ad0 },
       office: { 0xb8a890: 0xc8d8f0, 0xa8c8b8: 0xf4b8c8, 0x8a6a4a: 0xf4c860, 0x6a4a34: 0xe0a840, 0x6a8a7a: 0x7fcfc4, 0xd8b8a0: 0xf4908a },
       trailer: { 0x9a6a8a: 0xb88ad8 }, bg: { stage: 0xffe6f0, office: 0xeef2ff, trailer: 0x2c3a6a },
       sky: ['#8fd3ff', '#ffe0ef', '#ffc9a0'], dune: '#ffb894', pyr: '#ff9e7a', wall: ['#f2eefe', '#e6dffb'], vib: 1.12, lift: [0.02, 0.015, 0.035] },
  B: { name: 'Teal & Sunset', stage: { 0x8a6a4a: 0x2f8f96, 0x6a4a34: 0x287c82, 0x5a3a5a: 0xf6a04a, 0x3a2a1e: 0x1f4f58, 0xb0202a: 0x2a5f8f, 0x3a3444: 0x1f3f58, 0x4a3444: 0x1f3f58, 0x8a7a52: 0xf0c080, 0xb08a52: 0xf6c060, 0x6a4a2a: 0xf6a04a },
       office: { 0xb8a890: 0x2f8f96, 0xa8c8b8: 0xf6a04a, 0x8a6a4a: 0xf6c060, 0x6a4a34: 0xe0a040, 0x6a8a7a: 0x2a5f8f, 0xd8b8a0: 0xf6a04a },
       trailer: { 0x9a6a8a: 0x2f8f96 }, bg: { stage: 0xffe2c8, office: 0xe8f4f2, trailer: 0x1f3048 },
       sky: ['#ffb37a', '#ffd78a', '#ff9a6a'], dune: '#ffb060', pyr: '#f07a4a', wall: ['#e8f4f2', '#d4ebe8'], vib: 1.15, lift: [0, 0.01, 0.02] },
  C: { name: 'Bright Studio', stage: { 0x8a6a4a: 0xc9d6e6, 0x6a4a34: 0xb8c8dc, 0x5a3a5a: 0x3d6fe0, 0x3a2a1e: 0x2a3a6a, 0xb0202a: 0x3d6fe0, 0x3a3444: 0x2a3a6a, 0x4a3444: 0x2a3a6a, 0x8a7a52: 0xf8e0a0, 0xb08a52: 0xf8d040, 0x6a4a2a: 0xf8d040 },
       office: { 0xb8a890: 0xdfe6f0, 0xa8c8b8: 0x3d6fe0, 0x8a6a4a: 0xf8d040, 0x6a4a34: 0xe8b830, 0x6a8a7a: 0x3d6fe0, 0xd8b8a0: 0xf88a9a },
       trailer: { 0x9a6a8a: 0x3d6fe0 }, bg: { stage: 0xf4f6fb, office: 0xf6f8fc, trailer: 0x1e2a50 },
       sky: ['#ffffff', '#eef3ff', '#e4ecff'], dune: '#ffd24a', pyr: '#ff7aa0', wall: ['#ffffff', '#eef2f8'], vib: 1.1, lift: [0, 0, 0.01], shapes: true },
}[THEME];
function remapZone(z, map) { z.traverse((m) => { if (!m.isMesh || !m.material || !m.material.color || m.material.isMeshBasicMaterial) return; const h = m.material.color.getHex(); if (map[h] !== undefined) m.material = clay(map[h]); }); }
remapZone(stage, TH.stage); remapZone(off, TH.office); remapZone(tr, TH.trailer);
// repaint the stage backdrop (no more brown desert)
{ const g = backdropTex.image.getContext('2d'); const W = 1024, H = 512; const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, TH.sky[0]); gr.addColorStop(0.65, TH.sky[1]); gr.addColorStop(1, TH.sky[2]); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  if (TH.shapes) { [['#ffd24a', 160, 150, 90], ['#ff7aa0', 820, 120, 70], ['#6fb6ff', 560, 300, 120], ['#7fe0b0', 300, 380, 60]].forEach(([c, x, y, r]) => { g.fillStyle = c; g.globalAlpha = 0.85; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }); g.globalAlpha = 1; }
  else { g.fillStyle = '#fff6c8'; g.beginPath(); g.arc(780, 150, 70, 0, 7); g.fill(); g.fillStyle = TH.dune; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 64) g.lineTo(x, 380 + Math.sin(x / 120) * 30); g.lineTo(W, H); g.fill();
    g.fillStyle = TH.pyr; g.beginPath(); g.moveTo(150, 400); g.lineTo(260, 250); g.lineTo(370, 400); g.fill(); g.beginPath(); g.moveTo(330, 410); g.lineTo(410, 300); g.lineTo(490, 410); g.fill(); g.fillStyle = '#ffffff'; for (const [x, y] of [[200, 90], [520, 120]]) { g.beginPath(); g.ellipse(x, y, 70, 26, 0, 0, 7); g.fill(); } }
  backdropTex.needsUpdate = true; }
{ const g = offWall.image.getContext('2d'); g.fillStyle = TH.wall[0]; g.fillRect(0, 0, 256, 256); g.fillStyle = TH.wall[1]; for (let y = 0; y < 256; y += 64) g.fillRect(0, y, 256, 4); offWall.needsUpdate = true; }
