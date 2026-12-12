import numpy as np, wave
from scipy.signal import butter, sosfilt
SR = 48000
rng = np.random.default_rng(7)


def bp_sweep(x, f0, f1, n=64):
    out = np.zeros_like(x); L = len(x); seg = max(L // n, 1)
    for i, f in enumerate(np.geomspace(f0, f1, n)):
        sos = butter(2, [max(f * 0.6, 30), min(f * 1.6, 20000)], btype='band', fs=SR, output='sos')
        s = sosfilt(sos, x)
        out[i * seg:(i + 1) * seg] = s[i * seg:(i + 1) * seg]
    return out


def save(name, st):
    st = st / np.abs(st).max() * 0.89
    w = wave.open(name, 'w'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((st * 32767).astype('<i2').tobytes()); w.close()


def whoosh(dur=0.55, peak=0.6, f0=250, fpk=3500, f1=500):
    n = int(dur * SR); t = np.arange(n) / SR
    x = rng.standard_normal(n); k = int(n * peak)
    y = np.concatenate([bp_sweep(x[:k], f0, fpk), bp_sweep(x[k:], fpk, f1)])
    env = np.where(t < dur * peak, (t / (dur * peak)) ** 2.2, np.exp(-(t - dur * peak) / (dur * (1 - peak) / 3.5)))
    y *= env
    p = np.linspace(-0.7, 0.7, n)
    return np.stack([y * np.sqrt((1 - p) / 2), y * np.sqrt((1 + p) / 2)], 1)


save('sfx_whoosh_A.wav', whoosh())
save('sfx_whoosh_B.wav', whoosh(0.45, 0.55, 400, 5000, 800)[:, ::-1])
n = int(1.6 * SR); t = np.arange(n) / SR
y = np.sin(2 * np.pi * (48 + 30 * np.exp(-t * 12)) * t) * np.exp(-t * 3.2)
y += sosfilt(butter(2, 1800, fs=SR, output='sos'), rng.standard_normal(n)) * np.exp(-t * 18) * 0.5
save('sfx_impact.wav', np.stack([y, y], 1))
n = int(0.9 * SR); t = np.arange(n) / SR
y = sum(np.sin(2 * np.pi * f * (1 + 0.3 * t) * t + rng.uniform(0, 6)) for f in [1760, 2217, 2637, 3520]) * 0.25
y += bp_sweep(rng.standard_normal(n), 2000, 9000) * 0.6
y *= np.sin(np.pi * np.clip(t / 0.9, 0, 1)) ** 1.5
save('sfx_shimmer.wav', np.stack([y, np.roll(y, 240)], 1))
print('ok')
