// Writes out/ae/VAMOS-2027.jsx: ae/build.jsx with its data (timing, copy) filled in. Needs layers.mjs's manifest.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url)), O = path.join(here, '../out/ae'), A = path.join(here, '../assets');
const m = JSON.parse(fs.readFileSync(path.join(O, 'manifest.json'))), js = f => JSON.parse(fs.readFileSync(path.join(A, f), 'utf8').split('=')[1].trim().replace(/;$/, ''));
const { MONT, RB } = m.keys, t2 = 2.9 + js('clips.js')[4].at;
Object.assign(m, { note: 'بس 2026 خاشة لنا مفاجأة…', wish: 'كل عام وأنتم بخير',
  titles: [{ s: '2026 مع فاموس', a: 0, b: MONT + .3 }, { s: 'سنة كاملة معاكم', a: MONT + .3, b: t2 }, { s: 'شكرا لأنكم كنتم جزء منها', a: t2, b: RB - .2 }],
  tag: [{ s: 'هوية جديدة…' }, { s: 'نفس الشغف' }], digits: [['2', 284.55], ['0', 463.25], ['2', 624.55], ['6', 795], ['7', 795]].map(([s, x]) => ({ s, x })),
  bursts: JSON.stringify(js('bursts.js').map(b => [b[0], b[3]])) }); delete m.bg; delete m.fade; delete m.layers;
const data = JSON.stringify(m).replace(/[\u0080-\uffff]/g, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
fs.writeFileSync(path.join(O, 'VAMOS-2027.jsx'), fs.readFileSync(path.join(here, 'build.jsx'), 'utf8').replace('/*DATA*/null', () => data));
