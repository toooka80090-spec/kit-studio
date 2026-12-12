# Per-video input: BR = folder with b1..b4.png B-roll stills (9:16, 2160x3840).
"""Render animated B-roll clips (opaque H.264, 2160x3840, 29.97) in the VISTAK reel style.
Transitions are baked into the B-roll itself so the same files work in Premiere and in the final render.
"""
import subprocess, sys, numpy as np, cv2
from PIL import Image

W, H = 2160, 3840
FPS = '30000/1001'
BR = '/tmp/claude-0/s/384190067084/scratchpad/broll/'
OUT = sys.argv[1]


def ease_out(x): return 1 - (1 - x) ** 3
def ease_in(x): return x ** 3
def smooth(x): return x * x * (3 - 2 * x)


def load(p):
    im = cv2.cvtColor(cv2.imread(p), cv2.COLOR_BGR2RGB).astype(np.float32) / 255
    return cv2.resize(im, (W, H), interpolation=cv2.INTER_LANCZOS4)


def grade(im, warm_cut=0.0):
    """VISTAK look: clean, bright, cool-neutral. Slight desat, soft lifted blacks, cool shadows."""
    lum = im @ np.array([0.2126, 0.7152, 0.0722], np.float32)
    im = lum[..., None] + (im - lum[..., None]) * (0.88 - warm_cut * 0.1)
    im = im * 0.94 + 0.035                       # lift blacks, roll whites
    sh = (1 - lum)[..., None] ** 2
    im = im + sh * np.array([-0.012, 0.0, 0.022], np.float32)   # cool shadows
    im[..., 0] -= warm_cut * 0.03 * lum; im[..., 2] += warm_cut * 0.03 * lum
    return np.clip(im, 0, 1)


def kb(src, t, s0, s1, dx0=0, dx1=0, dy0=0, dy1=0):
    """Ken Burns: scale/translate around centre, t in [0,1]."""
    e = smooth(t)
    s = s0 + (s1 - s0) * e
    tx = (dx0 + (dx1 - dx0) * e) * W
    ty = (dy0 + (dy1 - dy0) * e) * H
    M = np.float32([[s, 0, (1 - s) * W / 2 + tx], [0, s, (1 - s) * H / 2 + ty]])
    return cv2.warpAffine(src, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)


