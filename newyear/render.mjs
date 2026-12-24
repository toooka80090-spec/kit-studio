// Render newyear/index.html to MP4 frames.
//   node newyear/render.mjs [--stills 1,4,9.5]   -> out/still-<t>.png
//   node newyear/render.mjs                      -> out/video.mp4 (silent, 30 fps)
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
const pa = args.indexOf('--part'), [pi, pn] = pa >= 0 ? args[pa + 1].split('/').map(Number) : [0, 1];
const stills = si >= 0 ? args[si + 1].split(',').map(Number) : null;
const browser = await pw.chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
page.on('pageerror', e => console.error('PAGE', e.message)); page.on('console', m => m.type() === 'error' && console.error('CONSOLE', m.text()));
await page.goto(pathToFileURL(path.join(here, 'index.html')).href);
const plate = args.includes('--plate');   // the whole picture without its copy and numerals, for live text in After Effects
await page.evaluate(plate => window.__ready.catch(e => { if (!plate) throw e; }), plate);
if (plate) await page.addStyleTag({ content: '#title,#note,#tag2,#year,#wish{visibility:hidden!important}#flip span{visibility:hidden!important}' });
const dur = await page.evaluate(() => window.DURATION), FPS = 30;
if (stills) {
  for (const t of stills) { await page.evaluate(t => window.frame(t), t); await page.screenshot({ path: out(`still-${t}.png`) }); }
} else {
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', plate ? '12' : '17', '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-pix_fmt', 'yuv420p', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', out(pn > 1 ? `${plate ? 'plate' : 'part'}-${pi}.mp4` : 'video.mp4')], { stdio: ['pipe', 'inherit', 'inherit'] });
  const total = Math.round(dur * FPS);
  // --part i/n renders one slice so slices can run in parallel
  for (let i = Math.floor(total * pi / pn); i < Math.floor(total * (pi + 1) / pn); i++) {
    await page.evaluate(t => window.frame(t), i / FPS);
    const buf = await page.screenshot({ type: 'jpeg', quality: plate ? 97 : 93 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 150 === 0) process.stderr.write(`frame ${i}/${total}\n`);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
}
await browser.close();
