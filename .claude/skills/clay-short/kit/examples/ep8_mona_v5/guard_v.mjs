// Framing guard — run from an episode folder BEFORE the full render:
//   node ~/shorts/tools/guard.mjs [step=6] [from-to]
// Needs story.js to expose: window.__S (scene), window.__cam (camera), window.draw(j), window.ready.
// Optional: window.__subjects = () => [{ name, obj, main }]  (characters to check; main = must be fully in frame)
//           window.__groundY = (x, z) => height   (default 0)
// Flags per sampled frame:
//   CUT    a subject's on-screen box is partly outside the frame (main subjects: >4%, others prominent & >25%)
//   NEAR   camera closer than 0.35 to any mesh's bounding sphere (camera inside / grazing an object)
//   SINK   a subject's lowest point is below the ground
//   BLOCK  one object covers >35% of the frame while being closer than the main subject
// Writes work/guard.txt and prints a per-shot summary. Exit code 1 when anything is flagged.
import { chromium } from 'playwright'; import http from 'http'; import fs from 'fs'; import path from 'path';
const step = +(process.argv[2] || 6); const range = process.argv[3];
const root = path.resolve('web'); const T = { '.js': 'text/javascript', '.html': 'text/html' };
const srv = http.createServer((q, s) => { const p = path.join(root, q.url.split('?')[0]); if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'Content-Type': T[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(s); }).listen(0);
await new Promise((r) => srv.on('listening', r));
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const pg = await b.newPage({ viewport: { width: 270, height: 480 } });
pg.on('pageerror', (e) => console.log('ERR', e.message));
await pg.goto(`http://localhost:${srv.address().port}/index.html?v=1`); await pg.waitForFunction('window.ready === true', null, { timeout: 60000 });
const nF = await pg.evaluate(() => window.NFRAMES || Math.round((window.DUR || 60) * 24));
let [a, z] = range ? range.split('-').map(Number) : [0, nF - 1];
const out = []; const perShot = {};
for (let k = a; k <= z; k += step) {
  const r = await pg.evaluate((k) => {
    window.draw(k);
    const S = window.__S, cam = window.__cam; cam.updateMatrixWorld(true); S.updateMatrixWorld(true);
    const V = cam.position.constructor; const gy = window.__groundY || (() => 0);
    const subs = window.__subjects ? window.__subjects() : S.children.filter((o) => o.isGroup).map((o, i) => ({ name: o.name || 'group' + i, obj: o, main: false }));
    const cp = cam.position.clone(); const flags = [];
    const vis = (o) => { let v = true; o.traverseAncestors((p) => { if (!p.visible) v = false; }); return v && o.visible; };
    function box(obj) { // world AABB of visible, non-ink meshes
      let mn = new V(1e9, 1e9, 1e9), mx = new V(-1e9, -1e9, -1e9), n = 0;
      obj.traverse((m) => { if (!m.isMesh || !vis(m) || m.userData.ink || m.material?.side === 1) return; const g = m.geometry; if (!g.boundingBox) g.computeBoundingBox(); const bb = g.boundingBox;
        for (let i = 0; i < 8; i++) { const p = new V(i & 1 ? bb.max.x : bb.min.x, i & 2 ? bb.max.y : bb.min.y, i & 4 ? bb.max.z : bb.min.z).applyMatrix4(m.matrixWorld); mn.min(p); mx.max(p); n++; } });
      return n ? { mn, mx } : null;
    }
    function scr(bx) { let x0 = 9, y0 = 9, x1 = -9, y1 = -9, behind = false;
      for (let i = 0; i < 8; i++) { const p = new V(i & 1 ? bx.mx.x : bx.mn.x, i & 2 ? bx.mx.y : bx.mn.y, i & 4 ? bx.mx.z : bx.mn.z); const d = p.clone().applyMatrix4(cam.matrixWorldInverse); if (d.z > -cam.near) { behind = true; continue; } p.project(cam); x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y); }
      const A = Math.max(1e-6, (x1 - x0) * (y1 - y0)); const ix = Math.max(0, Math.min(1, x1) - Math.max(-1, x0)), iy = Math.max(0, Math.min(1, y1) - Math.max(-1, y0));
      return { out: 1 - (ix * iy) / A, cover: (ix * iy) / 4, behind, x0, x1, y0, y1 };
    }
    let mainDist = 1e9;
    for (const s of subs) { if (!vis(s.obj) || s.obj.getWorldPosition(new V()).y < -50) continue; const bx = box(s.obj); if (!bx) continue; const q = scr(bx);
      const c = bx.mn.clone().add(bx.mx).multiplyScalar(0.5); const dist = c.distanceTo(cp); if (s.main) mainDist = Math.min(mainDist, dist);
      if (q.cover <= 0 && !q.behind) continue; // not on screen at all
      // edges: a bottom crop is a normal medium/close shot; top/left/right crops on the main subject are not
      const h = Math.max(1e-6, q.y1 - q.y0), w = Math.max(1e-6, q.x1 - q.x0); const eT = Math.max(0, q.y1 - 1) / h, eL = Math.max(0, -1 - q.x0) / w, eR = Math.max(0, q.x1 - 1) / w;
      const side = Math.max(eT, eL, eR); const edge = eT >= Math.max(eL, eR) ? 'top' : eL > eR ? 'left' : 'right';
      if ((s.main && side > 0.04) || (q.cover > 0.06 && side > 0.3) || q.behind && q.cover > 0.02) flags.push(`CUT ${s.name} ${(side * 100).toFixed(0)}% off ${edge}`);
      const g = gy(c.x, c.z); if (bx.mn.y < g - 0.06 && q.cover > 0.002) flags.push(`SINK ${s.name} ${(g - bx.mn.y).toFixed(2)} below ground`);
      s._q = q; s._d = dist; s._bx = bx; }
    // OVERLAP: two characters' bodies intersect (people walking into each other)
    const vs = subs.filter((s) => s._bx && s._q && s._q.cover > 0.002); for (let i = 0; i < vs.length; i++) for (let k = i + 1; k < vs.length; k++) { const A = vs[i]._bx, B = vs[k]._bx; const ix = Math.min(A.mx.x, B.mx.x) - Math.max(A.mn.x, B.mn.x), iy = Math.min(A.mx.y, B.mx.y) - Math.max(A.mn.y, B.mn.y), iz = Math.min(A.mx.z, B.mx.z) - Math.max(A.mn.z, B.mn.z); if (ix <= 0 || iy <= 0 || iz <= 0) continue; const vol = (b) => (b.mx.x - b.mn.x) * (b.mx.y - b.mn.y) * (b.mx.z - b.mn.z); const f = (ix * iy * iz) / Math.min(vol(A), vol(B)); if (f > 0.18) flags.push(`OVERLAP ${vs[i].name}+${vs[k].name} ${(f * 100).toFixed(0)}%`); }
    S.traverse((m) => { if (!m.isMesh || !vis(m) || m.userData.ink || m.material?.side === 1 || m.userData.bg || m.userData.noplant) return; const g = m.geometry; if (!g.boundingSphere) g.computeBoundingSphere(); const bs = g.boundingSphere; const c = bs.center.clone().applyMatrix4(m.matrixWorld);
      const sc = new V().setFromMatrixScale(m.matrixWorld); const rad = bs.radius * Math.max(sc.x, sc.y, sc.z); if (rad > 3) return; // only props / body parts (big set pieces: camera inside their sphere is normal)
      const d = c.distanceTo(cp) - rad; if (d < 0.35) { const v = c.clone().applyMatrix4(cam.matrixWorldInverse); if (v.z < 0.5) flags.push(`NEAR ${m.parent?.name || m.name || 'mesh'} d=${d.toFixed(2)}`); } });
    for (const s of subs) if (s._q && !s.main && s._q.cover > 0.35 && s._d < mainDist) flags.push(`BLOCK ${s.name} covers ${(s._q.cover * 100).toFixed(0)}%`);
    return { shot: window.__shot ? window.__shot() : '', flags: [...new Set(flags)] };
  }, k);
  if (r.flags.length) { out.push(`k${String(k).padStart(4, '0')} ${r.shot}: ${r.flags.join(' | ')}`); (perShot[r.shot] ||= new Set()); r.flags.forEach((f) => perShot[r.shot].add(f.split(' ').slice(0, 2).join(' '))); }
}
fs.mkdirSync('work', { recursive: true }); fs.writeFileSync('work/guard.txt', out.join('\n') + '\n');
console.log(out.length ? `GUARD: ${out.length} flagged frames (work/guard.txt)` : 'GUARD: clean');
for (const [s, f] of Object.entries(perShot)) console.log(`  ${s || '?'}: ${[...f].join(', ')}`);
await b.close(); srv.close(); process.exit(out.length ? 1 : 0);
