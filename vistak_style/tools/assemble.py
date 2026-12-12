# Per-video inputs: SRC (A-roll master), BUILD (sfx folder), PROJ (output folder) — edit for each new reel.
import subprocess, sys, shutil
sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
import caption

PROJ = '/home/user/kit-studio/vistak_reel_02/'
MED = PROJ + 'media/'
SRC = '/tmp/claude-0/s/384190067084/scratchpad/v2/v.mp4'
BUILD = '/tmp/claude-0/s/384190067084/scratchpad/build/'
FPS = 30000 / 1001
TOTAL = 936  # frames in source

BROLL = [  # (file, start_frame, n_frames)
    ('B01_NewZealand.mp4', 92, 61),
    ('B02_Family.mp4', 192, 75),
    ('B03_VistakOffice.mp4', 505, 74),
    ('B04_Paperwork_CardStack.mp4', 649, 70),
]
LEAK = ('FX_LightLeak.mp4', 712, 14)
CAPS = [  # re-rendered captions that sit on top of B-roll (same text/timing as the burned ones)
    ('CAP_02.png', 97, 150, 'نيوزيلندا غيرت المعادلة', 'New Zealand changed the equation'),
    ('CAP_04.png', 195, 226, 'إقامة للعائلة', 'residency for the family'),
    ('CAP_05.png', 230, 267, 'تأمين صحي مجاني', 'free health insurance'),
    ('CAP_14.png', 651, 690, 'كل الأوراق القانونية', 'all the legal paperwork'),
    ('CAP_15.png', 693, 718, 'ومتطلبات السفارة', 'and the embassy requirements'),
]
SFX = [  # (file, start_sec, gain)
    ('sfx_whoosh_A.wav', 192 / FPS - 0.33, 0.35),
    ('sfx_whoosh_B.wav', 267 / FPS - 0.25, 0.22),
    ('sfx_whoosh_A.wav', 505 / FPS - 0.33, 0.35),
    ('sfx_whoosh_A.wav', 649 / FPS - 0.33, 0.35),
    ('sfx_shimmer.wav', 712 / FPS - 0.2, 0.30),
    ('sfx_impact.wav', 811 / FPS, 0.35),
]

if __name__ == '__main__':
    for f, a, b, ar, en in CAPS:
        caption.render(ar, en).save(MED + f)
    for f, *_ in SFX:
        shutil.copy(BUILD + f, MED + f)

    args = ['ffmpeg', '-v', 'error', '-y', '-i', SRC]
    fc = []
    idx = 1
    cur = '0:v'
    for f, s, n in BROLL:
        args += ['-i', MED + f]
        fc.append(f'[{idx}:v]setpts=PTS-STARTPTS+{s}/({FPS}*TB)[b{idx}]')
        fc.append(f"[{cur}][b{idx}]overlay=eof_action=pass:enable='between(n,{s},{s + n - 1})'[v{idx}]")
        cur = f'v{idx}'; idx += 1
    for f, a, b, *_ in CAPS:
        args += ['-loop', '1', '-framerate', '30000/1001', '-t', f'{(b - a) / FPS:.4f}', '-i', MED + f]
        fc.append(f'[{idx}:v]format=rgba,setpts=PTS-STARTPTS+{a}/({FPS}*TB)[c{idx}]')
        fc.append(f"[{cur}][c{idx}]overlay=eof_action=pass:enable='between(n,{a},{b - 1})'[v{idx}]")
        cur = f'v{idx}'; idx += 1
    f, s, n = LEAK
    args += ['-i', MED + f]
    fc.append(f'[{idx}:v]tpad=start={s}:stop={TOTAL}:color=black,trim=end_frame={TOTAL},setpts=PTS-STARTPTS[lk]')
    fc.append(f'[{cur}]setpts=PTS-STARTPTS[base]')
    fc.append('[base][lk]blend=all_mode=screen:shortest=1,format=yuv420p[vout]')
    idx += 1
    alab = ['[0:a]']
    for i, (f, st, g) in enumerate(SFX):
        args += ['-i', MED + f]
        ms = int(st * 1000)
        fc.append(f'[{idx}:a]volume={g},adelay={ms}|{ms}[s{i}]')
        alab.append(f'[s{i}]'); idx += 1
    fc.append(f"{''.join(alab)}amix=inputs={len(alab)}:normalize=0:duration=first,alimiter=limit=0.95[aout]")
    out = PROJ + 'VISTAK_Reel02_Final_4K.mp4'
    args += ['-filter_complex', ';'.join(fc), '-map', '[vout]', '-map', '[aout]', '-r', '30000/1001',
             '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-profile:v', 'high', '-pix_fmt', 'yuv420p',
             '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709',
             '-c:a', 'aac', '-b:a', '320k', '-movflags', '+faststart', out]
    subprocess.run(args, check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', out, '-vf', 'scale=1080:1920:flags=lanczos', '-c:v', 'libx264',
                    '-crf', '18', '-preset', 'medium', '-c:a', 'copy', '-movflags', '+faststart',
                    PROJ + 'VISTAK_Reel02_Final_1080p.mp4'], check=True)
    print('done')
