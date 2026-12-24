// After Effects layers of the reel: every group of page elements alone on a transparent ground.
//   node ae/layers.mjs [id-prefix,...]  -> out/ae/footage/<id>.mov (ProRes 4444, alpha premultiplied on black), bg-*.png, out/ae/manifest.json
import { createRequire } from 'module';
import { spawn, execFileSync } from 'child_process';
import fs from 'fs'; import path from 'path'; import { fileURLToPath, pathToFileURL } from 'url';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch { pw = require('/opt/node22/lib/node_modules/playwright'); }
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.join(here, '..'), O = path.join(root, 'out/ae'), F = path.join(O, 'footage'), T = path.join(O, 'tmp');
fs.mkdirSync(F, { recursive: true }); fs.mkdirSync(T, { recursive: true });
const L = JSON.parse(fs.readFileSync(path.join(here, 'layers.json'))), only = process.argv[2]?.split(','), FPS = 30, CH = 180;
const browser = await pw.chromium.launch();
const open = async () => { const p = await browser.newPage({ viewport: { width: 1080, height: 1920 } }); p.on('pageerror', e => { console.error('PAGE', e.message); process.exitCode = 1; });
  await p.goto(pathToFileURL(path.join(root, 'index.html')).href); await p.evaluate(() => window.__ready); return p; };
const solo = (p, sel) => p.evaluate(sel => { let s = document.getElementById('solo'); if (!s) { s = document.createElement('style'); s.id = 'solo'; document.head.append(s); }
  s.textContent = `html,body{background:transparent!important}body>*{visibility:hidden!important}${sel.split(',').map(x => 'body>' + x).join()}{visibility:visible!important}`; }, sel);
const p0 = await open(), ev = x => p0.evaluate(x => (0, eval)(x), x), fr = async x => Math.round(await ev(x) * FPS);
for (const l of L) { l.f0 = await fr(l.from); l.f1 = await fr(l.to); }
const keys = {}; for (const k of ['MONT', 'RB', 'SLAM', 'BREAK', 'HEAL', 'FE', 'FLIP']) keys[k] = await ev(k);
const total = await fr('DURATION'), bg = []; for (let f = await fr('BREAK-.1'); f <= await fr('BREAK+.65'); f++) { await p0.evaluate(t => window.frame(t), f / FPS); bg.push([f, +await ev("+document.getElementById('bgNew').style.opacity")]); }
const fade = []; for (let f = 0; f <= 13; f++) { await p0.evaluate(t => window.frame(t), f / FPS); fade.push([f, +await ev("+document.getElementById('fade').style.opacity")]); }
for (const [id, t] of [['bgOld', 1], ['bgNew', keys.HEAL]]) { await solo(p0, '#' + id); await p0.evaluate(t => window.frame(t), t); await p0.screenshot({ path: path.join(F, `00_${id === 'bgOld' ? 'bg-red' : 'bg-dark'}.png`) }); }
fs.writeFileSync(path.join(O, 'manifest.json'), JSON.stringify({ fps: FPS, total, keys, bg, fade, layers: L.map(({ id, note, f0, f1 }) => ({ id, note, f0, f1 })) }, null, 1));
const jobs = []; for (const l of L) if (!only || only.some(o => l.id.startsWith(o))) { l.parts = []; for (let a = l.f0; a < l.f1; a += CH) { const j = { l, a, b: Math.min(l.f1, a + CH), out: path.join(T, `${l.id}.${String(a).padStart(4, '0')}.mov`) }; l.parts.push(j); jobs.push(j); } }
const n = jobs.length; let done = 0;
const work = async p => { for (let j; (j = jobs.shift());) {
  await solo(p, j.l.sel);
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'png', '-i', '-', '-vf', 'format=gbrap,premultiply=inplace=1,scale=out_color_matrix=bt709:out_range=tv,format=yuva444p10le',
    '-threads', '1', '-c:v', 'prores_ks', '-profile:v', '4444', '-alpha_bits', '8', '-qscale:v', String(j.l.q || 9), '-vendor', 'apl0', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', j.out], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let f = j.a; f < j.b; f++) { await p.evaluate(t => window.frame(t), f / FPS); const b = await p.screenshot({ type: 'png', omitBackground: true }); if (!ff.stdin.write(b)) await new Promise(r => ff.stdin.once('drain', r)); }
  ff.stdin.end(); await new Promise((r, x) => ff.on('close', c => c ? x(new Error(j.out)) : r())); console.log(`${++done}/${n} ${path.basename(j.out)}`); } };
await Promise.all([p0, ...await Promise.all([1, 2, 3].map(open))].map(work)); await browser.close();
for (const l of L) if (l.parts?.length) { const t = path.join(T, l.id + '.txt'); fs.writeFileSync(t, l.parts.map(j => `file '${j.out}'`).join('\n'));
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', t, '-c', 'copy', path.join(F, l.id + '.mov')]); l.parts.forEach(j => fs.unlinkSync(j.out)); }
