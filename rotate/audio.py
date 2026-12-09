"""Music + SFX for the rotating-shirts reel -> rotate/out/mix.wav (35 s)
Street Trial (120 BPM, bars on x.03 s) is stretched to 35 s by repeating the 4 bars after the drop;
a soft whoosh lands on every shirt change, a riser + impact on the first shirt, a tap on the CTA.
"""
import os, subprocess, sys, wave
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, '..')
sys.path.insert(0, ROOT)
from tools.sfx import Mixer, SR
DUR, FIRST, STEP, N = 35.0, 3.03, 2.0, 15
END = FIRST + N * STEP

raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(ROOT, 'ad', 'music', 'street-trial.mp3'), '-ac', '2', '-ar', str(SR), '-f', 's16le', '-'],
                     capture_output=True, check=True).stdout
x = np.frombuffer(raw, '<i2').reshape(-1, 2) / 32768.0
c = lambda a, b: x[int(a * SR):int(b * SR)]
xf = int(.02 * SR)
def join(a, b):
    r = np.linspace(0, 1, xf)[:, None]
    return np.concatenate([a[:-xf], a[-xf:] * (1 - r) + b[:xf] * r, b[xf:]])
music = join(join(c(0, 17.03), c(9.03, 17.03)), c(17.03, 28.0))[:int(DUR * SR)]
music *= np.interp(np.arange(len(music)) / SR, [0, DUR - 1.2, DUR], [1, 1, 0])[:, None]

m = Mixer(DUR)
m.add('riser-sharp', at=FIRST, gain_db=-8)
m.add('impact-cool-trailer', at=FIRST, gain_db=-6, trim=1.5)
for k in range(1, N):
    m.add('whoosh-small-sweep' if k % 2 else 'whoosh-air-zoom', at=FIRST + k * STEP, gain_db=-11)
m.add('whoosh-air-zoom', at=END + .3, gain_db=-8)            # TV switch-off
m.add('impact-hit-deep', at=END + .55, gain_db=-8, trim=1.4)  # logo grows
m.add('foley-water-drop', at=END + 1.45, gain_db=-6)         # tap on the CTA
sfx = m.buf[:len(music)]
mix = np.tanh(music * .9 + sfx * .55)
with wave.open(os.path.join(HERE, 'out', 'mix.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(mix, -1, 1) * 32767).astype('<i2').tobytes())
print('ok', len(mix) / SR)
