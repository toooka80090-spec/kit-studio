FACE.snore = { eye: ["dash", "dash"], brow: [0, -1], mouth: "o" };
FACE.stubborn = { eye: ["lid", "lid"], brow: [4, -3], mouth: "frown" };
FACE.squint = { eye: ["slit", "slit"], brow: [3, -2], mouth: "dash" };

// ---------------- شخصيات العصر الروماني (من تصميمنا)، مبنية على أدوات Pen / blob / face أعلاه ----------------
const STEEL = "#aeb6bf", BRASS = "#d9a845", LEATHER = "#7a4a2a";
export const OUTFITS = {
  legion: { tunic: "#b8322f", cape: "#8f2228", skin: SKIN, helmet: true, armor: true, spear: true, shield: true },
  old: { tunic: "#9c4a3c", cape: "#6e3330", skin: "#f3d6bb", helmet: "old", armor: true, spear: true, shield: false, beard: "#f4f1ea", brows: "#f4f1ea" },
  toga: { tunic: "#f1ead8", skin: "#f5c9a0", toga: "#6b3c8f", hair: "#3b2a20", stout: true },
  civA: { tunic: "#4f7fb8", skin: "#f5c9a0", hair: "#5a3b2a" },
  civB: { tunic: "#d9a441", skin: SKIN, hair: "#2b211c", dress: "#c25a7a" },
  civC: { tunic: "#5d8a3a", skin: "#c99067", hair: "#1e1714", stout: true },
  workA: { tunic: "#8a5d3b", skin: "#f5c9a0", cap: "#c2733a", apron: "#d8c9a6" },
  workB: { tunic: "#3f6a6f", skin: "#ecd0b6", cap: "#5b4a8a", moustache: "#4a3020" },
  egyA: { bob: true, tunic: "#f3ecd8", skin: "#c98a5a", bobc: "#16110d", collar: "#2f8f9a" },
  egyB: { bob: true, tunic: "#efe4c8", skin: "#b5774a", bobc: "#1c140f", collar: "#d9a845" },
  egyGuard: { bob: true, tunic: "#f3ecd8", skin: "#b97b4d", bobc: "#16110d", collar: "#c0302c", spear: true },
  egyDad: { bob: true, tunic: "#f3ecd8", skin: "#c48455", bobc: "#16110d", collar: "#2f8f9a", stout: true },
  egyMom: { bob: true, tunic: "#f6f0e0", skin: "#cf9263", bobc: "#120d0a", dress: "#f6f0e0", collar: "#d9a845" },
  scribe: { tunic: "#f3ecd8", skin: "#c48a5c", collar: "#6b8f3a", stout: true },
  pharaoh: { tunic: "#f3ecd8", skin: "#c48455", nemes: true, collar: "#d9a845" },
  persK: { tunic: "#6b2f8f", cape: "#3e1d5c", skin: "#e8b58c", hair: "#1a1410", beard: "#1a1410", brows: "#1a1410", crown: true },
  persS: { tunic: "#3d6e9e", skin: "#e2b088", hair: "#1a1410", beard: "#2a1d14", tiara: "#d9a441", spear: true },
  ausA: { tunic: "#8f7f4e", skin: "#f0c8a0", slouch: "#a08a5a" },
  ausB: { tunic: "#857548", skin: "#e8b890", slouch: "#9a845a", moustache: "#3a2618" },
  ausO: { tunic: "#6f6238", skin: "#f3d0ae", slouch: "#8a7448", moustache: "#c9b48a", stout: true, sam: true },
  farmer: { tunic: "#4f7fb8", skin: "#e8a878", slouch: "#e0c87a", beard: "#8a6a4a", apron: "#6a5a8a" },
  percy: { tunic: "#f4f3ee", skin: "#f3d0ae", hair: "#9a958c", glasses: true, stout: true, tie: "#2f4f9a" },
  cowork: { tunic: "#6b8fb8", skin: "#e8b890", hair: "#4a3020", moustache: "#4a3020", tie: "#b8322f" },
  percyOld: { tunic: "#5a6a8a", skin: "#f0cfb0", hair: "#e8e6e0", glasses: true, stout: true, tie: "#b8322f" },
  official: { tunic: "#f2efe6", skin: "#f6d6bc", pith: "#f4f0e4", moustache: "#8a5a3a", stout: true, tie: "#2f4f9a" },
  vnA: { tunic: "#5a7f9a", skin: "#e6b688", nonla: "#e8d29a" },
  vnB: { tunic: "#c2604a", skin: "#dcaa80", nonla: "#e0c88a", dress: "#3a5a4a" },
  vnC: { tunic: "#7a5a3a", skin: "#d6a078", nonla: "#d8c080", stout: true },
  frSold: { tunic: "#2f4f9a", skin: "#f3d0ae", bicorne: "#1e1a22", xbelt: true, moustache: "#4a3020", spear: true },
  frSold2: { tunic: "#2f4f9a", skin: "#e8c09a", bicorne: "#1e1a22", xbelt: true },
  savant: { tunic: "#4a3a5a", skin: "#f3d0ae", hair: "#e8e6e0", tophat: "#2a2228", cravat: true, glasses: true },
  savant2: { tunic: "#5a4a2a", skin: "#f0c8a0", hair: "#6a4a2a", tophat: "#3a2a20", cravat: true, moustache: "#6a4a2a" },
  napoleon: { tunic: "#6e7480", skin: "#f3d6bc", bicorne: "#151218", xbelt: false, sash: "#c0302c" },
  laborer: { tunic: "#e8dcc4", skin: "#b07850", turban: "#f4f0e6", dress: "#e8dcc4", moustache: "#1e1714" },
  brOff: { tunic: "#c0302c", skin: "#f6d6bc", bicorne: "#151218", blackCockade: true, xbelt: true, sash: "#d9a845", moustache: "#8a5a3a" },
  young: { tunic: "#2a2a34", skin: "#f6d6bc", hair2: "#8a6a4a", sideburn: true, cravat: true, stout: true },
  champ: { tunic: "#3a4a6a", skin: "#f0c8a0", hair2: "#1e1714", cravat: true, curls: "#1e1714" },
  brother: { tunic: "#5a3a2a", skin: "#f0c8a0", hair2: "#3a2a20", cravat: true, glasses: true, stout: true },
  musa: { tunic: "#f6efd8", cape: "#c8922a", skin: "#7a4a2c", crown: true, moustache: "#1a120c", sash: "#d9a845" },
  attend: { tunic: "#2f6a8a", skin: "#5e3620", turban: "#f4f0e6", spear: true, dress: "#2f6a8a" },
  attend2: { tunic: "#b8562a", skin: "#6a3e24", turban: "#e8c45a", dress: "#b8562a" },
  sultan: { tunic: "#3f7a4a", cape: "#8a2a2a", skin: "#d8a070", turban: "#ffffff", beard: "#2a1d14", sash: "#d9a845", stout: true },
  merchant: { tunic: "#8a5a3a", skin: "#c48455", turban: "#e8dcc4", moustache: "#2a1d14", stout: true, dress: "#8a5a3a" },
  merchant2: { tunic: "#4a6a8a", skin: "#b87a4e", turban: "#c0302c", beard: "#2a1d14" },
  mapper: { tunic: "#5a3a6a", skin: "#f3d0ae", hair2: "#8a7a6a", glasses: true, stout: true },
  persS2: { tunic: "#a8503a", skin: "#d9a27c", hair: "#1a1410", beard: "#2a1d14", tiara: "#e8dcc0", spear: true },
};
const slouchOn = (p, H, cx, hc, light, thick, ow, u, col) => {
  const by = hc - 0.6 * H.b, crown = blobPts(cx, by - 0.38 * H.b, { a: 0.82 * H.a, b: 0.5 * H.b, nTop: 2.6, nBot: 4, egg: 0.1, asym: 0, rot: 0, noise: 0.01, seed: 9 });
  const brim = ellPts(cx + 0.25 * H.a, by, 1.4 * H.a, 0.2 * H.b, 0, 360, 0, 40);
  p.shadedFill(brim, col, mul(col, [0.7, 0.66, 0.6]), light, H.a, 0.3); p.inkRing(brim, ow * 0.85, thick);
  p.shadedFill(crown, col, mul(col, [0.72, 0.68, 0.62]), light, H.a, 0.35); p.inkRing(crown, ow * 0.85, thick);
  p.clip(crown, () => p.stroke([[cx, by - 0.85 * H.b], [cx + 4 * u, by - 0.2 * H.b]], 3 * u, mul(col, [0.6, 0.55, 0.5])));
  p.band([[cx - 0.82 * H.a, by - 0.12 * H.b], [cx + 0.82 * H.a, by - 0.12 * H.b]], "#5a3b2a", 8 * u, 1.6 * u);
  const up = [[cx - 0.75 * H.a, by - 0.05 * H.b], [cx - 1.25 * H.a, by - 0.2 * H.b], [cx - 1.0 * H.a, by - 1.05 * H.b], [cx - 0.72 * H.a, by - 0.7 * H.b]];
  p.shadedFill(up, col, mul(col, [0.7, 0.66, 0.6]), light, 0.4 * H.a, 0.3); p.inkRing(up, ow * 0.85, thick);
  p.dot(cx - 0.92 * H.a, by - 0.55 * H.b, 5 * u, "#d9a845");
};
const pithOn = (p, H, cx, hc, light, thick, ow, u, col) => {
  const by = hc - 0.66 * H.b;
  const brim = ellPts(cx, by, 1.35 * H.a, 0.22 * H.b, 0, 360, 0, 40);
  p.shadedFill(brim, col, mul(col, [0.75, 0.73, 0.7]), light, H.a, 0.3); p.inkRing(brim, ow * 0.85, thick);
  const dome = ellPts(cx, by, 0.98 * H.a, 0.95 * H.b, 180, 360, 0, 40);
  p.shadedFill(dome, col, mul(col, [0.75, 0.73, 0.7]), light, H.a, 0.35); p.inkRing(dome, ow * 0.85, thick);
  p.band([[cx - 0.96 * H.a, by - 0.1 * H.b], [cx + 0.96 * H.a, by - 0.1 * H.b]], "#8a7a5a", 6 * u, 1.4 * u); p.dot(cx, by - 0.95 * H.b, 5 * u, col);
};
const nonlaOn = (p, H, cx, hc, light, thick, ow, u, col) => {
  const by = hc - 0.66 * H.b, pts = [[cx - 1.5 * H.a, by + 0.1 * H.b], [cx, by - 1.45 * H.b], [cx + 1.5 * H.a, by + 0.1 * H.b], [cx, by + 0.28 * H.b]];
  p.shadedFill(pts, col, mul(col, [0.72, 0.68, 0.6]), light, H.a, 0.35);
  p.clip(pts, () => { for (let i = 1; i < 5; i++) p.stroke([[cx - 1.5 * H.a * i / 5, by + 0.1 * H.b - 1.55 * H.b * (1 - i / 5) + 0.1 * H.b], [cx + 1.5 * H.a * i / 5, by + 0.1 * H.b - 1.55 * H.b * (1 - i / 5) + 0.1 * H.b]], 2 * u, mul(col, [0.7, 0.65, 0.55])); });
  p.inkRing(pts, ow * 0.85, thick);
};
const bicorneOn = (p, H, cx, hc, light, thick, ow, u, col, black = false) => {
  const by = hc - 0.62 * H.b, pts = [];
  for (let i = 0; i <= 24; i++) { const t = i / 24, x = cx - 1.45 * H.a + t * 2.9 * H.a; pts.push([x, by - Math.sin(t * Math.PI) * 0.95 * H.b - 0.06 * H.b]); }
  pts.push([cx + 1.45 * H.a, by + 0.08 * H.b], [cx, by + 0.18 * H.b], [cx - 1.45 * H.a, by + 0.08 * H.b]);
  p.shadedFill(pts, col, mul(col, [0.7, 0.7, 0.8]), light, H.a, 0.3); p.inkRing(pts, ow * 0.85, thick);
  p.stroke(pts.slice(0, 25), 3 * u, "#d9a845"); if (black) p.ell(cx + 0.35 * H.a, by - 0.55 * H.b, 10 * u, 10 * u, "#151218", 2 * u); else { p.ell(cx + 0.35 * H.a, by - 0.55 * H.b, 10 * u, 10 * u, "#2f4f9a", 2 * u); p.ell(cx + 0.35 * H.a, by - 0.55 * H.b, 6 * u, 6 * u, "#ffffff", 0); p.dot(cx + 0.35 * H.a, by - 0.55 * H.b, 3 * u, "#c0302c"); }
};
const tophatOn = (p, H, cx, hc, light, thick, ow, u, col) => {
  const by = hc - 0.62 * H.b; const brim = ellPts(cx, by, 1.2 * H.a, 0.16 * H.b, 0, 360, 0, 32);
  p.shadedFill(brim, col, mul(col, [0.7, 0.7, 0.8]), light, H.a, 0.3); p.inkRing(brim, ow * 0.85, thick);
  const cr = [[cx - 0.72 * H.a, by], [cx - 0.78 * H.a, by - 1.35 * H.b], [cx + 0.78 * H.a, by - 1.35 * H.b], [cx + 0.72 * H.a, by]];
  p.shadedFill(cr, col, mul(col, [0.7, 0.7, 0.8]), light, H.a, 0.3); p.inkRing(cr, ow * 0.85, thick); p.band([[cx - 0.74 * H.a, by - 0.18 * H.b], [cx + 0.74 * H.a, by - 0.18 * H.b]], "#7a2a3a", 7 * u, 1.4 * u);
};
const turbanOn = (p, H, cx, hc, light, thick, ow, u, col) => {
  const tb = blobPts(cx, hc - 0.72 * H.b, { a: 1.08 * H.a, b: 0.58 * H.b, nTop: 2.2, nBot: 3, egg: 0.1, asym: 0, rot: 0, noise: 0.02, seed: 8 });
  p.shadedFill(tb, col, mul(col, [0.8, 0.78, 0.76]), light, H.a, 0.3); p.clip(tb, () => { for (let i = -3; i <= 3; i++) p.stroke([[cx - 1.1 * H.a, hc - 0.7 * H.b + i * 0.14 * H.b], [cx + 1.1 * H.a, hc - 0.9 * H.b + i * 0.14 * H.b]], 2.5 * u, mul(col, [0.82, 0.8, 0.78])); }); p.inkRing(tb, ow * 0.85, thick);
};
const nemesOn = (p, H, cx, hc, light, thick, ow, u, back) => {
  const G = "#e3b23c", B = "#2f4f9a";
  if (back) {
    for (const s of [-1, 1]) {
      const pts = [[cx + s * 0.7 * H.a, hc - 0.4 * H.b], [cx + s * 1.28 * H.a, hc + 0.1 * H.b], [cx + s * 1.18 * H.a, hc + 1.6 * H.b], [cx + s * 0.72 * H.a, hc + 1.6 * H.b], [cx + s * 0.66 * H.a, hc + 0.4 * H.b]];
      p.gradFill(pts, G, mul(G, [0.72, 0.66, 0.6]), light);
      p.clip(pts, () => { for (let i = 0; i < 9; i++) p.band([[cx + s * 0.5 * H.a, hc - 0.3 * H.b + i * 0.24 * H.b], [cx + s * 1.5 * H.a, hc - 0.3 * H.b + i * 0.24 * H.b]], B, 0.1 * H.b, 0); });
      p.inkRing(pts, ow * 0.85, thick);
    }
    return;
  }
  const bp = ellPts(cx, hc - 0.32 * H.b, H.a * 1.1, H.b * 0.8, 180, 360, 0, 48);
  p.shadedFill(bp, G, mul(G, [0.7, 0.64, 0.6]), light, H.a, 0.4);
  p.clip(bp, () => { for (let i = -7; i <= 7; i++) p.band([[cx + i * 0.13 * H.a, hc - 1.3 * H.b], [cx + i * 0.17 * H.a, hc - 0.3 * H.b]], B, 0.075 * H.a, 0); });
  p.inkRing(bp, ow * 0.9, thick);
  p.band([[cx - H.a * 1.1, hc - 0.32 * H.b], [cx + H.a * 1.1, hc - 0.32 * H.b]], G, 7 * u, 1.8 * u, "round");
  p.ell(cx, hc - 0.5 * H.b, 5 * u, 9 * u, G, 1.8 * u); p.ell(cx, hc - 0.66 * H.b, 6 * u, 4 * u, G, 1.8 * u);
};
const crownOn = (p, H, cx, hc, light, thick, ow, u) => {
  const G = "#e8b93a", y0 = hc - 0.62 * H.b, y1 = hc - 1.75 * H.b, w = 0.78 * H.a, pts = [[cx - w, y0], [cx - w * 1.1, y1]];
  for (let i = 0; i <= 6; i++) { const x = cx - w * 1.1 + i * (2.2 * w / 6); pts.push([x, i % 2 ? y1 + 12 * u : y1 - 10 * u]); }
  pts.push([cx + w * 1.1, y1], [cx + w, y0]);
  p.shadedFill(pts, G, mul(G, [0.7, 0.62, 0.55]), light, w, 0.35); p.inkRing(pts, ow * 0.9, thick);
  p.band([[cx - w, y0 - 8 * u], [cx + w, y0 - 8 * u]], "#b8322f", 6 * u, 1.4 * u);
  for (let i = -2; i <= 2; i++) p.dot(cx + i * 0.35 * w, y0 - 8 * u, 2.4 * u, "#bfe6ff");
};
const tiaraOn = (p, H, cx, hc, light, thick, ow, u, col) => {
  const tb = blobPts(cx, hc - 0.95 * H.b, { a: 0.9 * H.a, b: 0.75 * H.b, nTop: 2.4, nBot: 3.2, egg: 0.25, asym: 0, rot: 0, noise: 0.01, seed: 5 });
  p.shadedFill(tb, col, mul(col, [0.72, 0.66, 0.6]), light, H.a, 0.35); p.inkRing(tb, ow * 0.85, thick);
  p.band([[cx - 0.98 * H.a, hc - 0.45 * H.b], [cx + 0.98 * H.a, hc - 0.45 * H.b]], mul(col, [0.75, 0.7, 0.65]), 7 * u, 1.6 * u, "round");
};

