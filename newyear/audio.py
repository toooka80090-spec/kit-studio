"""Soundtrack of the 2027 new-year reel -> newyear/out/mix.wav (75 s)
Victory Run under the year's excerpts, the rebrand video's own voice, riser into the logo slam and glass break,
Street Trial's drop to the 2027 flip, then the closing video's own soundtrack.  usage: audio.py rebrand.mp4 end.mp4
"""
import os, subprocess, sys, wave
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, '..')
sys.path.insert(0, ROOT)
from tools.sfx import Mixer, SR
DUR, MONT, RB, BREAK, VID, FLIP, END = 75.0, 2.5, 16.5, 41.0, 44.5, 45.9, 49.0
CR = [39.1875, 39.8125, 40.4375]
def clip(f, af):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-af', af, '-ac', '2', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, '<i2').reshape(-1, 2) / 32768.0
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
place(st, 9.03, 9.03 + END - BREAK, BREAK, fin=.01, fout=.6)
tt = np.arange(N) / SR
music *= np.interp(tt, [0, RB - .2, RB + .3, CR[0] - .6, CR[0], CR[0] + .3, BREAK - .02, BREAK], [1.8, 1.8, .16, .16, .5, .2, 0, 1.1])[:, None]
m = Mixer(DUR)
m.add('logo-movie', at=1.0, gain_db=-12, trim=1.8)
for i in range(12): m.add('whoosh-small-sweep' if i % 2 else 'whoosh-air-soft', at=MONT + i + .2, gain_db=-13)
m.add('whoosh-fast-rise', at=RB + .2, gain_db=-9)
m.add('whoosh-air-zoom', at=CR[0] - .15, gain_db=-6)
m.add('riser-dramatic', at=BREAK, gain_db=-10)
for c in CR: m.add('punch-hard', at=c, gain_db=-5); m.add('impact-bangs-echo', at=c, gain_db=-12, trim=.5)
m.add('impact-epic-trailer', at=BREAK, gain_db=-3)
m.add('impact-boom', at=BREAK, gain_db=-6)
m.add('whoosh-descent-long', at=BREAK + .1, gain_db=-12, trim=3)
m.add('whoosh-fast-rise', at=VID, gain_db=-8)
m.add('impact-hit-deep', at=FLIP, gain_db=-5, trim=1.5)
m.add('crowd-cheer-applause', at=FLIP + .05, gain_db=-8, trim=3)
# glass: the library has no breaking glass, so it is synthesised (crack ticks, burst, ringing shards)
rng = np.random.default_rng(27); glass = np.zeros((N, 2))
def put(sig, at, pan=0., g=1.):
    i = int(at * SR); sig = sig[:N - i]
    glass[i:i + len(sig), 0] += sig * g * np.sqrt(.5 - pan / 2); glass[i:i + len(sig), 1] += sig * g * np.sqrt(.5 + pan / 2)
def ping(f, d):
    n = np.arange(int(d * 4 * SR)) / SR
    return sum(a * np.sin(2 * np.pi * f * r * n + rng.uniform(0, 6)) * np.exp(-n / (d / (1 + k * .7))) for k, (r, a) in enumerate([(1, 1), (2.32, .6), (4.25, .35)]) if f * r < 20000)
def hiss(d, lo):
    n = int(d * 5 * SR); F = np.fft.rfft(rng.standard_normal(n)); f = np.fft.rfftfreq(n, 1 / SR); F *= np.clip((f - lo) / lo, 0, 1)
    y = np.fft.irfft(F, n); return y / np.abs(y).max() * np.exp(-np.arange(n) / SR / d)
def shards_fall(at, span, count, g, decay):
    for _ in range(count): put(ping(rng.uniform(2200, 9500), rng.uniform(.012, .09)), at + min(span, rng.exponential(decay)), rng.uniform(-.9, .9), g * rng.uniform(.15, 1) ** 2)
for k, c in enumerate(CR): put(hiss(.018, 3000), c, 0, .5 + .15 * k); shards_fall(c, .3, 10 + 8 * k, .12, .07)
put(hiss(.05, 1800), BREAK, 0, .95); put(hiss(.22, 4500), BREAK, .1, .4)
shards_fall(BREAK, .5, 130, .2, .12); shards_fall(BREAK + .3, 1.1, 26, .07, .5)   # burst, then sparse ringing in slow motion
shards_fall(BREAK + 1.55, 1.6, 120, .13, .45)                                      # pieces landing
m.buf[:N] += np.tanh(glass) * .8
mix = np.tanh(music * .8 + m.buf[:N] * .6)
def lay(x, at, gain): i = int(at * SR); x = x[:N - i]; mix[i:i + len(x)] += x * gain
e = np.clip((END + .05 - tt) / .4, 0, 1); mix *= e[:, None]            # clear the way for the closing video's own sound
lay(clip(sys.argv[1], 'highpass=f=80,acompressor=threshold=-34dB:ratio=3:attack=8:release=120:makeup=4,loudnorm=I=-14:TP=-2:LRA=7,aresample=48000'), RB, 1.0)
lay(clip(sys.argv[2], 'loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000'), END, 1.0)
with wave.open(os.path.join(HERE, 'out', 'mix.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(mix, -1, 1) * 32767).astype('<i2').tobytes())
print('ok')
