// node render.mjs OUTDIR "k1,k2" | "a-b"
import { chromium } from 'playwright'; import http from 'http'; import fs from 'fs'; import path from 'path';
const [, , out, spec] = process.argv; fs.mkdirSync(out, { recursive: true });
const ks = []; for (const p of spec.split(',')) { if (p.includes('-')) { const [a, b] = p.split('-').map(Number); for (let k = a; k <= b; k++) ks.push(k); } else ks.push(+p); }
const root = path.resolve('web'); const T = { '.js': 'text/javascript', '.html': 'text/html' };
const srv = http.createServer((q, s) => { const p = path.join(root, q.url.split('?')[0]); if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'Content-Type': T[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(s); }).listen(0);
await new Promise((r) => srv.on('listening', r));
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
pg.on('pageerror', (e) => console.log('ERR', e.message)); pg.on('console', (m) => { if (!/GPU stall|swiftshader/i.test(m.text())) console.log('PAGE', m.text()); });
await pg.goto(`http://localhost:${srv.address().port}/index.html?${process.env.Q || "v=1"}`); await pg.waitForFunction('window.ready === true', null, { timeout: 60000 });
if (process.env.THUMB) await pg.evaluate(() => { window.__thumb = 1; }); const c = await pg.$('canvas'); const t0 = Date.now();
for (const k of ks) { await pg.evaluate((k) => window.draw(k), k); await c.screenshot({ path: path.join(out, `k${String(k).padStart(4, '0')}.png`) }); }
console.log(`rendered ${ks.length} in ${((Date.now() - t0) / 1000).toFixed(1)}s`); await b.close(); srv.close();
