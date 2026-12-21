from PIL import Image, ImageDraw, ImageFont, ImageFilter
import json
FT='/root/shorts/fonts/Lalezar-Regular.ttf'; F=lambda s: ImageFont.truetype(FT,s,layout_engine=ImageFont.Layout.RAQM)
W,H=1080,1920; DUR=36.87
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
    n=f'c{i}'; cap(n,c['t'],size=120 if c['big'] else 84,hl=(255,214,58) if c['big'] else None, y=1700 if c['big'] else 1690 if i in (1,17,18,19) else 1450); C.append((n,c['s'],c['e']))
cap('hook','البوليس كان جنبها!',size=140,hl=(255,214,58),y=235)
pill('p1','باريس ١٩١١',cy=170); pill('p2','تاني يوم..',cy=250)
json.dump({'caps':C,'tags':[('hook',0.0,3.45),('p1',4.5,6.1),('p2',13.3,14.2)],'cards':[],'DUR':DUR},open('work/ov/ov.json','w'))
print(len(C))