/** galea: قبة حديد، شريط جبهة نحاسي، واقيات خدود، عُرف أحمر عرضي */
const galea = (p, H, cx, hc, light, thick, ow, old, u) => {
  const crest = old ? "#8d4b3f" : "#d2372f", bowl = old ? "#8f8a7e" : STEEL;
  // العُرف (خلف أعلى القبة)
  const cy0 = hc - H.b * 0.98;
  const cr = ellPts(cx, cy0, 0.66 * 2 * H.a, 0.42 * 2 * H.b, 180, 360, 0, 40);
  cr.push([cx + 0.66 * 2 * H.a * 0.98, cy0 + 4 * u], [cx - 0.66 * 2 * H.a * 0.98, cy0 + 4 * u]);
  const crP = [...ellPts(cx, cy0 + 2 * u, 0.62 * 2 * H.a, 0.36 * 2 * H.b, 180, 360, 0, 40)];
  p.shadedFill(crP, crest, mul(crest, [0.7, 0.62, 0.7]), light, 0.62 * 2 * H.a, 0.3);
  p.clip(crP, () => { for (let i = -9; i <= 9; i++) p.stroke([[cx + i * 7.4 * u, cy0], [cx + i * 9.4 * u, cy0 - 0.62 * H.b * Math.cos(i / 11)]], 1.4 * u, mul(crest, [0.62, 0.55, 0.62])); });
  if (old) p.clip(crP, () => { for (let i = 0; i < 6; i++) p.ell(cx + (i - 3) * 22 * u, cy0 - 18 * u - (i % 2) * 10 * u, 9 * u, 5 * u, "#6f6a5e", 0); });
  p.inkRing(crP, ow * 0.85, thick);
  p.poly(rrect(cx - 10 * u, cy0 - 6 * u, cx + 10 * u, cy0 + 6 * u, 3 * u), BRASS, 2 * u);
  // القبة: غطاء أعلى الرأس
  const bandY = hc - H.b * 0.42;
  const bp = ellPts(cx, bandY, H.a * 1.05, H.b * 0.66, 180, 360, 0, 48);
  p.shadedFill(bp, bowl, mul(bowl, [0.62, 0.64, 0.72]), light, H.a, 0.4);
  p.clip(bp, () => {
    p.stroke(ellPts(cx - 20 * u, bandY - 0.3 * H.b, 0.25 * H.a, 0.18 * H.b, 200, 300, 0, 16), 4 * u, "#ffffff55");
    if (old) for (let i = 0; i < 9; i++) p.ell(cx + Math.sin(i * 2.3) * 0.8 * H.a, bandY - (0.08 + 0.5 * ((i * 0.37) % 1)) * H.b, (3 + (i % 3) * 2) * u, (2 + (i % 2)) * u, "#8a4b22", 0);
  });
  p.inkRing(bp, ow * 0.9, thick);
  p.band([[cx - H.a * 1.04, bandY], [cx + H.a * 1.04, bandY]], old ? "#a88a4a" : BRASS, 7 * u, 1.8 * u, "round");
  for (const s of [-1, 1]) p.dot(cx + s * 0.55 * H.a, bandY, 2.2 * u, "#fff3c4");
};
const cheeks = (p, H, cx, hc, light, ow, old, u) => {
  const bowl = old ? "#8f8a7e" : STEEL;
  for (const s of [-1, 1]) {
    const x0 = cx + s * 0.78 * H.a, x1 = cx + s * 1.07 * H.a, y0 = hc - H.b * 0.42, y1 = hc + H.b * 0.48;
    const pts = [[x0, y0], [x1, y0], [x1 - s * 0.04 * H.a, y1 - 0.1 * H.b], [x0 + s * 0.06 * H.a, y1], [x0 - s * 0.05 * H.a, (y0 + y1) / 2]];
    p.shadedFill(pts, bowl, mul(bowl, [0.62, 0.64, 0.72]), light, 0.2 * H.a, 0.3);
    p.poly(pts, null, ow * 0.8);
    p.dot((x0 + x1) / 2, (y0 + y1) / 2 - 0.05 * H.b, 2.2 * u, BRASS);
  }
};
const cobweb = (p, cx, cy, r, u) => {
  const g = p.g; g.save(); g.globalAlpha = 0.8;
  for (let i = 0; i < 7; i++) { const a = -Math.PI * (0.05 + 0.9 * i / 6); p.stroke([[cx, cy], [cx + Math.cos(a) * r, cy + Math.sin(a) * r]], 1.1 * u, "#f2f2f2"); }
  for (let k = 1; k <= 4; k++) { const rr = r * k / 4.3, pts = []; for (let i = 0; i < 7; i++) { const a = -Math.PI * (0.05 + 0.9 * i / 6); pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } p.stroke(pts, 1 * u, "#f2f2f2"); }
  g.restore();
};

