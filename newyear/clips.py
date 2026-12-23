"""Pick clean cut points for the talking excerpts -> assets/clips.js  (usage: clips.py DIR; DIR as in media.sh)
Each excerpt is one complete phrase; ends are nudged to the quietest instant nearby so no word is clipped."""
import json, os, re, subprocess, sys
import numpy as np
S = sys.argv[1]; SR = 16000
PHRASES = [('b5', 0.0, 2.5), ('b1', 33.3, 36.65), ('b8', 0.0, 2.85), ('b4', 0.0, 1.85), ('b2', 3.5, 5.95), ('b3', 0.0, 3.2), ('b7', 3.74, 6.86), ('b6', 20.88, 22.92)]
out = []; at = 0
for f, a, b in PHRASES:
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{S}/{f}.mp4', '-t', '45', '-ac', '1', '-ar', str(SR), '-af', 'highpass=f=150', '-f', 's16le', '-'], capture_output=True, check=True).stdout, '<i2') / 32768
    e = np.convolve(x ** 2, np.ones(480) / 480, 'same')
    q = lambda t, l, r: max(0, (t if t == 0 else (int((t - l) * SR) + int(np.argmin(e[int((t - l) * SR):int((t + r) * SR)]))) / SR))
    a, b = q(a, .15, .08), q(b, .06, .2); d = round((b - a) * 30) / 30
    r = subprocess.run(['ffmpeg', '-hide_banner', '-ss', str(a), '-t', str(d), '-i', f'{S}/{f}.mp4', '-af', 'ebur128', '-vn', '-f', 'null', '-'], capture_output=True, text=True).stderr
    out.append(dict(f=f, s=round(a, 3), d=round(d, 4), at=round(at, 4), lufs=float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1]))); at += d
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'assets', 'clips.js'), 'w').write('window.CLIPS=' + json.dumps(out) + '\n'); [print(o) for o in out]; print('total', at)
