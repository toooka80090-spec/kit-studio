// Render rotate/index.html (shirts from assets/shirts.json) to MP4 frames.
//   node rotate/render.mjs [--stills 1,4,9.5]   -> out/still-<t>.png
//   node rotate/render.mjs                      -> out/video.mp4 (silent, 30 fps)
import { createRequire } from 'module';
import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch { pw = require('/opt/node22/lib/node_modules/playwright'); }
const here = path.dirname(fileURLToPath(import.meta.url));
const out = p => path.join(here, 'out', p); fs.mkdirSync(out(''), { recursive: true });
const args = process.argv.slice(2), si = args.indexOf('--stills');
const stills = si >= 0 ? args[si + 1].split(',').map(Number) : null;
const html = fs.readFileSync(path.join(here, 'index.html'), 'utf8').replace('__SHIRTS__', fs.readFileSync(path.join(here, 'assets', 'shirts.json'), 'utf8'));
fs.writeFileSync(path.join(here, 'page.html'), html);
const browser = await pw.chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
await page.goto(pathToFileURL(path.join(here, 'page.html')).href);
await page.evaluate(() => window.__ready);
const dur = await page.evaluate(() => window.DURATION), FPS = 30;
if (stills) {
  for (const t of stills) { await page.evaluate(t => window.frame(t), t); await page.screenshot({ path: out(`still-${t}.png`) }); }
} else {
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', out('video.mp4')], { stdio: ['pipe', 'inherit', 'inherit'] });
  const total = Math.round(dur * FPS);
  for (let i = 0; i < total; i++) {
    await page.evaluate(t => window.frame(t), i / FPS);
    const buf = await page.screenshot({ type: 'jpeg', quality: 93 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 150 === 0) process.stderr.write(`frame ${i}/${total}\n`);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
}
await browser.close();