/** شخصية رومانية بمواجهة الكاميرا. الخيارات: expr، blink، look، facing، seed، وضعيات الذراعين L/R، tilt، headTilt، bob، nohelmet، light */
export const romanFront = (p, key, opts = {}) => {
  const O = typeof key === "string" ? OUTFITS[key] : key;
  const { expr = "neutral", blink = 0, look = 0, facing = 0, seed = 3, L = "hang", R = O.spear ? "spear" : "hang", tilt = 0, headTilt = 0,
    bob = 0, nohelmet = false, light = rad(-120), web = false, step = 0 } = opts;
  const lid = lidOf(blink), skin = O.skin ?? SKIN;
  const H = headBlob(seed, 118, facing), W = 2 * H.a, HH = 2 * H.b, u = W / 100;
  const torsoL = O.stout ? 1.12 : 1.08, legsL = 1.38, sole = 975;
  const torsoBot = sole - legsL * HH - bob * HH, chin = torsoBot - torsoL * HH, hc = chin - H.b, hipY = torsoBot - 0.12 * HH;
  const thick = thickAngle(light), ow = 5 * u, cx = 300;
  const legCol = mix(O.tunic, INK, 0.62), armCol = mix(O.tunic, INK, 0.5);
  const helmet = !!O.helmet && !nohelmet, old = O.helmet === "old";
  p.rot = null;
  // ---- الرداء خلف كل شيء ----
  if (O.cape) {
    const cp = [[cx - 0.48 * W, chin + 0.08 * HH], [cx + 0.48 * W, chin + 0.08 * HH], [cx + 0.62 * W, sole - 0.55 * HH], [cx + 0.2 * W, sole - 0.45 * HH], [cx - 0.2 * W, sole - 0.5 * HH], [cx - 0.62 * W, sole - 0.55 * HH]];
    p.gradFill(cp, O.cape, mul(O.cape, [0.6, 0.6, 0.7]), light); p.inkRing(cp, ow * 0.8, thick);
  }
  // ---- الساقان ----
  const dress = !!O.dress;
  for (const side of [-1, 1]) {
    const up = Math.max(0, Math.sin(Math.PI * 2 * (step + (side > 0 ? 0.5 : 0)))) * 30 * (step ? 1 : 0);
    const hx = cx + side * 16 * u, fx = cx + side * 22 * u, fy = sole - 4 * u - up;
    p.stroke(curve([hx, hipY], [(hx + fx) / 2 + side * 2 * u, (hipY + fy) / 2], [fx, fy]), 5.8 * u, legCol);
    const sandal = O.helmet ? LEATHER : "#5a3b2a";
    p.stroke([[fx - side * 3 * u, fy], [fx + side * 13 * u, fy + 0.5 * u]], 7.5 * u + 3, INK);
    p.stroke([[fx - side * 3 * u, fy], [fx + side * 13 * u, fy + 0.5 * u]], 7.5 * u, sandal);
    if (O.helmet) for (let k = 1; k <= 3; k++) p.stroke([[fx - 4 * u, fy - k * 0.07 * HH], [fx + 4 * u, fy - k * 0.07 * HH - 2 * u]], 2 * u, LEATHER);
  }
  // ---- الجزء العلوي ----
  p.rot = tilt ? [rad(tilt), cx, hipY] : null;
  const T = { a: (0.4 * W) / 1.06 * (O.stout ? 1.12 : 1), b: 0.5 * (torsoBot - (chin - 0.25 * HH)), nTop: 2.2, nBot: 2.6, egg: O.stout ? 0.17 : 0.12, asym: 0.04 * facing, rot: 0, noise: 0.006, seed: seed + 7 };
  const tcx = cx + 3 * u * facing, tcy = torsoBot - T.b, tp = blobPts(tcx, tcy, T);
  const S = (side) => [tcx + side * 0.85 * T.a, chin + 0.12 * HH];
  const arm = (side, pose) => {
    const s = S(side), X = (k) => tcx + side * (T.a * 1.1 + k * u);
    switch (pose) {
      case "spear": return { pts: [s, [X(6), s[1] + 0.42 * HH], [X(10), s[1] + 0.2 * HH]], front: false };
      case "point": return { pts: [s, [X(28), s[1] - 0.02 * HH], [X(62), s[1] - 0.1 * HH]], front: false, finger: true };
      case "up": return { pts: [s, [X(14), s[1] - 0.3 * HH], [X(22), s[1] - 0.75 * HH]], front: false };
      case "wave": return { pts: [s, [X(16), s[1] - 0.2 * HH], [X(30 + 10 * Math.sin(opts.wv || 0)), s[1] - 0.62 * HH]], front: false };
      case "hip": return { pts: [s, [X(22), s[1] + 0.3 * HH], [tcx + side * T.a * 0.95, torsoBot - 0.3 * HH]], front: false };
      case "belly": return { pts: [s, [X(8), s[1] + 0.45 * HH], [tcx + side * 0.25 * T.a, torsoBot - 0.35 * HH]], front: true };
      case "temple": return { pts: [s, [X(26), s[1] + 0.05 * HH], [cx + side * (H.a + 16 * u), hc - 0.1 * HH]], front: false, swirl: true };
      case "lift": return { pts: [s, [X(20), s[1] - 0.25 * HH], [X(4), s[1] - 0.82 * HH]], front: false };
      case "shield": return { pts: [s, [X(4), s[1] + 0.4 * HH], [tcx + side * 0.6 * T.a, torsoBot - 0.1 * HH]], front: true };
      case "cross": return { pts: [s, [X(2), s[1] + 0.38 * HH], [tcx - side * 0.45 * T.a, s[1] + 0.32 * HH]], front: true };
      case "reach": { const lf = (opts.lift || 0) * 0.62 * HH; return { pts: [s, [X(42), s[1] - 0.12 * HH - lf * 0.6], [X(82), s[1] - 0.5 * HH - lf]], front: false }; }
      case "cheek": return { pts: [s, [X(16), s[1] + 0.05 * HH], [cx + side * (H.a + 2 * u), hc + 0.25 * H.b]], front: false };
      case "thumb": return { pts: [s, [X(20), s[1] + 0.12 * HH], [X(44), s[1] - 0.12 * HH]], front: false, thumb: true };
      default: return { pts: [s, [X(4), s[1] + 0.48 * HH], [X(3), chin + 1.04 * HH]], front: false };
    }
  };
  const arms = [arm(-1, L), arm(1, R)];
  const drawArm = (a) => {
    p.stroke(curve(a.pts[0], a.pts[1], a.pts[2]), 5.2 * u, armCol);
    const [hx, hy] = a.pts[2];
    p.dot(hx, hy, 5.5 * u);
    if (a.finger) { const dx = a.pts[2][0] - a.pts[1][0], dy = a.pts[2][1] - a.pts[1][1], l = Math.hypot(dx, dy); p.stroke([[hx, hy], [hx + dx / l * 14 * u, hy + dy / l * 14 * u]], 2.6 * u); }
    if (a.thumb) p.stroke([[hx, hy], [hx + Math.sign(hx - cx) * 6 * u, hy - 12 * u]], 2.6 * u);
  };
  // الرمح في الخلف
  if (O.spear && R === "spear") {
    const [hx, hy] = arms[1].pts[2], s0 = [hx + 2 * u, sole - 2 * u], s1 = [hx - 3 * u, 70];
    p.band([s0, s1], old ? "#6d5236" : "#8a5a34", 4.2 * u, 1.4 * u, "round");
    const tip = [[s1[0] - 7 * u, s1[1] + 6 * u], [s1[0], s1[1] - 34 * u], [s1[0] + 7 * u, s1[1] + 6 * u], [s1[0], s1[1] + 14 * u]];
    p.poly(tip, old ? "#8b7c6a" : "#c9cfd6", 2 * u);
    if (web) cobweb(p, s1[0] - 2 * u, s1[1] + 60 * u, 70 * u, u);
  }
  for (const a of arms) if (!a.front) drawArm(a);
  // الجذع
  if (dress) {
    const D = { a: 0.5 * W * 0.98, b: 0.5 * ((sole - 0.35 * HH) - (chin - 0.2 * HH)), nTop: 2.0, nBot: 3.0, egg: 0.35, asym: 0, rot: 0, noise: 0.006, seed: seed + 9 };
    const dp = blobPts(cx, sole - 0.35 * HH - D.b, D);
    p.gradFill(dp, O.dress, mul(O.dress, SH_CLOTH), light); p.inkRing(dp, ow, thick);
  }
  // التنورة / الشرائط تحت الجذع
  if (!dress) {
    const sk = [[tcx - 0.92 * T.a, torsoBot - 0.2 * HH], [tcx + 0.92 * T.a, torsoBot - 0.2 * HH], [tcx + 1.0 * T.a, torsoBot + 0.3 * HH], [tcx - 1.0 * T.a, torsoBot + 0.3 * HH]];
    p.gradFill(sk, O.tunic, mul(O.tunic, SH_CLOTH), light); p.poly(sk, null, ow * 0.8);
    if (O.armor) for (let i = -3; i <= 3; i++) { const x = tcx + i * 0.27 * T.a, st = [[x - 9 * u, torsoBot - 0.05 * HH], [x + 9 * u, torsoBot - 0.05 * HH], [x + 9 * u, torsoBot + 0.22 * HH], [x - 9 * u, torsoBot + 0.22 * HH]]; p.poly(st, old ? "#5e4632" : LEATHER, 1.6 * u); }
  }
  p.gradFill(tp, O.tunic, mul(O.tunic, SH_CLOTH), light);
  p.clip(tp, () => {
    if (O.armor) {
      const top = chin - 0.1 * HH, bot = torsoBot - 0.25 * HH, n = 5;
      for (let i = 0; i < n; i++) {
        const y0 = top + (bot - top) * i / n, y1 = top + (bot - top) * (i + 1) / n;
        const c = old ? (i % 2 ? "#8d8679" : "#9a9384") : (i % 2 ? "#a7b0ba" : "#bcc4cc");
        p.poly([[tcx - 1.5 * T.a, y0], [tcx + 1.5 * T.a, y0 + 3 * u], [tcx + 1.5 * T.a, y1 + 3 * u], [tcx - 1.5 * T.a, y1]], c, 1.8 * u);
      }
      p.band([[tcx - 1.4 * T.a, torsoBot - 0.2 * HH], [tcx + 1.4 * T.a, torsoBot - 0.2 * HH]], LEATHER, 0.08 * HH, 1.5 * u);
      for (let i = -2; i <= 2; i++) p.dot(tcx + i * 0.3 * T.a, torsoBot - 0.2 * HH, 2.4 * u, BRASS);
      if (old) for (let i = 0; i < 5; i++) p.ell(tcx + Math.sin(i * 1.7) * 0.7 * T.a, top + (bot - top) * ((i * 0.31) % 1), 6 * u, 3 * u, "#8a4b22", 0);
    } else {
      p.band([[tcx - 1.4 * T.a, torsoBot - 0.24 * HH], [tcx + 1.4 * T.a, torsoBot - 0.24 * HH]], O.apron ? "#5a3b2a" : "#e2c27a", 0.05 * HH, 1.2 * u);
      if (O.toga) p.band([[tcx - 1.0 * T.a, chin - 0.1 * HH], [tcx + 1.1 * T.a, torsoBot - 0.1 * HH]], O.toga, 0.16 * HH, 1.6 * u);
      if (O.apron) p.poly([[tcx - 0.55 * T.a, torsoBot - 0.2 * HH], [tcx + 0.55 * T.a, torsoBot - 0.2 * HH], [tcx + 0.6 * T.a, torsoBot + 0.2 * HH], [tcx - 0.6 * T.a, torsoBot + 0.2 * HH]], O.apron, 1.6 * u);
      p.stroke([[tcx - 0.2 * T.a, chin + 0.02 * HH], [tcx, chin + 0.16 * HH], [tcx + 0.2 * T.a, chin + 0.02 * HH]], 2 * u);
    }
  });
  p.inkRing(tp, ow, thick);
  if (O.armor) for (const s of [-1, 1]) { // صفائح الكتفين
    const sp = ellPts(tcx + s * 0.72 * T.a, chin + 0.1 * HH, 0.42 * T.a, 0.13 * HH, 180, 360, s * 8, 20);
    p.poly(sp, old ? "#9a9384" : "#c5ccd3", 1.8 * u);
  }
  if (O.moss) {/* محجوز */}
  for (const a of arms) if (a.front) drawArm(a);
  if (opts.bow) { // قوس على يد الذراع "point"
    const ai = R === "point" ? 1 : 0, a = arms[ai], side = ai ? 1 : -1, [hx, hy] = a.pts[2], tr = opts.tremble || 0;
    const top = [hx - side * 8 * u, hy - 0.62 * HH], bot = [hx - side * 8 * u, hy + 0.62 * HH], pull = [hx - side * (opts.draw ?? 0.38) * HH, hy + tr * u];
    p.stroke(curve(top, [hx + side * 0.3 * HH, hy], bot, 16), 5 * u + 4, INK); p.stroke(curve(top, [hx + side * 0.3 * HH, hy], bot, 16), 5 * u, "#8a5a34");
    p.stroke([top, pull, bot], 1.4 * u, "#f2ead6");
    if (opts.draw !== 0) { p.stroke([pull, [hx + side * 0.42 * HH, hy + tr * 1.4 * u]], 2.6 * u, "#6d4a2a"); p.poly([[hx + side * 0.42 * HH, hy + tr * 1.4 * u - 6 * u], [hx + side * 0.52 * HH, hy + tr * 1.4 * u], [hx + side * 0.42 * HH, hy + tr * 1.4 * u + 6 * u]], "#c9cfd6", 1.6 * u); }
    p.dot(pull[0], pull[1], 5 * u);
  }
  // الدرع في الأمام، تمسكه اليد اليسرى
  if (O.shield && L === "shield") {
    const sx = tcx - 0.55 * T.a, sy = torsoBot + 0.05 * HH, sw = 0.36 * W, sh = 0.78 * HH;
    const sp = rrect(sx - sw, sy - sh, sx + sw, sy + sh, 8 * u);
    p.gradFill(sp, "#c0302c", "#7d1d22", light);
    p.clip(sp, () => {
      p.band([[sx - sw, sy], [sx + sw, sy]], BRASS, 6 * u, 1.2 * u);
      p.band([[sx, sy - sh], [sx, sy + sh]], BRASS, 6 * u, 1.2 * u);
      for (const s of [-1, 1]) { p.stroke([[sx + s * 12 * u, sy - 14 * u], [sx + s * 34 * u, sy - 46 * u], [sx + s * 22 * u, sy - 44 * u], [sx + s * 46 * u, sy - 74 * u]], 3.5 * u, BRASS); p.stroke([[sx + s * 12 * u, sy + 14 * u], [sx + s * 34 * u, sy + 46 * u], [sx + s * 22 * u, sy + 44 * u], [sx + s * 46 * u, sy + 74 * u]], 3.5 * u, BRASS); }
      p.stroke(ellPts(sx - sw * 0.5, sy - sh * 0.7, sw * 0.3, sh * 0.1, 200, 320, 0, 10), 3 * u, "#ffffff44");
    });
    p.ell(sx, sy, 13 * u, 13 * u, "#e6c068", 2.2 * u);
    p.inkRing(sp, ow, thick);
  }
  // ---- الرأس ----
  const [cpx, cpy] = rotAbout([cx, chin], rad(tilt), [cx, hipY]);
  const Ah = tilt + headTilt;
  p.rot = Ah ? [rad(Ah), cx, chin, cpx - cx, cpy - chin] : null;
  if (helmet) galea(p, H, cx, hc, light, thick, ow, old, u);
  const hp = blobPts(cx, hc, H);
  if (O.hair && !helmet) { const hb = blobPts(cx, hc - 0.03 * HH, { ...H, a: H.a * 1.04, b: H.b * 1.05 }); p.poly(hb, O.hair, 0); }
  if (O.nemes) nemesOn(p, H, cx, hc, light, thick, ow, u, true);
  if (O.bob) for (const s of [-1, 1]) { const bp2 = [[cx + s * 0.55 * H.a, hc - 0.9 * H.b], [cx + s * 1.18 * H.a, hc - 0.3 * H.b], [cx + s * 1.16 * H.a, hc + 0.75 * H.b], [cx + s * 0.6 * H.a, hc + 0.8 * H.b]]; p.poly(bp2, O.bobc, ow * 0.85); }
  p.shadedFill(hp, skin, mul(skin, SH_SKIN), light, H.a);
  p.inkRing(hp, ow, thick);
  if (O.collar) { const cp = ellPts(cx, chin + 0.06 * HH, 0.62 * W, 0.2 * HH, 0, 180, 0, 30); cp.push([cx - 0.62 * W, chin + 0.06 * HH]); p.poly(cp, O.collar, 2 * u); p.stroke(ellPts(cx, chin + 0.06 * HH, 0.45 * W, 0.12 * HH, 10, 170, 0, 20), 3 * u, "#f3d27a"); }
  if (helmet) {
    const bandY = hc - H.b * 0.42, bp = ellPts(cx, bandY, H.a * 1.05, H.b * 0.66, 180, 360, 0, 48);
    p.shadedFill(bp, old ? "#8f8a7e" : STEEL, mul(old ? "#8f8a7e" : STEEL, [0.62, 0.64, 0.72]), light, H.a, 0.4);
    p.clip(bp, () => { p.stroke(ellPts(cx - 20 * u, bandY - 0.3 * H.b, 0.25 * H.a, 0.18 * H.b, 200, 300, 0, 16), 5 * u, "#ffffff66");
      if (old) for (let i = 0; i < 9; i++) p.ell(cx + Math.sin(i * 2.3) * 0.8 * H.a, bandY - (0.08 + 0.5 * ((i * 0.37) % 1)) * H.b, (4 + (i % 3) * 2) * u, (2.5 + (i % 2)) * u, "#8a4b22", 0); });
    p.poly(bp, null, ow * 0.9);
    p.band([[cx - H.a * 1.05, bandY], [cx + H.a * 1.05, bandY]], old ? "#a88a4a" : BRASS, 7 * u, 1.8 * u, "round");
    p.poly(rrect(cx - 4 * u, bandY - 0.55 * H.b, cx + 4 * u, bandY - 3 * u, 2 * u), old ? "#a88a4a" : BRASS, 1.5 * u);
    cheeks(p, H, cx, hc, light, ow, old, u);
  } else if (O.cap) hatOn(p, { hat: "cap", cap: O.cap, jacket: O.tunic }, hp, H, cx, hc, light, seed, facing, false);
  else if (O.hair) hatOn(p, { hat: "hair", hair: O.hair, jacket: O.tunic }, hp, H, cx, hc, light, seed, facing, false);
  else if (O.helmet && nohelmet) { // رأس عجوز أصلع بخصل بيضاء جانبية
    for (const s of [-1, 1]) p.ell(cx + s * 0.9 * H.a, hc - 0.1 * H.b, 0.22 * H.a, 0.3 * H.b, "#f4f1ea", 3 * u);
  }
  if (O.nemes) nemesOn(p, H, cx, hc, light, thick, ow, u, false);
  if (O.bob) { const tp2 = ellPts(cx, hc - 0.4 * H.b, H.a * 1.08, H.b * 0.72, 180, 360, 0, 40); p.shadedFill(tp2, O.bobc, mul(O.bobc, [0.8, 0.8, 0.9]), light, H.a, 0.3); p.inkRing(tp2, ow * 0.85, thick); p.stroke(ellPts(cx - 18 * u, hc - 0.75 * H.b, 0.3 * H.a, 0.15 * H.b, 200, 300, 0, 12), 4 * u, "#ffffff44"); }
  if (O.crown) crownOn(p, H, cx, hc, light, thick, ow, u);
  if (O.bicorne && !opts.nohat) bicorneOn(p, H, cx, hc, light, thick, ow, u, O.bicorne, !!O.blackCockade);
  if (O.tophat && !opts.nohat) tophatOn(p, H, cx, hc, light, thick, ow, u, O.tophat);
  if (O.turban) turbanOn(p, H, cx, hc, light, thick, ow, u, O.turban);
  if (O.hair2) { const hp2 = ellPts(cx, hc - 0.42 * H.b, 1.04 * H.a, 0.66 * H.b, 180, 360, 0, 36); p.shadedFill(hp2, O.hair2, mul(O.hair2, [0.8, 0.8, 0.9]), light, H.a, 0.3); p.inkRing(hp2, ow * 0.8, thick); if (O.sideburn) for (const s2 of [-1, 1]) p.ell(cx + s2 * 0.93 * H.a, hc - 0.05 * H.b, 0.12 * H.a, 0.3 * H.b, O.hair2, 1.6 * u); }
  if (O.curls) for (let i = 0; i < 7; i++) { const a = Math.PI * (1.05 + i / 6 * 0.9); p.ell(cx + Math.cos(a) * 0.95 * H.a, hc - 0.42 * H.b + Math.sin(a) * 0.7 * H.b, 0.26 * H.a, 0.24 * H.b, O.curls, 2 * u); }
  if (O.xbelt) { p.band([[cx - 0.42 * W, chin + 0.08 * HH], [cx + 0.38 * W, torsoBot - 0.25 * HH]], "#f4f0e6", 6 * u, 1.4 * u); p.band([[cx + 0.42 * W, chin + 0.08 * HH], [cx - 0.38 * W, torsoBot - 0.25 * HH]], "#f4f0e6", 6 * u, 1.4 * u); }
  if (O.sash) p.band([[cx - 0.46 * W, torsoBot - 0.32 * HH], [cx + 0.46 * W, torsoBot - 0.32 * HH]], O.sash, 9 * u, 1.4 * u);
  if (O.cravat) { p.poly([[cx - 12 * u, chin + 0.02 * HH], [cx + 12 * u, chin + 0.02 * HH], [cx + 6 * u, chin + 0.22 * HH], [cx - 6 * u, chin + 0.22 * HH]], "#f6f2ea", 1.6 * u); }
  if (O.pith && !opts.nohat) pithOn(p, H, cx, hc, light, thick, ow, u, O.pith);
  if (O.nonla) nonlaOn(p, H, cx, hc, light, thick, ow, u, O.nonla);
  if (O.slouch && !opts.nohat) slouchOn(p, H, cx, hc, light, thick, ow, u, O.slouch);
  if (O.sam) p.band([[cx - 0.5 * W, chin + 0.1 * HH], [cx + 0.45 * W, torsoBot - 0.2 * HH]], "#5a3b2a", 6 * u, 1.4 * u);
  if (O.tiara) tiaraOn(p, H, cx, hc, light, thick, ow, u, O.tiara);
  if (O.beard) {
    const bd = blobPts(cx + 6 * u * facing, hc + 0.85 * H.b, { a: 0.62 * H.a, b: 0.75 * H.b, nTop: 2.4, nBot: 1.6, egg: -0.35, asym: 0, rot: 0, noise: 0.02, seed: seed + 4 });
    p.shadedFill(bd, O.beard, mul(O.beard, [0.86, 0.86, 0.92]), light, 0.6 * H.a, 0.3);
    p.clip(bd, () => { for (let i = -3; i <= 3; i++) p.stroke([[cx + i * 9 * u, hc + 0.45 * H.b], [cx + i * 7 * u, hc + 1.35 * H.b]], 1.2 * u, "#c9c4bb"); });
    p.inkRing(bd, ow * 0.8, thick);
  }
  faceFront(p, cx, hc, W, expr, facing, look, lid, helmet, skin, O.beard ? O.beard : O.moustache, !!O.stout);
  if (O.glasses) { const gx = cx + 7 * u * facing; for (const s2 of [-1, 1]) p.stroke(ellPts(gx + s2 * 13 * u, hc, 10.5 * u, 9.5 * u, 0, 360, 0, 24), 2.6 * u, INK); p.stroke([[gx - 2.5 * u, hc - 2 * u], [gx + 2.5 * u, hc - 2 * u]], 2.4 * u, INK); }
  if (O.tie) { p.poly([[cx - 4 * u, chin + 0.04 * HH], [cx + 4 * u, chin + 0.04 * HH], [cx + 6 * u, chin + 0.45 * HH], [cx, chin + 0.55 * HH], [cx - 6 * u, chin + 0.45 * HH]], O.tie, 1.6 * u); }
  if (opts.yolk) { const yp = blobPts(cx + 6 * u, hc - 4 * u, { a: 0.85 * H.a, b: 0.75 * H.b, nTop: 2, nBot: 2, egg: 0, asym: 0, rot: 0, noise: 0.12, seed: 4 }); p.poly(yp, "#fff6dc", 2 * u); p.ell(cx + 10 * u, hc + 2 * u, 0.32 * H.a, 0.28 * H.b, "#f5b820", 2 * u); p.dot(cx - 6 * u, hc - 6 * u, 4 * u, "#ffffff"); for (const d of [-20, 4, 26]) p.ell(cx + d * u, hc + 0.75 * H.b + Math.abs(d) * 0.3 * u, 4 * u, 9 * u, "#fff6dc", 1.4 * u); }
  if (opts.nobrow) for (const s of [-1, 1]) { const F = FACE[expr], x = cx + 7 * u * facing + s * 13 * u, by = hc - 20 * u; p.ell(x, by + (F.brow[0] + F.brow[1]) / 2 * u, 12 * u, 6.5 * u, skin, 0); }
  if (O.brows && !opts.nobrow) for (const s of [-1, 1]) p.ell(cx + 7 * u * facing + s * 14 * u, hc - 20 * u, 11 * u, 5 * u, O.brows, 2 * u);
  if (O.beard) { // إعادة رسم الفم فوق اللحية للأفواه المفتوحة
    if (expr === "shock" || expr === "snore") p.ell(cx + 8 * u * facing, hc + 22 * u, 6 * u, 7 * u, "#5a1e28", 2 * u);
  }
  p.rot = null;
  if (arms.some((a) => a.swirl)) { // دوامة "مجنون" بجانب الصدغ
    const a = arms.find((x) => x.swirl), [hx, hy] = a.pts[2], ph = opts.swirl || 0, pts = [];
    for (let i = 0; i < 40; i++) { const t = i / 40 * Math.PI * 4 + ph, r = (4 + i * 0.7) * u; pts.push([hx + Math.cos(t) * r, hy - 40 * u + Math.sin(t) * r]); }
    p.stroke(pts, 3 * u, "#ffffff"); p.stroke(pts, 1.4 * u, INK);
  }
};