def dir_blur(im, length, angle_deg=0):
    """Directional motion blur, done at 1/4 res (it is a blur anyway)."""
    if length < 2: return im
    q = 4
    sm = cv2.resize(im, (W // q, H // q), interpolation=cv2.INTER_AREA)
    L = max(int(length / q), 2)
    k = np.zeros((L, L), np.float32)
    c = (L - 1) / 2
    a = np.deg2rad(angle_deg)
    for i in range(L):
        x = int(round(c + (i - c) * np.cos(a))); y = int(round(c - (i - c) * np.sin(a)))
        k[y, x] = 1
    k /= k.sum()
    sm = cv2.filter2D(sm, -1, k, borderType=cv2.BORDER_REFLECT)
    big = cv2.resize(sm, (W, H), interpolation=cv2.INTER_CUBIC)
    mix = min(1.0, length / 120)
    return im * (1 - mix) + big * mix


def shift(im, dx, dy=0):
    return np.roll(np.roll(im, int(dx), 1), int(dy), 0)


def whip_in(frames, n=6, direction=1, angle=0):
    """Incoming whip: frame slides in from the side with heavy motion blur (matches ref 1.5s / 12s cuts)."""
    for k, f in enumerate(frames):
        if k < n:
            x = k / n
            off = (1 - ease_out(x)) * W * 0.9 * direction
            vel = (ease_out(min(1, x + 1 / n)) - ease_out(x)) * W * 0.9
            g = shift(f, off * np.cos(np.deg2rad(angle)), -off * np.sin(np.deg2rad(angle)))
            f = dir_blur(g, vel * 1.4, angle)
        yield f


def zoom_whip_in(frames, n=6):
    """Diagonal zoom-whip (ref: drone shot of Sydney at 3.8s)."""
    for k, f in enumerate(frames):
        if k < n:
            x = ease_out(k / n)
            s = 1 + 0.45 * (1 - x)
            M = np.float32([[s, 0, (1 - s) * W / 2], [0, s, (1 - s) * H / 2]])
            g = cv2.warpAffine(f, M, (W, H), borderMode=cv2.BORDER_REFLECT)
            g = shift(g, (1 - x) * W * 0.5, -(1 - x) * H * 0.3)
            f = dir_blur(g, (1 - x) * 900 + 60, 35)
        yield f


def whip_out(frames, total, n=4, direction=-1):
    for k, f in enumerate(frames):
        j = k - (total - n)
        if j >= 0:
            x = (j + 1) / (n + 1)
            f = dir_blur(shift(f, ease_in(x) * W * 0.8 * direction), ease_in(x) * 700 + 40, 0)
        yield f


def rounded_mask(w, h, r):
    m = np.zeros((h, w), np.uint8)
    cv2.rectangle(m, (r, 0), (w - r, h), 255, -1); cv2.rectangle(m, (0, r), (w, h - r), 255, -1)
    for cx, cy in [(r, r), (w - r, r), (r, h - r), (w - r, h - r)]:
        cv2.circle(m, (cx, cy), r, 255, -1, lineType=cv2.LINE_AA)
    return m.astype(np.float32) / 255


def card_stack(src, nframes):
    """Card-stack look (ref 18.2-20.0s): image inside a rounded card, 2 cards stacked behind,
    blurred copy of the same image as background. Cards drop in staggered, then slow push-in."""
    cw, ch = int(W * 0.86), int(H * 0.80)
    r = 70
    mask = rounded_mask(cw, ch, r)
    bg_base = cv2.GaussianBlur(cv2.resize(src, (W // 8, H // 8)), (0, 0), 6)
    bg_base = cv2.resize(bg_base, (W, H)) * 0.82 + 0.1
    shadow = cv2.GaussianBlur(np.pad(mask, 80), (0, 0), 35)
    for k in range(nframes):
        t = k / max(nframes - 1, 1)
        frame = bg_base.copy()
        inner = kb(src, t, 1.04, 1.12)
        card_img = cv2.resize(inner[int(H * 0.08):int(H * 0.92), int(W * 0.05):int(W * 0.95)], (cw, ch))
        layers = [(2, 0.80, -150), (1, 0.90, -75), (0, 1.0, 0)]   # (index, scale, y offset at rest)
        for idx, sc, yrest in layers:
            delay = (2 - idx) * 2
            d = min(max((k - delay) / 9, 0), 1)
            if d <= 0: continue
            e = ease_out(d)
            y = int(-H * 0.9 * (1 - e) + yrest)
            w2, h2 = int(cw * sc), int(ch * sc)
            ci = card_img if idx == 0 else cv2.GaussianBlur(cv2.resize(card_img, (w2 // 4, h2 // 4)), (0, 0), 3)
            ci = cv2.resize(ci, (w2, h2)) * (1.0 if idx == 0 else 0.92)
            m = cv2.resize(mask, (w2, h2))
            sh = cv2.resize(shadow, (w2 + 160 * w2 // cw, h2 + 160 * h2 // ch))
            x0 = (W - w2) // 2; y0 = (H - h2) // 2 + y
            # shadow
            sx0, sy0 = x0 - (sh.shape[1] - w2) // 2, y0 - (sh.shape[0] - h2) // 2 + 30
            paste(frame, np.zeros((*sh.shape, 3), np.float32), sh * 0.45, sx0, sy0)
            vel = (1 - e) * 140 if d < 1 else 0
            if vel > 4:
                ci = cv2.GaussianBlur(ci, (1, int(vel) * 2 + 1), 0, sigmaY=vel / 2)
            paste(frame, ci, m, x0, y0)
        yield frame


def paste(dst, img, alpha, x0, y0):
    h, w = alpha.shape
    X0, Y0 = max(x0, 0), max(y0, 0)
    X1, Y1 = min(x0 + w, W), min(y0 + h, H)
    if X1 <= X0 or Y1 <= Y0: return
    a = alpha[Y0 - y0:Y1 - y0, X0 - x0:X1 - x0, None]
    dst[Y0:Y1, X0:X1] = dst[Y0:Y1, X0:X1] * (1 - a) + img[Y0 - y0:Y1 - y0, X0 - x0:X1 - x0] * a


def add_logo_on_glass(im):
    """Composite VISTAK logo onto the window glass (ref 12-15.4s): white, ~88% opacity, tiny blur, faint reflection."""
    lg = Image.open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)), '..', 'vistak_logo.png')).convert('RGBA')
    lw = int(W * 0.46); lh = int(lg.height * lw / lg.width)
    lg = np.asarray(lg.resize((lw, lh), Image.LANCZOS)).astype(np.float32) / 255
    rgb, a = lg[..., :3], cv2.GaussianBlur(lg[..., 3], (0, 0), 1.2) * 0.88
    cx, cy = int(W * 0.44), int(H * 0.30)
    # tinted-glass patch behind the logo so it reads like the ref (navy window glass)
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    tint = np.exp(-(((xx - cx) / (lw * 0.75)) ** 2 + ((yy - cy) / (lh * 0.95)) ** 2) ** 1.5) * 0.42
    im = im * (1 - tint[..., None]) + np.array([0.04, 0.10, 0.20], np.float32) * tint[..., None]
    paste(im, rgb, a, cx - lw // 2, cy - lh // 2)
    return im


def write(frames, name):
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', FPS,
                          '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '14', '-pix_fmt', 'yuv420p',
                          '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709',
                          '-movflags', '+faststart', OUT + name], stdin=subprocess.PIPE)
    for f in frames:
        p.stdin.write((np.clip(f, 0, 1) * 255 + 0.5).astype(np.uint8).tobytes())
    p.stdin.close(); p.wait()
    print('wrote', name)


def gen(src, n, s0, s1, **kw):
    return (kb(src, k / (n - 1), s0, s1, **kw) for k in range(n))


which = sys.argv[2:] or ['b1', 'b2', 'b3', 'b4', 'leak']

# B1  New Zealand  (frames 92-152, 61f)  zoom-whip in, slow push + rise
if 'b1' in which:
    s = grade(load(BR + 'b1.png'), warm_cut=0.6)
    write(zoom_whip_in(gen(s, 61, 1.02, 1.11, dy0=0.012, dy1=-0.008)), 'B01_NewZealand.mp4')

# B2  Family  (frames 192-266, 75f)  whip-pan in from right, lateral drift, whip out
if 'b2' in which:
    s = grade(load(BR + 'b2.png'))
    fr = gen(s, 75, 1.08, 1.13, dx0=0.02, dx1=-0.02)
    write(whip_out(whip_in(fr, 6, 1), 75, 4, -1), 'B02_Family.mp4')

# B3  Branded office + logo on glass  (frames 505-578, 74f)
if 'b3' in which:
    s = add_logo_on_glass(grade(load(BR + 'b3.png')))
    fr = gen(s, 74, 1.03, 1.10, dx0=-0.015, dx1=0.01)
    write(whip_in(fr, 6, -1), 'B03_VistakOffice.mp4')

# B4  Paperwork card-stack  (frames 649-718, 70f)
if 'b4' in which:
    s = grade(load(BR + 'b4.png'))
    write(card_stack(s, 70), 'B04_Paperwork_CardStack.mp4')

# Light leak  (14f, screen blend over the B4 -> CTA cut)
if 'leak' in which:
    yy, xx = np.mgrid[0:H // 4, 0:W // 4].astype(np.float32)
    def leak():
      cols = [np.array(c, np.float32) / 255 for c in [(150, 70, 230), (255, 205, 80), (255, 185, 150)]]
      for k in range(14):
        t = k / 13
        env = np.sin(np.pi * t) ** 1.3
        img = np.zeros((H // 4, W // 4, 3), np.float32)
        for i, c in enumerate(cols):
            ph = t + i * 0.33
            cx = W / 4 * (0.15 + 0.7 * ((ph * 0.9) % 1)); cy = H / 4 * (0.25 + 0.5 * np.sin(ph * 3 + i))
            rad = W / 4 * (0.55 + 0.25 * i)
            g = np.exp(-(((xx - cx) ** 2 + (yy - cy) ** 2) / (2 * rad ** 2)))
            w = [1 - t, 1 - abs(t - 0.5) * 2, t][i] * 0.8 + 0.2
            img += g[..., None] * c * w
        img = np.clip(img * env * 1.25, 0, 1)
        yield cv2.resize(img, (W, H), interpolation=cv2.INTER_CUBIC)
    write(leak(), 'FX_LightLeak.mp4')
