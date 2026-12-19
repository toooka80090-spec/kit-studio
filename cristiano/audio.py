"""Music + SFX for the Cristiano WhatsApp reel -> cristiano/out/mix.wav
Street Trial (120 BPM, bars on x.03 s, drop at 9.03): the hook borrows the energetic bar after the drop,
the chat runs over the intro build (ducked), and the drop lands on the first shirt at 12.03.
"""
import os, subprocess, sys, wave
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, '..')
sys.path.insert(0, ROOT)
from tools.sfx import Mixer, SR
CHAT, SHIRT, STEP, NOTIF = 5.53, 20.03, 2.5, 3.53
FIN = SHIRT + 4 * STEP; END = FIN + 3.0; DUR = END + 2.5
IN_MSG = [7.6, 9.4, 14.5, 18.3]; ME_MSG = [(10.4, 12.2), (15.3, 16.6)]

raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(ROOT, 'ad', 'music', 'street-trial.mp3'), '-ac', '2', '-ar', str(SR), '-f', 's16le', '-'],
                     capture_output=True, check=True).stdout
x = np.frombuffer(raw, '<i2').reshape(-1, 2) / 32768.0
c = lambda a, b: x[int(a * SR):int(b * SR)]
xf = int(.03 * SR)
def join(*parts):
    out = parts[0]
    for b in parts[1:]:
        r = np.linspace(0, 1, xf)[:, None]
        out = np.concatenate([out[:-xf], out[-xf:] * (1 - r) + b[:xf] * r, b[xf:]])
    return out
# hook: energetic bar after the drop; chat: the intro build (one bar repeated) ending on the drop at SHIRT
music = join(c(9.03, 14.56), c(2.56, 7.03), c(5.03, 7.03), c(1.03, 9.03), c(9.03, 28.0))[:int(DUR * SR)]
tt = np.arange(len(music)) / SR
music *= np.interp(tt, [0, CHAT - .6, CHAT, SHIRT - .5, SHIRT, DUR - 1.3, DUR], [1, 1, .55, .55, 1, 1, 0])[:, None]

m = Mixer(DUR)
m.add('crowd-stadium-applause', at=0.2, gain_db=-16, trim=4.5)
m.add('impact-cool-trailer', at=0.15, gain_db=-8)
m.add('foley-water-drop-big', at=NOTIF, gain_db=-7)               # notification lands
m.add('whoosh-air-soft', at=CHAT, gain_db=-8)                      # banner grows into the chat
for t in IN_MSG: m.add('foley-water-drop', at=t, gain_db=-9)
for a, b in ME_MSG:
    k = a
    while k < b - .25: m.add('ui-keyboard-typing', at=k, gain_db=-16, trim=.12); k += .12
    m.add('whoosh-arrow', at=b, gain_db=-13)
    m.add('foley-water-drop-big', at=b + .02, gain_db=-11)
m.add('crowd-cheer-applause', at=18.35, gain_db=-16, trim=1.2)
m.add('riser-sharp', at=SHIRT, gain_db=-9)
m.add('impact-hit-deep', at=SHIRT, gain_db=-6, trim=1.2)
for k in range(1, 4): m.add('whoosh-fast-transition', at=SHIRT + k * STEP, gain_db=-11)
m.add('whoosh-fast-transition', at=FIN, gain_db=-9)
m.add('crowd-stadium-applause', at=FIN + .1, gain_db=-9, trim=4.5)
m.add('foley-water-drop-big', at=FIN + 1.4, gain_db=-9)
m.add('whoosh-air-zoom', at=END + .1, gain_db=-9)
m.add('impact-hit-deep', at=END + .4, gain_db=-7, trim=1.4)
sfx = m.buf[:len(music)]
mix = np.tanh(music * .9 + sfx * .6)
with wave.open(os.path.join(HERE, 'out', 'mix.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(mix, -1, 1) * 32767).astype('<i2').tobytes())
print('ok', len(mix) / SR)