/** بطاقة خوذة منفصلة (مرفوعة عن الجندي العجوز) */
export const helmetCard = (p) => {
  const H = headBlob(3, 118, 0), u = 2 * H.a / 100, hc = 560, light = rad(-120), thick = thickAngle(light), ow = 5 * u;
  galea(p, H, 300, hc, light, thick, ow, true, u);
  const bandY = hc - H.b * 0.42, bp = ellPts(300, bandY, H.a * 1.05, H.b * 0.66, 180, 360, 0, 48);
  // الداخل الداكن الظاهر من الأسفل
  p.ell(300, bandY, H.a * 1.05, 0.12 * H.b, "#2a221e", 0);
  p.shadedFill(bp, "#8f8a7e", mul("#8f8a7e", [0.62, 0.64, 0.72]), light, H.a, 0.4);
  p.clip(bp, () => { for (let i = 0; i < 9; i++) p.ell(300 + Math.sin(i * 2.3) * 0.8 * H.a, bandY - (0.08 + 0.5 * ((i * 0.37) % 1)) * H.b, (4 + (i % 3) * 2) * u, (2.5 + (i % 2)) * u, "#8a4b22", 0); });
  p.poly(bp, null, ow * 0.9);
  p.band([[300 - H.a * 1.05, bandY], [300 + H.a * 1.05, bandY]], "#a88a4a", 7 * u, 1.8 * u, "round");
  cheeks(p, H, 300, hc, light, ow, true, u);
};

