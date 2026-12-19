import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
src,out=sys.argv[1],sys.argv[2]; FT='/root/shorts/fonts/Lalezar-Regular.ttf'
im=Image.open(src).convert('RGB').resize((1080,1920)).filter(ImageFilter.GaussianBlur(14)); im=ImageEnhance.Brightness(im).enhance(0.55).convert('RGBA')
ov=Image.new('RGBA',im.size,(20,28,70,120)); im.alpha_composite(ov); d=ImageDraw.Draw(im)
def t(txt,size,y,fill):
    f=ImageFont.truetype(FT,size,layout_engine=ImageFont.Layout.RAQM); bb=d.textbbox((0,0),txt,font=f,direction='rtl',stroke_width=10); x=540-(bb[2]-bb[0])//2-bb[0]
    d.text((x,y),txt,font=f,direction='rtl',fill=fill,stroke_width=10,stroke_fill=(16,20,40))
t('شوف الحلقة كاملة',120,620,(255,255,255)); t('على يوتيوب',150,790,(255,214,58))
# red play button (generic shape, no logo)
cx,cy,w,h=540,1180,300,210; d.rounded_rectangle((cx-w//2,cy-h//2,cx+w//2,cy+h//2),radius=60,fill=(230,40,40)); d.polygon([(cx-45,cy-60),(cx-45,cy+60),(cx+65,cy)],fill='white')
t('٣ دقايق كوميديا ورا الكواليس',62,1360,(230,236,255))
im.convert('RGB').save(out,quality=92)
