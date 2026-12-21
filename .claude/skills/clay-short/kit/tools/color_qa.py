#!/usr/bin/env python3
"""Colour gate.  color_qa.py frame.png ... | video.mp4   exit 1 if too many frames are washed out.
washed% = pixels that are light (luma > .70) and almost grey (max-min < .20). chroma = mean(max-min)."""
import sys, subprocess, numpy as np
from PIL import Image
def stats(a):
    a = a.astype(float) / 255; mx, mn = a.max(2), a.min(2); L = a @ [.2126, .7152, .0722]
    return (mx - mn).mean(), 100 * ((L > .7) & (mx - mn < .2)).mean(), np.percentile(L, 5)
rows = []
for f in sys.argv[1:]:
    if f.endswith(('.mp4', '.mkv', '.mov')):
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-vf', 'fps=1,scale=320:320', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True, check=True).stdout
        for i, fr in enumerate(np.frombuffer(raw, np.uint8).reshape(-1, 320, 320, 3)): rows.append((f'{i}s', *stats(fr)))
    else: rows.append((f.split('/')[-1], *stats(np.asarray(Image.open(f).convert('RGB').resize((320, 320))))))
bad = 0
for n, c, w, p in rows:
    b = w > 25 or (c < .25 and p > .12); bad += b   # dark night shots are allowed low chroma
    print(f'{n:>12} chroma {c:.3f} washed {w:3.0f}% black {p:.2f}', 'FAIL' if b else '')
print(f'{bad}/{len(rows)} frames washed out'); sys.exit(bad > .15 * len(rows))