/** ZZZ للحارس النائم */
export const fxZ = (p, t) => {
  const g = p.g; g.save(); g.font = "900 120px Arial Black, Arial"; g.lineJoin = "round";
  for (let i = 0; i < 3; i++) {
    const k = (t + i / 3) % 1, x = 220 + i * 70 + Math.sin(k * 6) * 20, y = 700 - k * 500, s = 0.5 + k * 0.7;
    g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha = Math.min(1, (1 - k) * 2.5);
    g.lineWidth = 16; g.strokeStyle = INK; g.strokeText("Z", 0, 0); g.fillStyle = "#ffffff"; g.fillText("Z", 0, 0); g.restore();
  }
  g.restore();
};
/** ورقة شجر تسقط */
export const fxLeaf = (p, col) => { p.poly([[300, 380], [420, 470], [300, 620], [180, 470]], col, 14); p.stroke([[300, 400], [300, 600]], 8); };
/** نفخة سحابة غبار (k من 0 إلى 1 للنمو) */
export const fxDust = (p, k, col = "#e8dcc4") => {
  const g = p.g; g.save(); g.globalAlpha = Math.max(0, 1 - k * k);
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, r = 90 + 150 * k; p.ell(300 + Math.cos(a) * r, 520 + Math.sin(a) * r * 0.6, 120 + 60 * k, 100 + 50 * k, col, 12); }
  p.ell(300, 520, 170 + 110 * k, 140 + 80 * k, col, 0);
  g.restore();
};
export const fxDrip = (p) => p.ell(300, 500, 40, 64, "#9fd4ff", 10);
export const fxWood = (p, seed) => { p.poly([[200, 420], [400, 400], [420, 560], [230, 600]], "#5b3d22", 14); p.stroke([[240, 450], [380, 440]], 6, "#3a2614"); p.ell(330, 520, 26, 18, "#4d7a32", 0); };

export const headCenter = (seed = 3) => { const H = headBlob(seed, 118, 0), HH = 2 * H.b; return 975 - 1.38 * HH - 1.08 * HH - H.b; };

