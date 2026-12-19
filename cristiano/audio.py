"""Music + SFX for the Cristiano WhatsApp reel -> cristiano/out/mix.wav
Street Trial (120 BPM, bars on x.03 s, drop at 9.03): the hook borrows the energetic bar after the drop,
the chat runs over the intro build (ducked), and the drop lands on the first shirt at 12.03.
"""
import os, subprocess, sys, wave
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, '..')
sys.path.insert(0, ROOT)
from tools.sfx import Mixer, SR
CHAT, SHIRT, STEP = 3.03, 12.03, 1.75
FIN = SHIRT + 4 * STEP; END = FIN + 2.6; DUR = END + 2.4
IN_MSG = [3.65, 4.85, 6.05, 8.95, 11.25]; ME_MSG = [(6.6, 7.75), (9.45, 10.15)]

raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(ROOT, 'ad', 'music', 'street-trial.mp3'), '-ac', '2', '-ar', str(SR), '-f', 's16le', '-'],
                     capture_output=True, check=True).stdout
x = np.frombuffer(raw, '<i2').reshape(-1, 2) / 32768.0
c = lambda a, b: x[int(a * SR):int(b * SR)]
xf = int(.03 * SR)
def join(a, b):
    r = np.linspace(0, 1, xf)[:, None]
    return np.concatenate([a[:-xf], a[-xf:] * (1 - r) + b[:xf] * r, b[xf:]])
music = join(join(c(9.03, 12.06), c(0.03, 9.03)), c(9.03, 28.0))[:int(DUR * SR)]
tt = np.arange(len(music)) / SR
music *= np.interp(tt, [0, CHAT - .05, CHAT + .3, SHIRT - .4, SHIRT, DUR - 1.3, DUR], [1, 1, .55, .55, 1, 1, 0])[:, None]

m = Mixer(DUR)
m.add('crowd-stadium-applause', at=0.2, gain_db=-16, trim=2.6)
m.add('impact-cool-trailer', at=0.0, gain_db=-8)
m.add('whoosh-air-zoom', at=CHAT - .1, gain_db=-9)
for t in IN_MSG: m.add('foley-water-drop', at=t, gain_db=-9)
for a, b in ME_MSG:
    k = a
    while k < b - .15: m.add('ui-keyboard-typing', at=k, gain_db=-16, trim=.12); k += .11
    m.add('whoosh-arrow', at=b, gain_db=-13)
    m.add('foley-water-drop-big', at=b + .02, gain_db=-11)
m.add('crowd-cheer-applause', at=11.3, gain_db=-17, trim=.9)
m.add('riser-sharp', at=SHIRT, gain_db=-9)
m.add('impact-hit-deep', at=SHIRT, gain_db=-6, trim=1.2)
for k in range(1, 4): m.add('whoosh-small-sweep' if k % 2 else 'whoosh-air-zoom', at=SHIRT + k * STEP, gain_db=-10)
m.add('whoosh-air-zoom', at=FIN, gain_db=-9)
m.add('crowd-stadium-applause', at=FIN + .1, gain_db=-9, trim=4.5)
m.add('foley-water-drop-big', at=FIN + 1.05, gain_db=-9)
m.add('whoosh-air-zoom', at=END + .1, gain_db=-9)
m.add('impact-hit-deep', at=END + .4, gain_db=-7, trim=1.4)
sfx = m.buf[:len(music)]
mix = np.tanh(music * .9 + sfx * .6)
with wave.open(os.path.join(HERE, 'out', 'mix.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(mix, -1, 1) * 32767).astype('<i2').tobytes())
print('ok', len(mix) / SR)
