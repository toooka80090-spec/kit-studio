"""Template soundtrack for the 2027 new-year rebrand reel -> newyear/out/mix.wav (60 s)
Victory Run under the 2026 montage, a riser into the logo break, Street Trial's drop on the shatter,
crowd cheer on the 2026 -> 2027 flip. The real rebrand video's own sound can replace 42-52 s later.
"""
import os, subprocess, sys, wave
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, '..')
sys.path.insert(0, ROOT)
from tools.sfx import Mixer, SR
DUR, MONT, GAP, BUILD, BREAK, VID, GREEN, FLIP = 60.0, 3.2, 2.4, 34.2, 38.5, 42.0, 53.0, 54.85
CR = [35.6, 36.6, 37.6]
def load(f):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(ROOT, 'ad', 'music', f), '-ac', '2', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, '<i2').reshape(-1, 2) / 32768.0
vr, st = load('victory-run.mp3'), load('street-trial.mp3')
N = int(DUR * SR); music = np.zeros((N, 2))
def place(x, a, b, at, fin=.05, fout=.05):
    seg = x[int(a * SR):int(b * SR)].copy(); n = len(seg)
    env = np.minimum(1, np.minimum(np.arange(n) / (fin * SR + 1), (n - np.arange(n)) / (fout * SR + 1)))
    i = int(at * SR); seg = seg[:max(0, min(n, N - i))]; music[i:i + len(seg)] += seg * env[:len(seg), None]
place(vr, 0, 28.0, 0, fout=1.0)
place(vr, 10.0, 10.0 + (BREAK - 27.0), 27.0, fin=1.0, fout=.3)
place(st, 9.03, 28.0, BREAK, fin=.01, fout=2.0)
tt = np.arange(N) / SR
music *= np.interp(tt, [0, BUILD, BREAK - .4, BREAK - .02, BREAK, DUR - 1.5, DUR], [1, 1, .25, .0, 1, 1, 0])[:, None]
m = Mixer(DUR)
m.add('logo-movie', at=1.0, gain_db=-12, trim=2.5)
for i in range(12): m.add('whoosh-small-sweep' if i % 2 else 'whoosh-air-soft', at=MONT + i * GAP + .2, gain_db=-15)
m.add('riser-dramatic', at=BREAK, gain_db=-6)
for c in CR: m.add('punch-hard', at=c, gain_db=-7); m.add('impact-bangs-echo', at=c, gain_db=-13, trim=.8)
m.add('impact-epic-trailer', at=BREAK, gain_db=-3)
m.add('impact-boom', at=BREAK, gain_db=-6)
m.add('whoosh-descent-long', at=BREAK + .1, gain_db=-12)
m.add('whoosh-fast-rise', at=VID, gain_db=-8)
m.add('whoosh-air-zoom', at=GREEN + .3, gain_db=-10)
m.add('impact-hit-deep', at=FLIP, gain_db=-5, trim=1.5)
m.add('crowd-cheer-applause', at=FLIP + .05, gain_db=-8, trim=4.5)
mix = np.tanh(music * .85 + m.buf[:N] * .6)
with wave.open(os.path.join(HERE, 'out', 'mix.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(mix, -1, 1) * 32767).astype('<i2').tobytes())
print('ok')