// ---------------- حيوانات (قط، كلب، أبو منجل) ----------------
const furStripes = (p, pts, cx, y0, y1, col, n, u) => p.clip(pts, () => { for (let i = 0; i < n; i++) { const y = y0 + (y1 - y0) * (i + 0.5) / n; for (const s of [-1, 1]) p.stroke([[cx + s * 160 * u, y - 10 * u], [cx + s * 95 * u, y + 6 * u], [cx + s * 60 * u, y + 14 * u]], 9 * u, col); } });
export const catCard = (p, o = {}) => {
  const { col = "#ec9a3e", stripe = "#c06a22", belly = "#fbe7c8", blink = 0, look = 0, mood = "calm", tail = 0, lick = 0, collar = "#d9a845", seed = 1, hop = 0 } = o;
  const light = rad(-120), thick = thickAngle(light), u = 1, ow = 9, cx = 300, sole = 975 - hop;
  // الذيل
  const tp = []; for (let i = 0; i <= 24; i++) { const t = i / 24; tp.push([cx + 110 + 110 * t + 28 * Math.sin(tail + t * 2), sole - 30 - 330 * t * t + 20 * Math.sin(tail * 1.3 + t * 4) * t]); }
  p.stroke(tp, 46 + 2 * ow, INK); p.stroke(tp, 46, col); p.stroke(tp.slice(18), 46, stripe);
  // الجسم
  const by = sole - 230, bp = blobPts(cx, by, { a: 175, b: 230, nTop: 2.0, nBot: 2.8, egg: 0.32, asym: 0, rot: 0, noise: 0.008, seed: seed + 3 });
  p.shadedFill(bp, col, mul(col, SH_SKIN), light, 175);
  furStripes(p, bp, cx, by - 120, by + 160, stripe, 4, 1);
  p.clip(bp, () => p.ell(cx, by + 40, 80, 170, belly, 0));
  p.inkRing(bp, ow, thick);
  // الأقدام الأمامية
  for (const s of [-1, 1]) { if (lick > 0 && s > 0) continue; p.ell(cx + s * 52, sole - 18, 46, 30, belly, ow * 0.8); p.stroke([[cx + s * 52 - 10, sole - 30], [cx + s * 52 - 10, sole - 8]], 3, INK); p.stroke([[cx + s * 52 + 10, sole - 30], [cx + s * 52 + 10, sole - 8]], 3, INK); }
  // الرأس
  const hc = sole - 560 + (lick ? 20 : 0), tl = (look * 10), H = { a: 190, b: 150, nTop: 2.3, nBot: 2.2, egg: -0.12, asym: 0, rot: 0, noise: 0.006, seed: seed + 11 };
  for (const s of [-1, 1]) { const ep = [[cx + s * 55, hc - 120], [cx + s * 175, hc - 255], [cx + s * 178, hc - 40]]; p.poly(ep, col, ow); p.poly([[cx + s * 85, hc - 115], [cx + s * 162, hc - 205], [cx + s * 160, hc - 80]], "#f6a6a6", 0); }
  const hp = blobPts(cx, hc, H);
  p.shadedFill(hp, col, mul(col, SH_SKIN), light, 190);
  p.clip(hp, () => { for (const dx of [-40, 0, 40]) p.stroke([[cx + dx, hc - 150], [cx + dx * 0.6, hc - 95]], 12, stripe); p.ell(cx, hc + 75, 105, 70, belly, 0); });
  p.inkRing(hp, ow, thick);
  if (collar) { p.band([[cx - 120, hc + 145], [cx + 120, hc + 145]], collar, 22, 3, "round"); p.ell(cx, hc + 170, 16, 16, collar, 3); }
  // العينان
  const lidK = mood === "smug" ? Math.max(0.45, blink) : mood === "wide" ? 0 : blink;
  for (const s of [-1, 1]) {
    const ex = cx + s * 70 + tl, ey = hc - 5, rxE = 40, ryE = mood === "wide" ? 52 : 46;
    p.ell(ex, ey, rxE, ryE, "#cfe36a", 5);
    p.ell(ex + look * 12, ey, mood === "wide" ? 20 : 11, ryE * 0.78, INK, 0);
    p.dot(ex + look * 12 - 8, ey - 16, 6, "#ffffff");
    if (lidK > 0) { const lp = ellPts(ex, ey, rxE + 3, ryE + 3, 180, 360, 0, 24); const yy = ey - ryE - 3 + (2 * ryE + 6) * lidK; const cl = lp.map(([x, y]) => [x, Math.min(y + (2 * ryE + 6) * lidK, yy)]); p.poly([...lp, ...cl.reverse()], col, 0); p.stroke(ellPts(ex, ey, rxE, ryE, 180, 360, 0, 20).map(([x, y]) => [x, y + 2 * ryE * lidK]), 5, INK); }
  }
  // الأنف والفم والشوارب
  p.poly([[cx - 20 + tl, hc + 48], [cx + 20 + tl, hc + 48], [cx + tl, hc + 70]], "#f08a9a", 4);
  if (lick) { p.ell(cx + tl, hc + 100, 22, 30 * lick, "#f06a82", 4); }
  p.stroke([[cx - 38 + tl, hc + 92], [cx - 18 + tl, hc + 102], [cx + tl, hc + 72], [cx + 18 + tl, hc + 102], [cx + 38 + tl, hc + 92]], 5, INK);
  for (const s of [-1, 1]) for (const k of [-1, 0, 1]) p.stroke([[cx + s * 70 + tl, hc + 70 + k * 12], [cx + s * 200 + tl, hc + 55 + k * 30]], 3, INK);
  if (lick > 0) { const px = cx + 40 + tl, py = hc + 125 + 30 * (1 - lick); p.stroke([[cx + 120, by - 40], [px + 20, py + 40]], 52 + 2 * ow * 0.8, INK); p.stroke([[cx + 120, by - 40], [px + 20, py + 40]], 52, col); p.ell(px, py, 44, 32, belly, ow * 0.8); }
};
export const dogCard = (p, o = {}) => {
  const { col = "#a86b3a", belly = "#ecd2a8", blink = 0, look = 0, tail = 0, seed = 2, step = 0 } = o;
  const light = rad(-120), thick = thickAngle(light), ow = 9, cx = 300, sole = 975;
  const tp = [[cx + 140, sole - 260], [cx + 200 + 30 * Math.sin(tail), sole - 360], [cx + 230 + 50 * Math.sin(tail), sole - 470]];
  p.stroke(curve(tp[0], tp[1], tp[2]), 34 + 2 * ow, INK); p.stroke(curve(tp[0], tp[1], tp[2]), 34, col);
  for (const s of [-1, 1]) { const up = step ? Math.max(0, Math.sin(Math.PI * 2 * (step + (s > 0 ? 0.5 : 0)))) * 30 : 0; p.stroke([[cx + s * 60, sole - 160], [cx + s * 62, sole - 30 - up]], 40 + 2 * ow, INK); p.stroke([[cx + s * 60, sole - 160], [cx + s * 62, sole - 30 - up]], 40, col); p.ell(cx + s * 64, sole - 22 - up, 36, 24, belly, ow * 0.8); }
  const by = sole - 300, bp = blobPts(cx, by, { a: 170, b: 170, nTop: 2.2, nBot: 2.4, egg: 0.2, asym: 0, rot: 0, noise: 0.008, seed: seed + 3 });
  p.shadedFill(bp, col, mul(col, SH_SKIN), light, 170); p.clip(bp, () => p.ell(cx, by + 40, 80, 130, belly, 0)); p.inkRing(bp, ow, thick);
  const hc = sole - 610, H = { a: 165, b: 140, nTop: 2.2, nBot: 2.0, egg: -0.1, asym: 0, rot: 0, noise: 0.006, seed: seed + 11 }, hp = blobPts(cx, hc, H);
  p.shadedFill(hp, col, mul(col, SH_SKIN), light, 165); p.inkRing(hp, ow, thick);
  for (const s of [-1, 1]) { const ep = blobPts(cx + s * 165, hc + 40, { a: 52, b: 115, nTop: 2, nBot: 2, egg: 0.3, asym: 0, rot: s * 0.25, noise: 0.01, seed: seed + s + 20 }); p.shadedFill(ep, "#6e3f1e", mul("#6e3f1e", SH_SKIN), light, 52); p.inkRing(ep, ow * 0.8, thick); }
  p.ell(cx, hc + 70, 85, 60, belly, ow * 0.8);
  p.ell(cx, hc + 40, 28, 20, INK, 0); p.dot(cx - 8, hc + 34, 5, "#ffffff");
  p.ell(cx, hc + 118, 20, 26, "#f06a82", 4);
  for (const s of [-1, 1]) { const ex = cx + s * 62, ey = hc - 30; p.ell(ex, ey, 26, 30, "#ffffff", 5); p.ell(ex + look * 9, ey + 3, 13, 15, INK, 0); p.dot(ex + look * 9 - 5, ey - 5, 4, "#ffffff"); if (blink > 0) p.ell(ex, ey, 28, 32 * blink, col, 0); }
  p.band([[cx - 120, hc + 150], [cx + 120, hc + 150]], "#c0302c", 20, 3, "round");
};
export const ibisCard = (p, o = {}) => {
  const { step = 0, peck = 0, blink = 0 } = o;
  const light = rad(-120), thick = thickAngle(light), ow = 9, cx = 300, sole = 975;
  for (const s of [-1, 1]) { const up = Math.max(0, Math.sin(Math.PI * 2 * (step + (s > 0 ? 0.5 : 0)))) * 40; p.stroke([[cx + s * 30, sole - 330], [cx + s * 36 + up * 0.6, sole - 170 - up], [cx + s * 34, sole - 10 - up]], 12, INK); p.stroke([[cx + s * 34, sole - 10 - up], [cx + s * 70, sole - 6 - up]], 10, INK); }
  const by = sole - 430, bp = blobPts(cx, by, { a: 160, b: 120, nTop: 2.0, nBot: 2.4, egg: 0.25, asym: 0, rot: -0.15, noise: 0.008, seed: 7 });
  p.shadedFill(bp, "#f7f4ee", mul("#f7f4ee", [0.8, 0.82, 0.9]), light, 160);
  p.clip(bp, () => p.ell(cx + 150, by - 10, 90, 140, "#2a2230", 0)); p.inkRing(bp, ow, thick);
  const ny = by - 60, hx = cx - 60 - peck * 30, hy = sole - 740 + peck * 200;
  p.stroke(curve([cx - 90, ny], [cx - 150, ny - 120], [hx, hy], 14), 30 + 2 * ow * 0.8, INK); p.stroke(curve([cx - 90, ny], [cx - 150, ny - 120], [hx, hy], 14), 30, "#2a2230");
  p.ell(hx, hy, 50, 44, "#2a2230", ow * 0.8);
  p.stroke(curve([hx - 40, hy + 20], [hx - 110, hy + 50], [hx - 140, hy + 170], 16), 24, INK); p.stroke(curve([hx - 40, hy + 20], [hx - 110, hy + 50], [hx - 140, hy + 170], 16), 14, "#6a6070");
  p.dot(hx - 10, hy - 10, 9, blink ? "#2a2230" : "#ffffff"); p.dot(hx - 12, hy - 10, 4, INK);
};
export const heartFx = (p, col = "#e8435a") => { const pts = []; for (let i = 0; i <= 40; i++) { const t = i / 40 * Math.PI * 2; pts.push([300 + 160 * Math.pow(Math.sin(t), 3), 470 - (130 * Math.cos(t) - 50 * Math.cos(2 * t) - 20 * Math.cos(3 * t) - 10 * Math.cos(4 * t))]); } p.poly(pts, col, 14); p.stroke([[220, 400], [250, 360]], 14, "#ffffff99"); };

