"""Animated subscribe call-to-action (PNG sequence, RGBA) for overlays and end cards.
usage: cta.py OUTDIR WIDTH HEIGHT [--frames 120] [--line "for more history stories"] [--y 0.18] [--scale 1.0]
Writes OUTDIR/c0000.png ... ; overlay with ffmpeg (-framerate 30 -i OUTDIR/c%04d.png, overlay enable=between(t,a,b))."""
import argparse, math, os
from PIL import Image, ImageDraw, ImageFont
ap = argparse.ArgumentParser(); ap.add_argument('out'); ap.add_argument('w', type=int); ap.add_argument('h', type=int)
ap.add_argument('--frames', type=int, default=120); ap.add_argument('--line', default='for more history stories'); ap.add_argument('--y', type=float, default=0.18)
ap.add_argument('--scale', type=float, default=1.0); ap.add_argument('--font', default='/home/user/kit-studio/.claude/skills/cartoon-audio-short/kit/fonts/Lalezar-Regular.ttf')
a = ap.parse_args(); os.makedirs(a.out, exist_ok=True)
S = a.scale * min(a.w, a.h) / 1080
fB = ImageFont.truetype(a.font, int(64 * S)); fL = ImageFont.truetype(a.font, int(46 * S))
RED, GREY, INK = (254, 44, 85), (110, 110, 118), (24, 14, 28)
def ease_back(t):  # overshoot pop
    c = 1.70158; t -= 1; return 1 + (c + 1) * t ** 3 + c * t ** 2
def bell(d, cx, cy, r, ang, col):
    pts = []
    for i in range(21):
        u = i / 20; x = -r + 2 * r * u; y = -r * 0.9 + (r * 1.6) * (abs(x) / r) ** 3 * 0.35 + r * 0.2 - (1 - abs(x / r) ** 2) * r * 0.9
        pts.append((x, y))
    body = [(-r * 0.75, r * 0.55), (-r * 0.62, -r * 0.35), (-r * 0.3, -r * 0.78), (r * 0.3, -r * 0.78), (r * 0.62, -r * 0.35), (r * 0.75, r * 0.55), (r * 0.95, r * 0.75), (-r * 0.95, r * 0.75)]
    ca, sa = math.cos(ang), math.sin(ang)
    rot = lambda p: (cx + p[0] * ca - p[1] * sa, cy + p[0] * sa + p[1] * ca)
    d.polygon([rot(p) for p in body], fill=col, outline=INK, width=max(2, int(r * 0.12)))
    bx, by = rot((0, r * 0.95)); d.ellipse([bx - r * 0.22, by - r * 0.22, bx + r * 0.22, by + r * 0.22], fill=col, outline=INK, width=max(2, int(r * 0.1)))
def cursor(d, x, y, s, press):
    k = 0.85 if press else 1.0; p = [(0, 0), (0, 44), (11, 33), (19, 52), (27, 48), (19, 30), (34, 30)]
    pts = [(x + px * s * k, y + py * s * k) for px, py in p]; d.polygon(pts, fill=(255, 255, 255), outline=INK, width=max(2, int(3 * s)))
N = a.frames; click = 34
for f in range(N):
    im = Image.new('RGBA', (a.w, a.h), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    t_in = min(1, f / 10); t_out = min(1, max(0, (f - (N - 9)) / 8)); sc = ease_back(t_in) * (1 - t_out)
    if sc <= 0.01: im.save(os.path.join(a.out, f'c{f:04d}.png')); continue
    subbed = f >= click
    label = 'تمت المتابعة' if subbed else 'تابِع'
    l, t, r, b = d.textbbox((0, 0), label, font=fB, direction='rtl'); tw, th = r - l, b - t
    bw, bh = int((tw + 190 * S) * sc), int((th + 64 * S) * sc)
    cx, cy = a.w // 2, int(a.h * a.y)
    press = click - 3 <= f < click + 2
    if press: bw, bh = int(bw * 0.95), int(bh * 0.95)
    x0, y0 = cx - bw // 2, cy - bh // 2
    d.rounded_rectangle([x0 + 8 * S, y0 + 10 * S, x0 + bw + 8 * S, y0 + bh + 10 * S], radius=bh // 2, fill=(0, 0, 0, 110))
    d.rounded_rectangle([x0, y0, x0 + bw, y0 + bh], radius=bh // 2, fill=GREY if subbed else RED, outline=INK, width=max(3, int(6 * S)))
    ring = math.sin((f - click) * 0.9) * 0.45 * math.exp(-(f - click) / 14) if subbed else 0
    pc, pr = (x0 + bh * 0.62, cy), bh * 0.24
    if subbed:
        d.line([(pc[0] - pr * 0.8, pc[1]), (pc[0] - pr * 0.2, pc[1] + pr * 0.6), (pc[0] + pr * 0.9, pc[1] - pr * 0.6)], fill=(255, 255, 255), width=max(3, int(pr * 0.35)))
    else:
        w_ = max(3, int(pr * 0.4)); d.line([(pc[0] - pr, pc[1]), (pc[0] + pr, pc[1])], fill=(255, 255, 255), width=w_); d.line([(pc[0], pc[1] - pr), (pc[0], pc[1] + pr)], fill=(255, 255, 255), width=w_)
    if sc > 0.6:
        fb = ImageFont.truetype(a.font, max(8, int(64 * S * sc)))
        l, t, r, b = d.textbbox((0, 0), label, font=fb, direction='rtl'); d.text((x0 + bh * 1.05 - l, cy - (b - t) / 2 - t), label, font=fb, fill=(255, 255, 255), direction='rtl')
        if subbed: d.text((x0 + bw - bh * 0.55 - 10 * S, cy - (b - t) / 2 - t), '✓', font=fb, fill=(255, 255, 255)) if False else None
        fl = ImageFont.truetype(a.font, max(8, int(46 * S * sc))); l, t, r, b = d.textbbox((0, 0), a.line, font=fl, stroke_width=int(7 * S), direction='rtl')
        d.text((cx - (r - l) / 2 - l, y0 + bh + 18 * S - t), a.line, font=fl, fill=(255, 255, 255), stroke_width=int(7 * S), stroke_fill=INK, direction='rtl')
    if 14 <= f < N - 12:
        k = min(1, (f - 14) / 16); k = k * k * (3 - 2 * k)
        tx, ty = x0 + bw * 0.72, cy
        cursor(d, tx + (1 - k) * 260 * S, ty + (1 - k) * 220 * S, 1.6 * S, press)
    im.save(os.path.join(a.out, f'c{f:04d}.png'))
print('wrote', N, 'frames to', a.out)
