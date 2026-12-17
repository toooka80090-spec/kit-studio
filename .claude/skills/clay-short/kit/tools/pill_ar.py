# python3 pill_ar.py out.png "نص" [cy] [size]
import sys
from PIL import Image, ImageDraw, ImageFont
out, txt = sys.argv[1], sys.argv[2]; cy = int(sys.argv[3]) if len(sys.argv) > 3 else 350; sz = int(sys.argv[4]) if len(sys.argv) > 4 else 92
f = ImageFont.truetype('/root/shorts/fonts/Lalezar-Regular.ttf', sz, layout_engine=ImageFont.Layout.RAQM)
im = Image.new('RGBA', (1080, 1920), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
bb = d.textbbox((0, 0), txt, font=f, direction='rtl', stroke_width=4); w, h = bb[2] - bb[0], bb[3] - bb[1]
px, py = 38, 24; x0 = 540 - w // 2 - px; y0 = cy - h // 2 - py
d.rounded_rectangle((x0, y0, x0 + w + 2 * px, y0 + h + 2 * py), radius=40, fill=(52, 52, 52, 235))
d.text((540 - w // 2 - bb[0], cy - h // 2 - bb[1]), txt, font=f, direction='rtl', fill='white', stroke_width=4, stroke_fill=(110, 110, 110))
im.save(out)
