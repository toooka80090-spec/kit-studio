"""Burned-in captions v2 (+ optional work/capy.json: [{"s":24.0,"e":27.0,"y":0.84}] moves captions off a face; CAPTION_Y env = default height)
 (style learned from maven-toon): 1-2 words, Poppins ExtraBold, pop on each word onset,
current word yellow, centred at 70% height. Optional top hook text.
usage: captions2.py phrases.json OUTDIR hook.json WIDTH HEIGHT  -> OUTDIR/*.png + OUTDIR/list.ffconcat"""
import json, os, re, sys
from PIL import Image, ImageDraw, ImageFont
ph, outd, hookf, W, H = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4]), int(sys.argv[5])
FONT = '/home/user/kit-studio/.claude/skills/cartoon-audio-short/kit/fonts/Lalezar-Regular.ttf'
import unicodedata
DEH = lambda w: ''.join(ch for ch in w if not unicodedata.combining(ch))
P = json.load(open(ph)); hook = json.load(open(hookf)) if os.path.exists(hookf) else []; dur = P['duration']
os.makedirs(outd, exist_ok=True)
U = min(W, H) / 1080; CS = int(104 * U); HS = int(112 * U * float(os.environ.get('HOOK_SCALE', 1.0))); CY0 = float(os.environ.get('CAPTION_Y', 0.70 if H > W else 0.82)); CY = int(H * CY0)
CAPY = json.load(open(os.path.join(os.path.dirname(ph), 'capy.json'))) if os.path.exists(os.path.join(os.path.dirname(ph), 'capy.json')) else []
def cy_at(t):
    z = next((c for c in CAPY if c['s'] <= t < c['e']), None); return int(H * z['y']) if z else CY
words = []
for p in P['phrases']:
    ws = p['text'].replace('...', '…').split(); tot = sum(len(w) + 2 for w in ws); t = p['s']
    for w in ws:
        d = (p['e'] - p['s']) * (len(w) + 2) / tot; words.append({'w': w, 's': t, 'e': t + d, 'pe': p['e']}); t += d
chunks, cur = [], []
for i, w in enumerate(words):
    cur.append(i)
    nxt_new_phrase = i + 1 == len(words) or abs(words[i + 1]['pe'] - w['pe']) > 1e-6
    if len(cur) == 2 or re.search(r'[.,:;?!…]$', w['w']) or nxt_new_phrase: chunks.append(cur); cur = []
if cur: chunks.append(cur)
def txt(d, xy, s, f, fill, sw):
    d.text((xy[0] + 5 * U, xy[1] + 7 * U), s, font=f, fill=(0, 0, 0, 140), stroke_width=sw, stroke_fill=(0, 0, 0, 140), direction='rtl')
    d.text(xy, s, font=f, fill=fill, stroke_width=sw, stroke_fill=(20, 10, 24, 255), direction='rtl')
def render(ci, wi, pop, h, name, cy=None):
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    if h:
        y = int(H * float(os.environ.get('HOOK_Y', 0.10)))
        for ln in h['text'].split('\n'):
            f = ImageFont.truetype(FONT, HS); l, t, r, b = d.textbbox((0, 0), ln, font=f, stroke_width=int(12 * U), direction='rtl')
            while r - l > W - 80 * U: f = ImageFont.truetype(FONT, f.size - 6); l, t, r, b = d.textbbox((0, 0), ln, font=f, stroke_width=int(12 * U), direction='rtl')
            txt(d, ((W - (r - l)) // 2 - l, y - t), ln, f, tuple(h.get('color', [255, 255, 255])) + (255,), int(12 * U)); y += (b - t) + int(16 * U)
    if ci is not None:
        f = ImageFont.truetype(FONT, int(CS * pop)); sw = int(11 * U * pop)
        ws = [DEH(words[k]['w']).strip('…".') for k in chunks[ci]]; line = ' '.join(ws)
        l, t, r, b = d.textbbox((0, 0), line, font=f, stroke_width=sw, direction='rtl')
        while r - l > W - 80 * U: f = ImageFont.truetype(FONT, f.size - 6); l, t, r, b = d.textbbox((0, 0), line, font=f, stroke_width=sw, direction='rtl')
        xr = (W + (r - l)) // 2; y = (cy or CY) - (b - t) // 2 - t; sp = d.textlength(' ', font=f)
        for j, w in enumerate(ws):
            col = (255, 214, 40, 255) if chunks[ci][j] == wi else (255, 255, 255, 255)
            wl = d.textlength(w, font=f, direction='rtl'); txt(d, (xr - wl, y), w, f, col, sw); xr -= wl + sp
    im.save(os.path.join(outd, name))
ev = {0.0, dur}
for c in chunks:
    for k in c:
        s = words[k]['s']; ev.update({round(s, 3), round(s + 2 / 30, 3), round(s + 4 / 30, 3)})
    ev.add(round(min(words[c[-1]]['e'] + 0.2, words[c[-1]]['pe'] + 0.2), 3))
for h in hook: ev.add(h['s']); ev.add(h['e'])
for z in CAPY: ev.add(z['s']); ev.add(z['e'])
ev = sorted(e for e in ev if 0 <= e <= dur)
lines = ['ffconcat version 1.0']; cache = {}; n = 0; key = None
for a, b in zip(ev, ev[1:]):
    if b - a < 1e-3: continue
    t = (a + b) / 2; ci = wi = None; pop = 1.0
    for i, c in enumerate(chunks):
        s0, e0 = words[c[0]]['s'], min(words[c[-1]]['e'] + 0.2, words[c[-1]]['pe'] + 0.2)
        if s0 <= t < e0:
            ci = i; wi = next((k for k in c if words[k]['s'] <= t < words[k]['e']), c[-1])
            age = t - words[wi]['s']; pop = 0.84 if age < 2 / 30 else 1.06 if age < 4 / 30 else 1.0; break
    h = next((x for x in hook if x['s'] <= t < x['e']), None); cy = cy_at(t); key = (ci, wi, pop, h['text'] if h else None, cy)
    if key not in cache: name = f's{n:04d}.png'; render(ci, wi, pop, h, name, cy); cache[key] = name; n += 1
    lines += [f"file '{cache[key]}'", f'duration {b - a:.4f}']
lines.append(f"file '{cache[key]}'")
open(os.path.join(outd, 'list.ffconcat'), 'w').write('\n'.join(lines) + '\n')
print(len(chunks), 'chunks', n, 'states')
