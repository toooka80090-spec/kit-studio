import sys
from PIL import Image, ImageDraw, ImageFont, ImageEnhance
src, out, font, l1, l2 = sys.argv[1:6]
im = Image.open(src).convert('RGB'); im = ImageEnhance.Color(im).enhance(1.2); im = ImageEnhance.Contrast(im).enhance(1.08); im = ImageEnhance.Brightness(im).enhance(1.12)
W, H = im.size
g = Image.new('L', (W, 1)); [g.putpixel((x, 0), int(max(0, 190 * (1 - x / (W * 0.55))))) for x in range(W)]
im = Image.composite(Image.new('RGB', (W, H), (20, 10, 24)), im, g.resize((W, H)))
d = ImageDraw.Draw(im)
def block(text, y, size, fill, maxw):
    f = ImageFont.truetype(font, size); l, t, r, b = d.textbbox((0, 0), text, font=f, stroke_width=16)
    while r - l > maxw: size -= 6; f = ImageFont.truetype(font, size); l, t, r, b = d.textbbox((0, 0), text, font=f, stroke_width=16)
    d.text((70 - l + 10, y - t + 12), text, font=f, fill=(0, 0, 0), stroke_width=16, stroke_fill=(0, 0, 0)); d.text((70 - l, y - t), text, font=f, fill=fill, stroke_width=16, stroke_fill=(20, 10, 24)); return y + (b - t) + 24
y = 150
for ln in l1.split('|'): y = block(ln, y, 190, (255, 210, 40), 860)
y += 20
for ln in l2.split('|'): y = block(ln, y, 150, (255, 255, 255), 860)
im.resize((1280, 720), Image.LANCZOS).save(out, quality=95)