/** إيمو جانبي (الرأس يساراً). run: 0..1 جري، step: طور الخطوة، hat: قبعة جندي */
export const emuCard = (p, o = {}) => { p.g.save(); p.g.translate(300, 975); p.g.scale(0.82, 0.82); p.g.translate(-300 + 80, -975); emuCard0(p, o); p.g.restore(); };
const emuCard0 = (p, o = {}) => {
  const { step = 0, run = 0, blink = 0, mood = "calm", look = 0, hat = false, peck = 0, seed = 1 } = o;
  const light = rad(-120), thick = thickAngle(light), ow = 9, sole = 975, lean = run * 0.35;
  const BODY = "#5e4433", FUR = "#8a6a52", NECK = "#6f7fa0", FACE = "#86a8dc", LEG = "#7a7068";
  const bx = 330 - run * 20, byy = 500 + run * 40;
  // الساقان
  const legs = [];
  for (const s of [0, 0.5]) {
    const ph = (step + s) % 1, sw = Math.sin(ph * Math.PI * 2), lift = Math.max(0, Math.cos(ph * Math.PI * 2)) * (40 + run * 90);
    const hip = [bx + (s ? 25 : -15), byy + 90], foot = [bx + (s ? 25 : -15) - sw * (50 + run * 170), sole - 10 - lift], knee = [(hip[0] + foot[0]) / 2 + 45, (hip[1] + foot[1]) / 2 + 10];
    legs.push([hip, knee, foot, s]);
  }
  for (const [hip, knee, foot, s] of legs) { const c = s ? LEG : mul(LEG, [0.75, 0.75, 0.8]); p.stroke([hip, knee, foot], 30 + 2 * ow * 0.8, INK); p.stroke([hip, knee, foot], 30, c); for (const d of [-1, 0, 1]) { p.stroke([foot, [foot[0] - 45, foot[1] + 4 + d * 14]], 12 + 6, INK); p.stroke([foot, [foot[0] - 45, foot[1] + 4 + d * 14]], 12, c); } }
  // الجسم: كتلة ريش أشعث
  const bp = blobPts(bx, byy, { a: 185, b: 135, nTop: 2.2, nBot: 2.0, egg: -0.1, asym: 0.1, rot: -lean * 0.6, noise: 0.05, seed: seed + 4 });
  p.shadedFill(bp, BODY, mul(BODY, [0.7, 0.68, 0.72]), light, 185);
  p.clip(bp, () => { let rs = (seed + 9) * 9301 % 233280; const r = () => (rs = (rs * 9301 + 49297) % 233280) / 233280; for (let i = 0; i < 34; i++) { const x = bx - 170 + r() * 340, y = byy - 120 + r() * 240; p.stroke([[x, y], [x + 28, y + 36]], 7, i % 2 ? FUR : mul(BODY, [0.75, 0.75, 0.8])); } });
  p.inkRing(bp, ow, thick);
  // الذيل الأشعث
  for (let i = 0; i < 5; i++) p.stroke([[bx + 170, byy - 30 + i * 18], [bx + 225, byy - 10 + i * 26]], 14, i % 2 ? FUR : BODY);
  // الرقبة والرأس
  const nb = [bx - 120, byy - 60], hx = bx - 175 - run * 120 - peck * 40, hy = byy - 290 + run * 150 + peck * 220, nm = [bx - 210 - run * 40, byy - 160 + run * 60];
  p.stroke(curve(nb, nm, [hx + 10, hy + 20], 14), 48 + 2 * ow * 0.8, INK); p.stroke(curve(nb, nm, [hx + 10, hy + 20], 14), 48, NECK);
  p.clip(blobPts(hx, hy, { a: 200, b: 200, nTop: 2, nBot: 2, egg: 0, asym: 0, rot: 0, noise: 0, seed: 1 }), () => {});
  const hp = blobPts(hx, hy, { a: 62, b: 52, nTop: 2.2, nBot: 2.2, egg: 0.1, asym: -0.15, rot: 0, noise: 0.03, seed: seed + 2 });
  p.shadedFill(hp, "#3e3028", mul("#3e3028", [0.8, 0.8, 0.85]), light, 62);
  p.clip(hp, () => p.ell(hx - 15, hy + 12, 46, 34, FACE, 0));
  p.inkRing(hp, ow * 0.9, thick);
  // المنقار
  p.poly([[hx - 50, hy + 6], [hx - 118, hy + 18], [hx - 52, hy + 30]], "#3a302c", 6);
  // العين
  const ex = hx - 12, ey = hy - 6, ry = mood === "wide" ? 26 : 22;
  p.ell(ex, ey, 22, ry, "#fff6e0", 5); p.ell(ex - 4 + look * 6, ey + 2, mood === "wide" ? 12 : 9, mood === "wide" ? 14 : 12, INK, 0); p.dot(ex - 8 + look * 6, ey - 5, 4, "#ffffff");
  const lid = mood === "smug" ? Math.max(0.5, blink) : blink;
  if (lid > 0) { p.poly([...ellPts(ex, ey, 24, ry + 2, 180, 360, 0, 16), [ex + 24, ey - ry - 2 + (2 * ry + 4) * lid], [ex - 24, ey - ry - 2 + (2 * ry + 4) * lid]], "#3e3028", 0); p.stroke([[ex - 24, ey - ry + (2 * ry) * lid], [ex + 24, ey - ry + (2 * ry) * lid]], 5, INK); }
  if (mood === "smug") p.stroke([[ex - 26, ey - ry - 10], [ex + 22, ey - ry - 4]], 6, INK);
  if (hat) { const H = { a: 52, b: 44 }; slouchOn(p, H, hx + 4, hy - 8, light, thick, 7, 0.55, "#a08a5a"); }
};

// ---------------- مؤثرات المايكروويف ----------------
export const popcornFx = (p, seed = 1) => { let r = seed * 9301 % 233280; const R = () => (r = (r * 9301 + 49297) % 233280) / 233280; const pts = []; for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, rr = 150 + R() * 70; pts.push([300 + Math.cos(a) * rr, 500 + Math.sin(a) * rr * 0.85]); } const sm = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; sm.push(a, [(a[0] + b[0]) / 2 + (R() - 0.5) * 40, (a[1] + b[1]) / 2 + (R() - 0.5) * 40]); } p.poly(sm, "#fffaf0", 16); p.ell(300 + (R() - 0.5) * 60, 560, 40, 26, "#f0c060", 0); p.stroke([[230, 430], [270, 470]], 10, "#e8e0d0"); };
export const gooFx = (p, t = 0) => { p.poly([[160, 380], [440, 380], [450, 520], [150, 520]], "#7a4a28", 14); p.ell(240, 400, 60, 18, "#9a6a40", 0); for (const [x, l] of [[200, 120], [290, 190], [380, 90]]) { const L = l * (0.7 + 0.3 * t); p.stroke([[x, 510], [x, 510 + L]], 34 + 28, "#241726"); p.stroke([[x, 510], [x, 510 + L]], 34, "#7a4a28"); p.ell(x, 520 + L, 24, 30, "#7a4a28", 12); } p.poly([[150, 420], [210, 420], [210, 520], [150, 520]], "#c0302c", 10); };
export const waveFx = (p, t) => { for (let k = 0; k < 3; k++) { const r = 60 + ((t + k / 3) % 1) * 220, a = 1 - ((t + k / 3) % 1); p.g.save(); p.g.globalAlpha = a; p.stroke(ellPts(300, 500, r, r, -50, 50, 0, 20), 16, "#7fd8ff"); p.g.restore(); } };
export const splatFx = (p, t) => { const k = Math.min(1, t * 2.5); const pts = []; for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, rr = (i % 2 ? 120 : 230) * k; pts.push([300 + Math.cos(a) * rr, 500 + Math.sin(a) * rr]); } p.poly(pts, "#fff6dc", 14); p.ell(300, 500, 90 * k, 80 * k, "#f5b820", 12); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + 0.3; p.ell(300 + Math.cos(a) * 330 * t, 500 + Math.sin(a) * 300 * t, 22, 22, i % 2 ? "#f5b820" : "#fff6dc", 8); } };
export const walletFx = (p, t = 0) => { p.poly([[120, 420], [480, 420], [500, 700], [100, 700]], "#6a4028", 16); p.poly([[120, 420], [300, 470], [480, 420], [480, 380], [120, 380]], "#8a5a38", 14); p.stroke([[140, 600], [460, 600]], 6, "#4a2a18"); };
export const mothFx = (p, t) => { const f = Math.sin(t * 40) * 0.5 + 0.6; for (const s of [-1, 1]) p.poly([[300, 500], [300 + s * 150, 420 - 60 * f], [300 + s * 170, 540], [300 + s * 60, 580]], "#d8ccb0", 12); p.ell(300, 510, 26, 70, "#8a7a60", 12); p.stroke([[290, 445], [250, 370]], 6, "#241726"); p.stroke([[310, 445], [350, 370]], 6, "#241726"); };

