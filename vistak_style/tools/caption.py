"""VISTAK caption renderer - replicates the burned-in caption style exactly.
Measured on the 2160x3840 master:
  Arabic : Noto Kufi Arabic wght 500, 130px, white, box #09122B, radius 50, pad-x 42, pad-y 28, box top y=2662
  English: Poppins Regular ~71px, white, box #09122B, radius 34, pad-x 50, box h 119, gap 29 under Arabic box
All values scale linearly with frame width (ref 2160).
"""
from PIL import Image, ImageDraw, ImageFont

import os
FD = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'fonts') + os.sep
NAVY = (9, 18, 43, 255)


def render(ar, en, W=2160, H=3840):
    s = W / 2160
    img = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    fa = ImageFont.truetype(FD + 'NotoKufi.ttf', round(130 * s), layout_engine=ImageFont.Layout.RAQM)
    fa.set_variation_by_axes([500])
    fe = ImageFont.truetype(FD + 'Poppins-Regular.ttf', round(71 * s))
    # Arabic box: fixed line box using font metrics so height is stable (matches 231-249 measured)
    bb = d.textbbox((0, 0), ar, font=fa, direction='rtl', language='ar')
    tw, th = bb[2] - bb[0], bb[3] - bb[1]
    px, py = 42 * s, 28 * s
    top = 2662 * s
    bw, bh = tw + 2 * px, max(th + 2 * py, 231 * s)
    x0 = (W - bw) / 2
    d.rounded_rectangle([x0, top, x0 + bw, top + bh], radius=50 * s, fill=NAVY)
    cx = W / 2 - (bb[0] + bb[2]) / 2
    cy = top + bh / 2 - (bb[1] + bb[3]) / 2
    d.text((cx, cy), ar, font=fa, fill='white', direction='rtl', language='ar')
    if en:
        eb = d.textbbox((0, 0), en, font=fe)
        ew = eb[2] - eb[0]
        etop = top + bh + 29 * s
        ebw, ebh = ew + 2 * 50 * s, 119 * s
        ex0 = (W - ebw) / 2
        d.rounded_rectangle([ex0, etop, ex0 + ebw, etop + ebh], radius=34 * s, fill=NAVY)
        d.text((W / 2, etop + ebh / 2), en, font=fe, fill='white', anchor='mm')
    return img


if __name__ == '__main__':
    import sys
    render(sys.argv[1], sys.argv[2]).save(sys.argv[3])
