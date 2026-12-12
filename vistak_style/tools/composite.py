"""Frame-accurate composite: source A-roll + B-roll clips + caption PNGs + light leak (screen), then audio mix."""
import subprocess, numpy as np
from PIL import Image
from assemble import PROJ, MED, SRC, FPS, TOTAL, BROLL, LEAK, CAPS, SFX

W, H = 2160, 3840
FS = W * H * 3


def reader(path):
    return subprocess.Popen(['ffmpeg', '-v', 'error', '-i', path, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'],
                            stdout=subprocess.PIPE, bufsize=FS)


def read(p):
    b = p.stdout.read(FS)
    return None if len(b) < FS else np.frombuffer(b, np.uint8).reshape(H, W, 3)


caps = []
for f, a, b, *_ in CAPS:
    im = np.asarray(Image.open(MED + f).convert('RGBA')).astype(np.float32) / 255
    ys, xs = np.where(im[..., 3] > 0)
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    caps.append((a, b, y0, y1, x0, x1, im[y0:y1, x0:x1, :3] * 255, im[y0:y1, x0:x1, 3:]))

src = reader(SRC)
tmp = PROJ + '_video_only.mp4'
enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}',
                        '-r', '30000/1001', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '16',
                        '-pix_fmt', 'yuv420p', '-color_primaries', 'bt709', '-color_trc', 'bt709',
                        '-colorspace', 'bt709', tmp], stdin=subprocess.PIPE)
active = {}
for n in range(TOTAL):
    fr = read(src)
    for f, s, cnt in BROLL + [LEAK]:
        if n == s: active[f] = reader(MED + f)
        if f in active and s <= n < s + cnt:
            b = read(active[f])
            if b is not None:
                if f == LEAK[0]:
                    a = fr.astype(np.float32); l = b.astype(np.float32)
                    fr = (255 - (255 - a) * (255 - l) / 255).astype(np.uint8)
                else:
                    fr = b.copy()
        if f in active and n == s + cnt - 1:
            active.pop(f).kill()
    for a, b, y0, y1, x0, x1, rgb, al in caps:
        if a <= n < b:
            fr = fr.copy() if not fr.flags.writeable else fr
            reg = fr[y0:y1, x0:x1].astype(np.float32)
            fr[y0:y1, x0:x1] = (reg * (1 - al) + rgb * al + 0.5).astype(np.uint8)
    enc.stdin.write(np.ascontiguousarray(fr).tobytes())
enc.stdin.close(); enc.wait()

# audio mix + mux
args = ['ffmpeg', '-v', 'error', '-y', '-i', tmp, '-i', SRC]
fc, lab = [], ['[1:a]']
for i, (f, st, g) in enumerate(SFX):
    args += ['-i', MED + f]
    ms = int(st * 1000)
    fc.append(f'[{i + 2}:a]volume={g},adelay={ms}|{ms}[s{i}]'); lab.append(f'[s{i}]')
fc.append(f"{''.join(lab)}amix=inputs={len(lab)}:normalize=0:duration=first,alimiter=limit=0.95[aout]")
out = PROJ + 'VISTAK_Reel02_Final_4K.mp4'
args += ['-filter_complex', ';'.join(fc), '-map', '0:v', '-map', '[aout]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '320k',
         '-movflags', '+faststart', out]
subprocess.run(args, check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', out, '-vf', 'scale=1080:1920:flags=lanczos', '-c:v', 'libx264',
                '-crf', '18', '-preset', 'medium', '-c:a', 'copy', '-movflags', '+faststart',
                PROJ + 'VISTAK_Reel02_Final_1080p.mp4'], check=True)
import os; os.remove(tmp)
print('done')
