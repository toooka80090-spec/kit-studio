import sys
from PIL import Image, ImageDraw, ImageFont, ImageEnhance, ImageFilter
src,out=sys.argv[1],sys.argv[2]
FT='/root/shorts/fonts/Lalezar-Regular.ttf'
im=Image.open(src).convert('RGB').resize((1280,720)); im=ImageEnhance.Contrast(ImageEnhance.Color(im).enhance(1.25)).enhance(1.08).convert('RGBA')
gr=Image.new('RGBA',im.size,(0,0,0,0)); d=ImageDraw.Draw(gr)
for y in range(260): d.line([(0,y),(1280,y)],fill=(10,6,14,int(200*(1-y/260))))
im.alpha_composite(gr); d=ImageDraw.Draw(im)
def t(txt,size,y,fill):
    f=ImageFont.truetype(FT,size,layout_engine=ImageFont.Layout.RAQM); bb=d.textbbox((0,0),txt,font=f,direction='rtl',stroke_width=12); x=640-(bb[2]-bb[0])//2-bb[0]
    d.text((x+6,y+8),txt,font=f,direction='rtl',fill=(0,0,0,170),stroke_width=12,stroke_fill=(0,0,0,170)); d.text((x,y),txt,font=f,direction='rtl',fill=fill,stroke_width=12,stroke_fill=(18,12,10))
t('ورا الكواليس!',150,-10,(255,214,58)); t('نجوم القناة رفضوا يصوّروا',70,165,(255,255,255))
im.convert('RGB').save(out,quality=92)
