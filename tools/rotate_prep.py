"""Prepare shirts for the rotating-shirts reel: trim, resize, and a blurred green background per shirt.
  python tools/rotate_prep.py rotate/raw rotate/assets
"""
import json, os, sys
from PIL import Image, ImageFilter, ImageEnhance
src, dst = sys.argv[1], sys.argv[2]
ORDER = [  # file, title, Arabic line
 ('Real Madrid 26-27 Home Long-Sleeve.png', 'REAL MADRID', 'الطقم الأساسي · كم طويل'),
 ('Barcelona 26-27 Away Long-Sleeve.png', 'BARCELONA', 'الطقم الاحتياطي · كم طويل'),
 ('Argentina 20-26 Home Messi Edition Long-Sleeve.png', 'ARGENTINA', 'نسخة ميسي · كم طويل'),
 ('Portugal 20-26 Home Ronaldo Long - Sleeve.png', 'PORTUGAL', 'نسخة رونالدو · كم طويل'),
 ('Manchester City 26-27 Home Long-Sleeve.png', 'MAN CITY', 'الطقم الأساسي · كم طويل'),
 ('Liverpool 26-27 Away Long-Sleeve.png', 'LIVERPOOL', 'الطقم الاحتياطي · كم طويل'),
 ('Arsenal 20-26 Third Special Edition Black.png', 'ARSENAL', 'إصدار خاص أسود · كم طويل'),
 ('Manchester United 26-27 Away Long-Sleeve.png', 'MAN UNITED', 'الطقم الاحتياطي · كم طويل'),
 ('Bayern Munich 26-27 Away Long-Sleeve.png', 'BAYERN', 'الطقم الاحتياطي · كم طويل'),
 ('Bayern Munich 25-26 Third Player Version Long - Sleeve.png', 'BAYERN', 'الطقم الثالث · نسخة اللاعبين'),
 ('Juventus 26-27 Home Long-Sleeve.png', 'JUVENTUS', 'الطقم الأساسي · كم طويل'),
 ('Inter Milan 26-27 Home Long-Sleeve.png', 'INTER MILAN', 'الطقم الأساسي · كم طويل'),
 ('Germany 20-26 Home Long - Sleeve.png', 'GERMANY', 'الطقم الأساسي · كم طويل'),
 ('England 20-26 Home Long - Sleeve.png', 'ENGLAND', 'الطقم الأساسي · كم طويل'),
 ('France 20-26 Authentic Goalkeeper Long-Sleeve.png', 'FRANCE', 'طقم حارس المرمى · كم طويل'),
]
os.makedirs(dst, exist_ok=True)
meta = []
for i, (f, title, sub) in enumerate(ORDER):
    im = Image.open(os.path.join(src, f)).convert('RGBA')
    im = im.crop(im.getbbox())
    h = 980; im = im.resize((round(im.width * h / im.height), h), Image.LANCZOS)
    name = f'tee-{i:02d}'
    im.save(os.path.join(dst, name + '.png'), optimize=True)
    # blurred backdrop: the shirt blown up to cover 1080x1920, blurred, darkened, green-tinted
    flat = Image.new('RGB', im.size, (20, 70, 55)); flat.paste(im, (0, 0), im)
    s = max(1080 / flat.width, 1920 / flat.height) * 1.25
    bg = flat.resize((round(flat.width * s), round(flat.height * s)), Image.BILINEAR)
    l, t = (bg.width - 1080) // 2, (bg.height - 1920) // 2 - 120
    bg = bg.crop((l, t, l + 1080, t + 1920)).filter(ImageFilter.GaussianBlur(70))
    bg = ImageEnhance.Brightness(bg).enhance(0.55)
    tint = Image.new('RGB', bg.size, (16, 120, 88))
    bg = Image.blend(bg, tint, 0.45)
    bg.save(os.path.join(dst, name + '-bg.jpg'), quality=86)
    meta.append(dict(img=name + '.png', bg=name + '-bg.jpg', title=title, sub=sub, w=im.width, h=im.height))
json.dump(meta, open(os.path.join(dst, 'shirts.json'), 'w'), ensure_ascii=False, indent=1)
print(len(meta))
