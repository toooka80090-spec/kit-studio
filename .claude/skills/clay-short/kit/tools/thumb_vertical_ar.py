import sys
from PIL import Image, ImageDraw, ImageFont, ImageEnhance, ImageFilter
src, out, font = sys.argv[1:4]
im = Image.open(src).convert("RGB")
im = ImageEnhance.Color(im).enhance(1.18); im = ImageEnhance.Contrast(im).enhance(1.06)
W, H = im.size
# top gradient for legibility
grad = Image.new("L", (1, H)); 
for y in range(H): grad.putpixel((0, y), int(max(0, 170 * (1 - y / 760))))
dark = Image.new("RGB", (W, H), (25, 12, 30)); im = Image.composite(dark, im, grad.resize((W, H)))
d = ImageDraw.Draw(im)
def line(text, y, size, fill, rot=0):
    f = ImageFont.truetype(font, size)
    l, t, r, b = d.textbbox((0, 0), text, font=f, stroke_width=14, direction='rtl')
    while r - l > W - 90:
        size -= 6; f = ImageFont.truetype(font, size); l, t, r, b = d.textbbox((0, 0), text, font=f, stroke_width=14, direction='rtl')
    layer = Image.new("RGBA", (r - l + 40, b - t + 40), (0, 0, 0, 0)); ld = ImageDraw.Draw(layer)
    # drop shadow
    ld.text((20 - l + 10, 20 - t + 12), text, font=f, fill=(0, 0, 0, 160), stroke_width=14, stroke_fill=(0, 0, 0, 160), direction='rtl')
    ld.text((20 - l, 20 - t), text, font=f, fill=fill, stroke_width=14, stroke_fill=(20, 10, 24), direction='rtl')
    layer = layer.rotate(rot, resample=Image.BICUBIC, expand=True)
    im.paste(layer, ((W - layer.width) // 2, y), layer)
line(sys.argv[4], 90, 250, (255, 205, 40), -3)
line(sys.argv[5], 370, 150, (255, 255, 255), -3)
im.save(out, quality=95)