/** فار جانبي (الرأس يساراً). notail: ذيل مقطوع. run: جري. */
export const ratCard = (p, o = {}) => { p.g.save(); p.g.translate(300, 975); p.g.scale(0.86, 0.86); p.g.translate(-300 + 60, -975); ratCard0(p, o); p.g.restore(); };
const ratCard0 = (p, o = {}) => {
  const { step = 0, run = 0, blink = 0, mood = "calm", notail = false, col = "#8c8290", seed = 1, sit = 0 } = o;
  const light = rad(-120), thick = thickAngle(light), ow = 10, sole = 975, BEL = "#d8ccd0";
  const bx = 330, by = sole - 190 - sit * 60;
  // الذيل
  if (!notail) { const tp = []; for (let i = 0; i <= 24; i++) { const t = i / 24; tp.push([bx + 140 + 120 * t, sole - 70 - 160 * t * (0.6 + 0.4 * Math.sin(t * 4 + step * 6.28 + run)) - 30 * t]); } p.stroke(tp, 26 + 2 * ow * 0.8, INK); p.stroke(tp.map((q2, i) => q2), 26 - 0, "#f0a0b0"); }
  else { p.ell(bx + 165, sole - 95, 22, 18, "#f0a0b0", ow * 0.8); p.stroke([[bx + 150, sole - 105], [bx + 180, sole - 85]], 6, "#ffffff"); }
  // الأرجل
  for (const s of [0, 0.5]) for (const fx of [-90, 90]) { const ph = (step + s + (fx > 0 ? 0.25 : 0)) % 1, sw = Math.sin(ph * Math.PI * 2) * (20 + run * 50), lift = Math.max(0, Math.cos(ph * Math.PI * 2)) * 25 * run; p.ell(bx + fx + sw, sole - 20 - lift, 38, 20, "#f0a0b0", ow * 0.8); }
  // الجسم
  const bp = blobPts(bx, by, { a: 200, b: 140, nTop: 2.2, nBot: 2.0, egg: -0.25, asym: 0.15, rot: -0.05 - run * 0.1, noise: 0.01, seed: seed + 3 });
  p.shadedFill(bp, col, mul(col, [0.72, 0.7, 0.78]), light, 200); p.clip(bp, () => p.ell(bx - 30, by + 90, 150, 70, BEL, 0)); p.inkRing(bp, ow, thick);
  // الرأس
  const hx = bx - 190 + run * -20, hy = by - 70 + run * 30;
  const hp = blobPts(hx, hy, { a: 120, b: 95, nTop: 2.2, nBot: 2.2, egg: 0.35, asym: -0.5, rot: 0.1, noise: 0.01, seed: seed + 5 });
  for (const [ex, ey, r] of [[hx + 55, hy - 95, 62], [hx + 5, hy - 105, 50]]) { p.ell(ex, ey, r, r, col, ow * 0.8); p.ell(ex, ey + 4, r * 0.6, r * 0.6, "#f0a0b0", 0); }
  p.shadedFill(hp, col, mul(col, [0.72, 0.7, 0.78]), light, 120); p.inkRing(hp, ow * 0.9, thick);
  p.ell(hx - 112, hy + 18, 18, 15, "#f06a82", 5);
  for (const k of [-1, 0, 1]) p.stroke([[hx - 85, hy + 25 + k * 8], [hx - 170, hy + 15 + k * 22]], 4, INK);
  const ex = hx - 30, ey = hy - 18, lid = mood === "smug" ? Math.max(0.5, blink) : blink;
  p.ell(ex, ey, 24, 26, "#ffffff", 5); p.ell(ex - 6, ey + 2, 12, 15, INK, 0); p.dot(ex - 10, ey - 5, 4, "#ffffff");
  if (lid > 0) { p.poly([[ex - 26, ey - 28], [ex + 26, ey - 28], [ex + 26, ey - 28 + 54 * lid], [ex - 26, ey - 28 + 54 * lid]], col, 0); p.stroke([[ex - 26, ey - 26 + 52 * lid], [ex + 26, ey - 26 + 52 * lid]], 5, INK); }
  if (mood === "smug") p.stroke([[hx - 95, hy + 50], [hx - 60, hy + 58], [hx - 40, hy + 48]], 5, INK);
  p.poly([[hx - 78, hy + 52], [hx - 66, hy + 52], [hx - 72, hy + 70]], "#ffffff", 3);
};
export const tailFx = (p) => { const tp = []; for (let i = 0; i <= 20; i++) { const t = i / 20; tp.push([150 + 300 * t, 500 + Math.sin(t * 9) * 60]); } p.stroke(tp, 30 + 16, INK); p.stroke(tp, 30, "#f0a0b0"); };
export const pileFx = (p, n = 30) => { let r = 7; const R2 = () => (r = (r * 9301 + 49297) % 233280) / 233280; for (let i = 0; i < n; i++) { const x0 = 120 + R2() * 360, y0 = 960 - R2() * (220 + n * 6) * (1 - Math.abs(x0 - 300) / 300), a = R2() * 6.28, tp = []; for (let k = 0; k <= 10; k++) { const t = k / 10; tp.push([x0 + Math.cos(a) * 120 * t, y0 + Math.sin(a) * 60 * t + Math.sin(t * 8) * 14]); } p.stroke(tp, 16 + 10, INK); p.stroke(tp, 16, "#f0a0b0"); } };
export const coinFx = (p) => { p.ell(300, 500, 160, 160, "#d9a845", 16); p.ell(300, 500, 110, 110, "#f0c860", 8); p.stroke([[260, 450], [300, 420], [300, 590]], 16, "#9a7020"); };

export const qmarkFx = (p) => { p.stroke([[220, 330], [240, 230], [330, 200], [390, 260], [370, 360], [300, 420], [300, 520]], 70, "#241726"); p.stroke([[220, 330], [240, 230], [330, 200], [390, 260], [370, 360], [300, 420], [300, 520]], 46, "#ffd628"); p.ell(300, 640, 44, 44, "#ffd628", 14); };
export const paperFx = (p, k = 0) => { p.poly([[120, 200], [480, 200], [480, 800], [120, 800]], "#f6f0dc", 14); for (let i = 0; i < 9; i++) { const y = 260 + i * 58; p.stroke([[160, y], [440 - (i * 37) % 120, y]], 10, i < 3 ? "#3a3040" : i < 6 ? "#5a4a60" : "#4a5a70"); } if (k) p.ell(300, 500, 120, 120, "#ffd62855", 0); };
export const glyphFx = (p, i = 0) => { const c = "#241726"; switch (i % 6) { case 0: p.ell(300, 500, 150, 150, null, 26); p.dot(300, 500, 40, c); break; case 1: p.stroke([[160, 700], [300, 300], [440, 700]], 30, c); p.stroke([[220, 560], [380, 560]], 30, c); break; case 2: p.stroke([[300, 250], [300, 750]], 30, c); p.stroke([[180, 380], [420, 380]], 30, c); p.ell(300, 300, 60, 60, null, 24); break; case 3: p.stroke([[160, 600], [260, 400], [360, 600], [460, 400]], 30, c); break; case 4: p.ell(300, 450, 160, 100, null, 26); p.stroke([[160, 650], [440, 650]], 30, c); break; default: p.stroke([[180, 300], [420, 300], [300, 700], [180, 300]], 28, c); } };

/** جمل جانبي (الرأس يساراً) مع حمولة صناديق ذهب */
export const camelCard = (p, o = {}) => { p.g.save(); p.g.translate(300, 975); p.g.scale(0.8, 0.8); p.g.translate(-300 + 40, -975); camel0(p, o); p.g.restore(); };
const camel0 = (p, o) => {
  const { step = 0, blink = 0, load = true, gold = 1 } = o;
  const light = rad(-120), thick = thickAngle(light), ow = 10, sole = 975, COL = "#c89a62", DK = "#a87a48";
  for (const [s, dx] of [[0, -90], [0.5, -40], [0.25, 120], [0.75, 170]]) { const ph = (step + s) % 1, sw = Math.sin(ph * 6.283) * 40, lift = Math.max(0, Math.cos(ph * 6.283)) * 30; const c = s >= 0.5 ? DK : COL;
    p.stroke([[330 + dx, 560], [330 + dx + sw * 0.4, 760], [330 + dx + sw, sole - 20 - lift]], 34 + 16, INK); p.stroke([[330 + dx, 560], [330 + dx + sw * 0.4, 760], [330 + dx + sw, sole - 20 - lift]], 34, c); p.ell(330 + dx + sw, sole - 18 - lift, 30, 16, DK, 8); }
  const bp = blobPts(360, 500, { a: 210, b: 110, nTop: 2.2, nBot: 2.2, egg: 0, asym: 0, rot: 0, noise: 0.01, seed: 3 });
  p.shadedFill(bp, COL, mul(COL, [0.75, 0.72, 0.7]), light, 210); p.inkRing(bp, ow, thick);
  const hp = blobPts(380, 380, { a: 110, b: 110, nTop: 1.6, nBot: 3, egg: 0.4, asym: 0, rot: 0, noise: 0.01, seed: 4 });
  p.shadedFill(hp, COL, mul(COL, [0.75, 0.72, 0.7]), light, 110); p.inkRing(hp, ow, thick);
  p.stroke(curve([200, 470], [90, 380], [110, 230], 14), 60 + 2 * ow * 0.8, INK); p.stroke(curve([200, 470], [90, 380], [110, 230], 14), 60, COL);
  const hd = blobPts(80, 215, { a: 70, b: 46, nTop: 2.2, nBot: 2, egg: 0.2, asym: -0.3, rot: 0.1, noise: 0.01, seed: 5 });
  p.shadedFill(hd, COL, mul(COL, [0.75, 0.72, 0.7]), light, 70); p.inkRing(hd, ow * 0.9, thick);
  p.ell(110, 168, 16, 22, DK, 6); p.ell(70, 200, 15, 13, "#ffffff", 5); p.ell(64, 202, 8, 9, INK, 0); if (blink) p.poly([[54, 186], [86, 186], [86, 214], [54, 214]], COL, 0);
  p.stroke([[22, 232], [40, 236]], 5, INK); p.stroke([[20, 250], [50, 248]], 6, INK);
  if (load) { p.poly([[250, 380], [470, 380], [480, 470], [240, 470]], "#c0302c", 8); for (const x of [270, 400]) { p.poly([[x - 50, 300], [x + 50, 300], [x + 50, 380], [x - 50, 380]], "#7a4a28", 8); p.band([[x - 50, 318], [x + 50, 318]], "#d9a845", 10, 2);
      if (gold) { p.ell(x, 300, 40, 18, "#ffd628", 6); p.ell(x - 18, 292, 12, 8, "#fff0a0", 0); } } }
};
export const goldFx = (p, k = 0) => { p.ell(300, 520, 150, 150, "#d9a845", 16); p.ell(300, 520, 110, 110, "#ffd628", 10); p.stroke([[250, 470], [300, 440], [300, 600]], 18, "#b8862a"); p.ell(240, 460, 30, 20, "#fff8c0", 0); };
export const bagFx = (p, empty = 0) => { const h = empty ? 120 : 260; p.poly([[160, 900 - h], [440, 900 - h], [470, 900], [130, 900]], "#8a5a34", 16); p.poly([[200, 900 - h], [400, 900 - h], [360, 860 - h], [240, 860 - h]], "#6a4024", 12); p.stroke([[220, 880 - h], [380, 880 - h]], 14, "#d9a845"); if (!empty) for (let i = 0; i < 5; i++) p.ell(220 + i * 40, 880 - h - 20 - (i % 2) * 18, 26, 16, "#ffd628", 6); else { p.stroke([[300, 600], [300, 520]], 10, "#c8c0b0"); } };
export const ledgerFx = (p) => { p.poly([[110, 260], [490, 260], [490, 760], [110, 760]], "#f2e6c8", 14); p.stroke([[300, 260], [300, 760]], 8, "#a89068"); for (let i = 0; i < 7; i++) { p.stroke([[140, 320 + i * 60], [270, 320 + i * 60]], 8, "#5a4a3a"); p.stroke([[330, 320 + i * 60], [460 - (i * 29) % 80, 320 + i * 60]], 8, "#5a4a3a"); } };
