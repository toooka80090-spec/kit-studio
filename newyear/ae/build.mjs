// Writes out/ae/VAMOS-2027.jsx: ae/build.jsx with its data (timing, copy, V outline) filled in. Run after layers.mjs.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url)), O = path.join(here, '../out/ae'), A = path.join(here, '../assets');
const m = JSON.parse(fs.readFileSync(path.join(O, 'manifest.json'))), js = f => JSON.parse(fs.readFileSync(path.join(A, f), 'utf8').split('=')[1].trim().replace(/;$/, ''));
const outline = (d, mir) => { const v = [], n = d.match(/[MHLQZ]|-?[\d.]+/g); let c, x = 0, y = 0, i = 0; const num = () => +n[i++], pt = (X, Y, a) => { v.push({ p: [X, Y], i: a || [X, Y], o: [X, Y] }); x = X; y = Y; };
  while (i < n.length) { if (/[A-Z]/.test(n[i])) c = n[i++]; if (c === 'Z') break; if (c === 'M' || c === 'L') pt(num(), num()); else if (c === 'H') pt(num(), y);
    else { const qx = num(), qy = num(), X = num(), Y = num(); v.at(-1).o = [x + (qx - x) * 2 / 3, y + (qy - y) * 2 / 3]; pt(X, Y, [X + (qx - X) * 2 / 3, Y + (qy - Y) * 2 / 3]); } }
  const s = mir ? -1 : 1, r = a => +a.toFixed(2); return { v: v.map(k => [r(s * (k.p[0] - 966)), r(k.p[1] - 930)]), i: v.map(k => [r(s * (k.i[0] - k.p[0])), r(k.i[1] - k.p[1])]), o: v.map(k => [r(s * (k.o[0] - k.p[0])), r(k.o[1] - k.p[1])]) }; };
const body = 'M764 738H851Q875 740 885 760L966 942 1048 760Q1058 740 1081 738H1169L966 1193Z', wing = 'M630 738H695Q716 739 725 758L818 965H757Q732 963 721 942Z';
const { MONT, RB } = m.keys, t2 = 2.9 + js('clips.js')[4].at;
Object.assign(m, { v: [outline(body), outline(wing), outline(wing, 1)], note: 'بس 2026 خاشة لنا مفاجأة…', wish: 'كل عام وأنتم بخير',
  titles: [{ s: '2026 مع فاموس', a: 0, b: MONT + .3 }, { s: 'سنة كاملة معاكم', a: MONT + .3, b: t2 }, { s: 'شكرا لأنكم كنتم جزء منها', a: t2, b: RB - .2 }],
  tag: [{ s: 'هوية جديدة…', x: 704.4 }, { s: 'نفس الشغف', x: 377 }], digits: [['2', 284.55], ['0', 463.25], ['2', 624.55], ['6', 795], ['7', 795]].map(([s, x]) => ({ s, x })),
  bursts: JSON.stringify(js('bursts.js').map(b => [b[0], b[3]])) }); delete m.bg; delete m.fade;
const data = JSON.stringify(m).replace(/[\u0080-\uffff]/g, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
fs.writeFileSync(path.join(O, 'VAMOS-2027.jsx'), fs.readFileSync(path.join(here, 'build.jsx'), 'utf8').replace('/*DATA*/null', () => data));
