from PIL import Image, ImageDraw, ImageFont, ImageFilter
import json
FT='/root/shorts/fonts/Lalezar-Regular.ttf'; F=lambda s: ImageFont.truetype(FT,s,layout_engine=ImageFont.Layout.RAQM)
W,H=1080,1920; DUR=45.79
def cap(name, txt, size=84, hl=None, y=1450):
    im=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(im); f=F(size); bb=d.textbbox((0,0),txt,font=f,direction='rtl',stroke_width=9)
    while bb[2]-bb[0]>980: size-=4; f=F(size); bb=d.textbbox((0,0),txt,font=f,direction='rtl',stroke_width=9)
    w=bb[2]-bb[0]; h=bb[3]-bb[1]; x=540-w//2-bb[0]; yy=y-h//2-bb[1]
    sh=Image.new('RGBA',im.size,(0,0,0,0)); ImageDraw.Draw(sh).text((x+5,yy+7),txt,font=f,direction='rtl',fill=(0,0,0,140),stroke_width=9,stroke_fill=(0,0,0,140)); im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(5)))
    d.text((x,yy),txt,font=f,direction='rtl',fill=hl or 'white',stroke_width=9,stroke_fill=(20,24,48)); im.save(f'work/ov/{name}.png')
def pill(name, txt, cy=330, size=80):
    im=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(im); f=F(size); bb=d.textbbox((0,0),txt,font=f,direction='rtl'); w=bb[2]-bb[0]; h=bb[3]-bb[1]
    x0=540-w//2-40; y0=cy-h//2-26; d.rounded_rectangle((x0,y0,x0+w+80,y0+h+52),radius=40,fill=(30,40,80,235)); d.text((540-w//2-bb[0],cy-h//2-bb[1]),txt,font=f,direction='rtl',fill=(255,214,58)); im.save(f'work/ov/{name}.png')
caps=json.load(open('work/caps.json')); C=[]
for i,c in enumerate(caps):
    n=f'c{i}'; cap(n,c['t'],size=120 if c['big'] else 84,hl=(255,214,58) if c['big'] else None, y=1700 if c['big'] else 1450); C.append((n,c['s'],c['e']))
# hook text (top, first 2.6 s) + date pills
a=Image.new('RGBA',(W,H),(0,0,0,0))
cap('h1','السويد كلها وقفت!',size=140,hl=(255,214,58),y=330); cap('h2','الساعة ٤:٥٠ الصبح.. ليه؟',size=86,y=500)
a=Image.open('work/ov/h1.png'); a.alpha_composite(Image.open('work/ov/h2.png')); a.save('work/ov/hook.png')
pill('p1','استفتاء ١٩٥٥'); pill('p2','٣ سبتمبر ١٩٦٧'); pill('p3','في الخيال..')
json.dump({'caps':C,'tags':[('hook',0.0,2.6),('p1',11.1,14.4),('p2',21.86,24.6),('p3',32.75,36.9)],'cards':[],'DUR':DUR},open('work/ov/ov.json','w'))
print(len(C))
