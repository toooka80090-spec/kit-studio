"""Soundtrack of the 2027 new-year reel -> newyear/out/mix.wav      usage: audio.py DIR
VAMOS's usual track, Street Trial (120 BPM, bars at x.03, drop 9.03), runs all through: low under the talking videos and the
rebrand speech, its drop on the glass break, every brand-film cut on a beat, a breakdown before the flip, the drop again on 2027.
"""
import os, subprocess, sys, wave
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, '..')
sys.path.insert(0, ROOT)
from tools.sfx import Mixer, SR
import json
CLIPS = json.loads(open(os.path.join(HERE, 'assets', 'clips.js')).read().split('=', 1)[1]); DIR = sys.argv[1]
MONT, TALK, RB = 2.5, 2.9, 736 / 30; BREAK = RB + 24.5; HEAL = BREAK + 3; FE = HEAL + 15; FLIP = FE + 2; DUR = FLIP + 6.4
BURSTS = json.loads(open(os.path.join(HERE, 'assets', 'bursts.js')).read().split('=', 1)[1])
CR = [BREAK - 1.8125, BREAK - 1.1875, BREAK - .5625]
def clip(f, af, a=0, d=99):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(a), '-t', str(d), '-i', os.path.join(DIR, f), '-af', af, '-ac', '2', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, '<i2').reshape(-1, 2) / 32768.0
st = clip(os.path.join(ROOT, 'ad', 'music', 'street-trial.mp3'), 'volume=0dB')
N = int(DUR * SR); music = np.zeros((N, 2))
def place(x, a, b, at, fin=.05, fout=.05):
    seg = x[int(a * SR):int(b * SR)].copy(); n = len(seg)
    env = np.minimum(1, np.minimum(np.arange(n) / (fin * SR + 1), (n - np.arange(n)) / (fout * SR + 1)))
    i = int(at * SR); seg = seg[:max(0, min(n, N - i))]; music[i:i + len(seg)] += seg * env[:len(seg), None]
def chain(at, *parts):   # beat-exact joins, 20 ms crossfades
    for x, y in parts: place(st, x, y + .02, at, fin=.02, fout=.02); at += y - x
    return at
G0 = BREAK - 49.0                                   # bar grid: BREAK is a bar line
assert abs(chain(G0, (2.03, 9.03), *[(9.03, 17.03)] * 4, (1.03, 1.03), (17.03, 19.03), (1.03, 9.03)) - BREAK) < 1e-6
chain(BREAK, (9.03, 17.03), (17.03, 25.03), (5.03, 9.03), (9.03, 15.5))
tt = np.arange(N) / SR
music *= np.interp(tt, [0, TALK - .3, TALK, RB, RB + .3, CR[0] - .6, CR[0], CR[0] + .3, BREAK - .02, BREAK], [1.8, 1.8, .3, .3, .16, .16, .5, .2, 0, 1.05])[:, None]
m = Mixer(DUR)
m.add('logo-movie', at=1.0, gain_db=-12, trim=1.8)
m.add('whoosh-air-zoom', at=MONT + .25, gain_db=-10)
for i, c in enumerate(CLIPS[1:]): m.add('whoosh-small-sweep' if i % 2 else 'whoosh-air-soft', at=TALK + c['at'], gain_db=-14)
m.add('whoosh-fast-rise', at=RB + .2, gain_db=-9)
m.add('whoosh-air-zoom', at=CR[0] - .15, gain_db=-6)
m.add('riser-dramatic', at=BREAK, gain_db=-10)
for c in CR: m.add('punch-hard', at=c, gain_db=-5); m.add('impact-bangs-echo', at=c, gain_db=-12, trim=.5)
m.add('impact-epic-trailer', at=BREAK, gain_db=-3)
m.add('impact-boom', at=BREAK, gain_db=-6)
m.add('whoosh-descent-long', at=BREAK + .1, gain_db=-12, trim=3)
m.add('impact-hit-deep', at=HEAL, gain_db=-4, trim=1.2); m.add('punch-hard', at=HEAL, gain_db=-6)
m.add('whoosh-fast-rise', at=HEAL + .6, gain_db=-9)
m.add('whoosh-air-zoom', at=FE - .15, gain_db=-5); m.add('punch-hard', at=FE, gain_db=-7); m.add('whoosh-small-sweep', at=FE + .5, gain_db=-12)
m.add('riser-dramatic', at=FLIP, gain_db=-12, trim=1.9)
m.add('impact-epic-trailer', at=FLIP, gain_db=-3); m.add('impact-hit-deep', at=FLIP, gain_db=-5, trim=1.5)
m.add('crowd-cheer-applause', at=FLIP + .1, gain_db=-7, trim=6)
for t, x, y, z, kind, _ in BURSTS[2:]: m.add('impact-boom', at=FLIP + t + .03, gain_db=-17 + 5 * z, trim=1.2)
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
shards_fall(BREAK + 1.55, .6, 50, .10, .25)                                      # pieces landing
i0, i1 = int((HEAL - 1.35) * SR), int(HEAL * SR); keep = glass[i0:i1].copy(); glass[i0:i1] = 0   # the pieces rush back: a shatter played backwards into HEAL
shards_fall(HEAL - 1.35, 1.2, 150, .2, .3); put(hiss(.16, 3500), HEAL - 1.35, 0, .4); glass[i0:i1] = glass[i0:i1][::-1] + keep; glass[i1:int((HEAL + 1) * SR)] *= .25
# fireworks: rising whistle, burst thump and crackle for every shell (library has no fireworks)
for t, x, y, z, kind, _ in BURSTS:
    T = FLIP + t; pan = (x - 540) / 700
    if t > .2:
        k = np.arange(int(.55 * SR)) / SR; f0 = rng.uniform(1500, 2100); put(np.sin(2 * np.pi * np.cumsum(f0 + 1100 * np.sin(k / .55 * 1.5) + 25 * np.sin(k * 190)) / SR) * (k / .55) ** 1.5 * np.minimum(1, (.55 - k) / .03), T - .56, pan, .035)
    put(hiss(.09, 250), T, pan, .3 * z); put(hiss(.35, 1500), T + .02, pan, .09 * z)
    for _i in range({'crackle': 110, 'willow': 55}.get(kind, 30)): put(hiss(.0025, 2500), min(DUR - .1, T + rng.uniform(.25, 1.8)), float(np.clip(pan + rng.uniform(-.3, .3), -1, 1)), rng.uniform(.03, .16))
sfx = m.buf[:N].copy(); m.buf[:N] += np.tanh(glass) * .8
mix = np.tanh(music * .85 + m.buf[:N] * .6); bed = mix.copy()
def lay(x, at, gain=1., fi=.02, fo=.05):
    i = int(at * SR); x = x[:N - i]; n = len(x); k = np.arange(n) / SR
    mix[i:i + n] += np.tanh(x * gain * np.clip(np.minimum(k / fi, (n / SR - k) / fo), 0, 1)[:, None])
for c in CLIPS: lay(clip(c['f'] + '.mp4', 'highpass=f=80', c['s'], c['d']), TALK + c['at'], 10 ** ((-13.5 - c['lufs']) / 20))
lay(clip('rebrand.mp4', 'highpass=f=80,acompressor=threshold=-34dB:ratio=3:attack=8:release=120:makeup=4,loudnorm=I=-14:TP=-2:LRA=7,aresample=48000'), RB)
mix *= np.clip((DUR - tt) / .9, 0, 1)[:, None]
def save(name, x):
    with wave.open(os.path.join(HERE, 'out', name), 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype('<i2').tobytes())
save('mix.wav', mix)
if '--stems' in sys.argv:   # for After Effects (ae/): same levels as in the mix
    os.makedirs(os.path.join(HERE, 'out', 'ae', 'footage'), exist_ok=True); end = np.clip((DUR - tt) / .9, 0, 1)[:, None]
    for n, x in (('voice', mix - bed * end), ('music', np.tanh(music * .85) * end), ('sfx', np.tanh(sfx * .6) * end), ('glass-fireworks', np.tanh(glass) * .48 * end)): save(f'ae/footage/audio_{n}.wav', x)
print('ok')
